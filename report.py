"""Aggregate the exception list and fill the two email templates."""
from pathlib import Path
from storage import usd


def summarize(cases, field):
    totals = {}
    for case in cases:
        label = case[field]
        totals[label] = totals.get(label, 0) + case["risk"]
    ranked = sorted(totals, key=totals.get, reverse=True)
    return {name: usd(totals[name]) for name in ranked}


def summary(groups, cases):
    active = 0
    for group in groups.values():
        if group["orders"] and group["orders"][0]["status"] == "Active":
            active += 1
    late = sum(c["kind"] == "SLA breach" for c in cases)
    return dict(total=usd(sum(c["risk"] for c in cases)),
                late=late, active=active,
                rate=f"{100 * late / active:.1f}%" if active else "N/A",
                over=sum(c["kind"] == "Billing overcharge" for c in cases),
                types=summarize(cases, "kind"), carriers=summarize(cases, "carrier"))


def write_report(groups, cases):
    stats = summary(groups, cases)
    Path("FINDINGS.md").write_text(report(groups, cases, stats), encoding="utf-8")
    return stats


def report(groups, cases, stats):
    lines=["# SwiftShip | 30-day reconciliation","1–30 December 2026 · UTC · synthetic data",
        f"Gross exposure {stats['total']}. {stats['late']} of {stats['active']} active orders missed promise ({stats['rate']}).",
        "## Exposure by type", *[f"- {k} — {v}" for k,v in stats["types"].items()],
        "## Exposure by carrier", *[f"- {k} — {v}" for k,v in stats["carriers"].items()],
        "## Three largest preventive actions"]
    actions={"Charge exceeds contract":"Check rates before paying invoices",
        "Second invoice for one shipment":"Block repeat bills by shipment",
        "Cancelled shipment":"Match cancellation status before payment",
        "Past promise, undelivered":"Escalate overdue shipments",
        "Delivered late":"Intervene before the promised time",
        "No scan for over 48 hours":"Chase missing scans",
        "No matching ERP order":"Hold unmatched charges"}
    for reason,total in list(summarize(cases,"why").items())[:3]:
        lines.append(f"- {actions.get(reason,reason)} — {total} across {sum(c['why']==reason for c in cases)} cases")
    lines+=["## Three largest individual exceptions"]
    for c in cases[:3]:
        if c["kind"] != "Billing overcharge":
            lines.append(f"{c['order']} — {c['why']} ({c['money']}). Review evidence in dashboard.")
            continue
        k=c["order"]
        g=groups[k]
        o=g["orders"][0]
        b=next(bill for bill in g["bills"] if bill["id"] == c["ref"])
        delivery = next((e["time"] for e in g["events"] if e["status"] == "Delivered"), "unavailable")
        cause=(f"The ledger already has {g['bills'][0]['id']} for {usd(g['bills'][0]['usd'])} at {g['bills'][0]['time']}. Hold the entire second charge."
               if c["why"]=="Second invoice for one shipment" else "The order was cancelled. Hold the full bill." if c["why"]=="Cancelled shipment" else "The billed price exceeds the agreed rate. Ask for the rate sheet and supporting fees before paying the difference.")
        lines.append(f"**{k} · {g['orders'][0]['carrier']}** — Promised {o['promised']}, delivery scan {delivery}. At {b['time']}, {b['id']} billed {usd(b['usd'])} against {usd(o['rate'])} contracted per shipment. {cause} Amount in question — {c['money']}.")
    first = next((c for c in cases if c["why"] == "Charge exceeds contract"), None)
    if not first:
        return "\n\n".join(lines + ["No rate dispute to send."])
    g=groups[first["order"]]
    b=g["bills"][0]
    o=g["orders"][0]
    lines+=["## Carrier email",f"""Subject: Request for credit on {b['id']} / {o['order']}

Hello {o['carrier']} Billing,

We received {b['id']} for {usd(b['usd'])} against a contracted rate of {usd(o['rate'])} on {o['order']}. Please issue a credit for {first['money']} or send the signed approval for the additional charge within two business days. We will hold the disputed portion pending your reply.

Regards,  
SwiftShip Accounts Payable"""]
    k = next((c["order"] for c in cases if c["why"] == "Past promise, undelivered" and groups[c["order"]]["events"]), None)
    if not k:
        return "\n\n".join(lines + ["No overdue shipment with tracking to update."])
    g=groups[k]
    lines+=["## Customer email",f"""Subject: Delivery update for {k}

Hello,

We missed the promised delivery time of {g['orders'][0]['promised']} UTC for {k}. I’m sorry for the delay. The last scan at {g['events'][-1]['time']} UTC showed the shipment in transit. We will contact {g['orders'][0]['carrier']} now to confirm its location and send you an update within two hours, even if a delivery time is still pending.

Regards,  
SwiftShip Operations"""]
    return "\n\n".join(lines)+"\n"

