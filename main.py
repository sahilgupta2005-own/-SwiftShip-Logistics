"""Start here. Run python main.py to rebuild the dashboard and findings."""
import json
from datetime import datetime, timedelta
from pathlib import Path
from storage import database, read_batch, load, usd, TABLES, NOW
from report import write_report


def match_records(db):
    """Use the order ID to put related records in the same group."""
    groups = {}
    for table in TABLES:
        for (payload,) in db.execute(f"SELECT payload FROM {table}"):
            row = json.loads(payload)
            key = row["order"]
            if key not in groups:
                groups[key] = {"orders": [], "events": [], "bills": []}
            groups[key][table].append(row)

    # Webhooks arrive out of sequence. Sort by actual time before checking status.
    for group in groups.values():
        for table in ["events", "bills"]:
            group[table].sort(key=lambda row: (row["time"], row["id"]))
    return groups


def check_shipment(group):
    """One shipment can have more than one problem. Amounts are in cents."""
    events = group["events"]
    bills = group["bills"]
    problems = []

    # 1. A record without an ERP order cannot be verified.
    if not group["orders"]:
        for row in events + bills:
            problems.append(("Orphan or conflict", row.get("usd", 0),
                             "No matching ERP order", row["id"]))
        return problems

    order = group["orders"][0]
    cancelled = order["status"] == "Cancelled"

    # 2. Only one bill is allowed. Use exactly one rule per invoice.
    for index, bill in enumerate(bills):
        amount = bill["usd"]
        extra = amount - order["rate"]
        if cancelled:
            reason = "Cancelled shipment"
        elif index > 0:
            reason = "Second invoice for one shipment"
        elif extra > 100:  # Ignore differences up to one dollar.
            reason = "Charge exceeds contract"
            amount = extra
        else:
            continue
        problems.append(("Billing overcharge", amount, reason, bill["id"]))

    delivered = None
    for event in events:
        if event["status"] == "Delivered":
            delivered = datetime.fromisoformat(event["time"])
            break

    if cancelled:
        if events:
            problems.append(("Orphan or conflict", 0, "Tracking after cancellation", events[-1]["id"]))
        return problems
    if delivered and events[-1]["status"] != "Delivered":
        problems.append(("Orphan or conflict", 0, "Movement after delivery", events[-1]["id"]))

    # 3. Compare the first delivery, or the report cutoff, with the promise.
    promised = datetime.fromisoformat(order["promised"])
    if (delivered or NOW) > promised:
        reason = "Delivered late" if delivered else "Past promise, undelivered"
        if order["tier"] == "Enterprise":
            penalty = min(order["value"] // 10, 40000)
        else:
            penalty = order["value"] // 20
        problems.append(("SLA breach", penalty, reason, ""))

    # 4. A stall is a separate cost for chasing an open shipment.
    if events and not delivered:
        last_scan = datetime.fromisoformat(events[-1]["time"])
        if NOW - last_scan > timedelta(hours=48):
            problems.append(("Stalled shipment", 7500, "No scan for over 48 hours", events[-1]["id"]))
    return problems


def reconcile(groups):
    cases = []
    for key, group in groups.items():
        source = (group["orders"] or group["events"] or group["bills"])[0]
        for kind, risk, reason, ref in check_shipment(group):
            cases.append(dict(order=key, carrier=source["carrier"],
                              tier=source.get("tier", "Unknown"), kind=kind,
                              risk=risk, money=usd(risk), why=reason, ref=ref))
    cases.sort(key=lambda case: case["risk"], reverse=True)
    return cases


def main():
    db = database()
    load(db, read_batch())
    groups = match_records(db)
    cases = reconcile(groups)
    quarantine = db.execute("SELECT source, reason, raw FROM quarantine").fetchall()
    stats = write_report(groups, cases)

    # Format cents for display only after all calculations are complete.
    for group in groups.values():
        for order in group["orders"]:
            order["rate"] = usd(order["rate"])
            order["value"] = usd(order["value"])
        for bill in group["bills"]:
            bill["usd"] = usd(bill["usd"])
    data = dict(groups=groups, cases=cases, quarantine=quarantine, stats=stats)
    Path("dist/data.js").write_text("const data = " + json.dumps(data, indent=2), encoding="utf-8")
    print(len(cases), "exceptions |", stats["total"], "at risk |", len(quarantine), "quarantined")
    db.close()


if __name__ == "__main__":
    main()
