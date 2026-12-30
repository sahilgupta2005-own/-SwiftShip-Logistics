import unittest
from storage import database, read_batch, load, TABLES, cents, NOW, timedelta, Path
from main import reconcile, match_records
from report import report, summary

def snapshot(db):
    groups = match_records(db)
    cases = reconcile(groups)
    return dict(groups=groups, cases=cases, stats=summary(groups,cases))


class TestPipeline(unittest.TestCase):
    def setUp(self):
        self.db=database()
        self.addCleanup(self.db.close)
        self.base=read_batch()
        load(self.db,self.base)

    def test_repeated_batch(self):
        initial=snapshot(self.db)
        load(self.db,self.base)
        self.assertEqual(initial,snapshot(self.db))
        self.assertEqual([self.db.execute("SELECT COUNT(*) FROM "+t).fetchone()[0]
                          for t in TABLES+["quarantine"]],[60,172,63,3])

    def test_totals(self):
        s=snapshot(self.db)
        m=s["stats"]
        self.assertEqual((m["total"],m["over"],m["late"],m["active"]),("$7,220.00",10,9,58))
        self.assertEqual(len(s["cases"]),26)
        for split in ("types","carriers"):
            self.assertEqual(sum(map(cents,m[split].values())),cents(m["total"]))
        self.assertEqual(set(m["types"]),{"SLA breach","Stalled shipment","Billing overcharge","Orphan or conflict"})

    def test_conflict(self):
        load(self.db,{"events":[dict(self.base["events"][0],status="Delayed"),None]})
        self.assertEqual(self.db.execute("SELECT count(*) FROM quarantine").fetchone()[0],5)

    def test_currency(self):
        self.assertEqual(cents("EUR 336.36"),37000)
        self.assertEqual(cents("$1,255.00"),125500)
        with self.assertRaises(ValueError):
            cents("USD ??")

    def test_exact_boundaries(self):
        d=database()
        self.addCleanup(d.close)
        b=dict(self.base["bills"][0],amount="306.00")
        e=dict(self.base["events"][-1],time=str(NOW-timedelta(hours=48)))
        load(d,dict(orders=[dict(self.base["orders"][0],promised=str(NOW))],events=[e],bills=[b]))
        self.assertEqual(reconcile(match_records(d)),[])

    def test_ordering(self):
        groups=match_records(self.db)
        cases=reconcile(groups)
        self.assertEqual(groups["SS-1001"]["events"][-1]["status"],"Delivered")
        self.assertEqual([c["risk"] for c in cases if c["order"]=="SS-1007"],[27000,7500])
        self.assertEqual([c["risk"] for c in cases if c["order"]=="SS-1041"],[50500])

    def test_repair(self):
        bad = next(o for o in self.base["orders"] if o["order"]=="SS-1062")
        bad["promised"]="02/12/2026 12:00"
        db=database()
        self.addCleanup(db.close)
        load(db,self.base)
        self.assertEqual(db.execute("SELECT COUNT(*) FROM quarantine").fetchone()[0],2)
        self.assertEqual(len(snapshot(db)["cases"]),27)

    def test_grounding(self):
        s=snapshot(self.db)
        expected=report(s["groups"],s["cases"],s["stats"])
        saved=Path("FINDINGS.md").read_text(encoding="utf-8")
        self.assertEqual(saved,expected)
        self.assertNotEqual(saved.replace("INV-1001","INV-1002"),expected)
        self.assertNotEqual(saved.replace("$950.00","$955.00"),expected)
