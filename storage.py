"""Load immutable snapshots into SQLite. Store money as integer US cents."""
import json
import re
import sqlite3
from datetime import datetime, timedelta
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path

NOW = datetime(2026,12,30,23,59)
CARRIERS = ["Atlas","Beacon","Cobalt"]
TABLES = ["orders","events","bills"]

def stamp(value):
    for fmt in ("%Y-%m-%d %H:%M:%S","%Y-%m-%d %H:%M","%d/%m/%Y %H:%M"):
        try:
            return str(datetime.strptime(str(value),fmt))
        except ValueError:
            pass
    raise ValueError(f"Invalid UTC timestamp {value!r}")

def cents(value):
    match = re.fullmatch(r'(USD|EUR|\$)?\s*(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d{1,2}))?', str(value).strip())
    if not match:
        raise ValueError(f"Invalid or unsupported amount {value!r}")
    currency, whole, fraction = match.groups()
    number = Decimal(whole.replace(",","")+"."+(fraction or "0"))
    fx = 110 if currency=="EUR" else 100
    return int((number*fx).quantize(Decimal(1),rounding=ROUND_HALF_UP))

def usd(n):
    return f"${n//100:,}.{n%100:02}"

def database(path=":memory:"):
    db = sqlite3.connect(path)
    for table in TABLES:
        db.execute(f"CREATE TABLE IF NOT EXISTS {table}(id TEXT PRIMARY KEY, payload TEXT)")
    db.execute("CREATE TABLE IF NOT EXISTS quarantine(source TEXT, raw TEXT, reason TEXT, PRIMARY KEY(source,raw))")
    return db

def normalize(table, row):
    if not isinstance(row,dict):
        raise ValueError("Expected JSON object")
    r = row.copy()
    if not re.fullmatch("SS-[0-9]+",str(r.get("order",""))):
        raise ValueError("Invalid order ID")
    if r.get("carrier") not in CARRIERS:
        raise ValueError("Missing or unknown carrier code")
    if table=="orders":
        r["promised"]=stamp(r["promised"])
        if r.get("tier") not in ["Enterprise","Standard"] or r.get("status") not in ["Active","Cancelled"]:
            raise ValueError("Invalid ERP tier or status")
        for field in ("rate","value"):
            r[field]=cents(r[field])
        return r["order"], r
    if not isinstance(r.get("id"),str) or not r["id"].strip():
        raise ValueError("Missing record ID")
    r["time"]=stamp(r["time"])
    if table=="bills":
        r["usd"]=cents(r["amount"])
    elif r.get("status") not in ["PickedUp","InTransit","Delayed","OutForDelivery","Delivered"]:
        raise ValueError("Invalid tracking status")
    return r["id"], r

def load(db,batch):
    with db:
        for table in TABLES:
            for row in batch.get(table,[]):
                raw = json.dumps(row,sort_keys=True)
                try:
                    key, record = normalize(table,row)
                    payload = json.dumps(record,sort_keys=True)
                    old = db.execute(f"SELECT payload FROM {table} WHERE id=?",(key,)).fetchone()
                    if old and old[0]!=payload:
                        raise ValueError(f"Different payload for existing ID {key}")
                    db.execute(f"INSERT OR IGNORE INTO {table} VALUES (?,?)",(key,payload))
                except (KeyError, ValueError,ArithmeticError) as exc:
                    reason = f"Missing field {exc}" if isinstance(exc,KeyError) else str(exc)
                    db.execute("INSERT OR IGNORE INTO quarantine VALUES (?,?,?)",(table,raw,reason))

def read_batch():
    batch={}
    for name in TABLES:
        raw=Path(f"data/{name}.json").read_text(encoding="utf-8")
        try:
            rows=json.loads(raw)
            batch[name]=rows if isinstance(rows,list) else [rows]
        except json.JSONDecodeError:
            batch[name]=[raw]
    return batch

