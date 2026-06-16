#!/usr/bin/env python3
"""Read the 5 Muscat Bay leasing workbooks -> anonymised aggregates -> src/data/leasing.json"""
import os, re, json, datetime
import openpyxl

SRC = "/Users/sam24/Downloads/Saleem Project"
OUT = "/Users/sam24/Downloads/muscatbay-leasing/src/data/leasing.json"
TODAY = datetime.date(2026, 6, 16)
os.chdir(SRC)


def cell_date(v):
    if isinstance(v, datetime.datetime):
        return v.date()
    if isinstance(v, datetime.date):
        return v
    return None


def num(v):
    return v if isinstance(v, (int, float)) and not isinstance(v, bool) else None


def norm_type(t):
    s = " ".join(str(t).upper().replace("-", " ").split())
    if "DUPLEX" in s:
        return "Duplex"
    m = re.search(r"(\d)\s*BR", s)
    br = m.group(1) if m else None
    villa = "VILLA" in s
    suff = ""
    if not villa:
        if re.search(r"\bS\b", s):
            suff = " (S)"
        elif re.search(r"\bL\b", s):
            suff = " (L)"
    if br:
        return f"{br} BR Villa" if villa else f"{br} BR{suff}"
    return " ".join(str(t).split()).strip() or "Unknown"


def norm_zone(z):
    s = " ".join(str(z).split()).strip()
    if s in ("3A", "3B"):
        return "Zone " + s
    if "5A" in s or "5B" in s:
        return "Zone 5A & 5B"
    return "Other"


def norm_nat(n):
    s = " ".join(str(n).split()).strip().title()
    return {"Italiana": "Italian"}.get(s, s) or "Unknown"


def bucket(days):
    if days is None:
        return "Unknown"
    if days < 0:
        return "Expired"
    if days <= 90:
        return "0–90 days"
    if days <= 180:
        return "91–180 days"
    if days <= 365:
        return "181–365 days"
    return "365+ days"


def tally(items):
    d = {}
    for x in items:
        d[x] = d.get(x, 0) + 1
    return d


# ---- residential ----
wb = openpyxl.load_workbook("Master Leasing sheet Residential 19-02-2026.xlsx", data_only=True)
rows = list(wb.active.iter_rows(values_only=True))[2:]
res = []
for r in rows:
    if not r or r[0] is None:
        continue
    end = cell_date(r[22]); start = cell_date(r[21])
    days = (end - TODAY).days if end else None
    res.append({"zone": norm_zone(r[5]), "type": norm_type(r[6]), "nat": norm_nat(r[15]),
                "rent": num(r[20]), "start": start.isoformat() if start else None,
                "end": end.isoformat() if end else None, "days": days,
                "bucket": bucket(days), "active": (days is not None and days >= 0)})
wb.close()
res_active = [x for x in res if x["active"]]
RES = {"count": len(res), "active": len(res_active),
       "expired": sum(1 for x in res if x["days"] is not None and x["days"] < 0),
       "rent_total": round(sum(x["rent"] for x in res if x["rent"]), 2),
       "rent_active": round(sum(x["rent"] for x in res_active if x["rent"]), 2),
       "by_zone": tally([x["zone"] for x in res]), "by_type": tally([x["type"] for x in res]),
       "by_nat": tally([x["nat"] for x in res]), "by_bucket": tally([x["bucket"] for x in res]),
       "table": [{"zone": x["zone"], "type": x["type"], "nat": x["nat"], "rent": x["rent"],
                  "start": x["start"], "end": x["end"], "bucket": x["bucket"], "active": x["active"]}
                 for x in sorted(res, key=lambda y: (y["end"] or "9999"))]}

# ---- commercial ----
wb = openpyxl.load_workbook("Master Leasing sheet - Commercial---.xlsx", data_only=True)
rows = list(wb.active.iter_rows(values_only=True))[1:]
com = []
for r in rows:
    if not r or r[0] is None:
        continue
    rent = num(r[5]); rm_l = (str(r[5]) + " " + str(r[14])).lower()
    arr = "Fixed rent" if rent else ("Rent waiver" if "waiver" in rm_l else
          ("Revenue share" if ("share" in rm_l or "revenue" in rm_l) else "Other"))
    typ = " ".join(str(r[3]).split()) if r[3] else None
    if not typ:
        continue
    end = cell_date(r[16]); start = cell_date(r[15])
    days = (end - TODAY).days if end else None
    com.append({"tenant": " ".join(str(r[9]).split()) if r[9] else "—", "type": typ,
                "loc": " ".join(str(r[2]).split()) if r[2] else "—", "rent": rent, "arr": arr,
                "start": start.isoformat() if start else None, "end": end.isoformat() if end else None,
                "days": days, "bucket": bucket(days), "active": (days is not None and days >= 0)})
wb.close()
COM = {"count": len(com), "active": sum(1 for x in com if x["active"]),
       "rent_total": round(sum(x["rent"] for x in com if x["rent"]), 2),
       "fixed_n": sum(1 for x in com if x["rent"]),
       "revshare_n": sum(1 for x in com if x["arr"] == "Revenue share"),
       "waiver_n": sum(1 for x in com if x["arr"] == "Rent waiver"),
       "by_arr": tally([x["arr"] for x in com]), "by_loc": tally([x["loc"] for x in com]),
       "by_rent": sorted([{"name": x["tenant"], "value": round(x["rent"], 2)} for x in com if x["rent"]],
                         key=lambda y: -y["value"]),
       "table": [{"tenant": x["tenant"], "type": x["type"], "loc": x["loc"], "rent": x["rent"],
                  "arr": x["arr"], "start": x["start"], "end": x["end"], "bucket": x["bucket"], "active": x["active"]}
                 for x in sorted(com, key=lambda y: -(y["rent"] or 0))]}

# ---- SPAR ----
wb = openpyxl.load_workbook("Muscat Bay Sales Report (SPAR)- 2026.xlsx", data_only=True)
rows = list(wb.active.iter_rows(values_only=True))
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
cols = {"Jun": 2, "May": 4, "Apr": 6, "Mar": 8, "Feb": 10, "Jan": 12}
ts, tn, daily = [], [], {}
for m in months:
    cs = cols[m]
    ts.append(round(num(rows[2][cs]) or 0, 3)); tn.append(int(num(rows[2][cs + 1]) or 0))
    ds = [round(num(rows[ri][cs]), 3) if num(rows[ri][cs]) is not None else None for ri in range(3, 34) if ri < len(rows)]
    daily[m] = {"sales": ds}
wb.close()
SPAR = {"months": months, "sales": ts, "nob": tn,
        "basket": [round(ts[i] / tn[i], 2) if tn[i] else 0 for i in range(len(months))],
        "daily": daily, "partial": ["Jun"], "ytd_sales": round(sum(ts), 2), "ytd_nob": sum(tn)}

# ---- guests ----
wb = openpyxl.load_workbook("Number of Guests and Hotel residents.xlsx", data_only=True)
gm, g, hr = [], [], []
for r in list(wb.active.iter_rows(values_only=True))[2:]:
    if not r or not isinstance(r[0], datetime.datetime):
        continue
    gm.append(r[0].strftime("%b")); g.append(int(num(r[1]) or 0)); hr.append(int(num(r[2]) or 0))
wb.close()
GUESTS = {"months": gm, "guests": g, "residents": hr, "partial": ["Jun"],
          "ytd_guests": sum(g), "ytd_residents": sum(hr)}

# ---- vehicles ----
wb = openpyxl.load_workbook("Vehicles Entering Muscat Bay 2025 and 2026.xlsx", data_only=True)
vm, v25, v26 = [], [], []
for r in list(wb.active.iter_rows(values_only=True))[1:]:
    if not r or r[1] is None:
        continue
    vm.append(str(r[1]).strip()[:3])
    v25.append(int(num(r[2]) or 0) or None)
    v26.append(int(num(r[3])) if num(r[3]) is not None else None)
wb.close()
n26 = sum(1 for x in v26 if x is not None)
y25 = sum(v25[i] for i in range(n26) if v25[i]); y26 = sum(x for x in v26[:n26] if x)
VEH = {"months": vm, "v2025": v25, "v2026": v26, "n2026": n26, "ytd_2025_same": y25,
       "ytd_2026": y26, "yoy_pct": round((y26 - y25) / y25 * 100, 1) if y25 else 0,
       "total_2025": sum(x for x in v25 if x)}

DATA = {"meta": {"today": TODAY.isoformat(), "currency": "OMR"},
        "res": RES, "com": COM, "spar": SPAR, "guests": GUESTS, "veh": VEH}

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(DATA, f, ensure_ascii=False, separators=(",", ":"))
print("WROTE", OUT)
print("res on-file/active/expired:", RES["count"], RES["active"], RES["expired"],
      "| com:", COM["count"], "| spar ytd:", SPAR["ytd_sales"], "| veh yoy:", VEH["yoy_pct"])
