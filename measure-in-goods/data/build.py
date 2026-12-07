"""Build data/goods.js: monthly US-dollar prices of everything the app can measure.

No API keys, no third-party packages, no server. Run it whenever you want fresh data:

    python3 data/build.py

Sources (all free, no key):
  - World Bank Commodity Price Data ("Pink Sheet"), monthly, 1960-   CC BY 4.0
  - FRED (St. Louis Fed) graph CSV export: hourly earnings, house prices, CPI, interest rates,
    exchange rates, bitcoin, producer price indexes for plywood and nitrogen fertilisers (ancap)
  - BLS average retail prices (eggs, milk, bread, ground beef, bananas, chicken, gasoline,
    electricity), via FRED
  - S&P 500 monthly index levels with dividends (datahub.io / GitHub)
  - residential land: AEI Housing Center (2012-) and Davis & Heathcote's land price index (1975-2018)
  - farmland: USDA (ERS history, NASS yearly Land Values report)

The browser does all the maths (ratios, baskets, ranges). This script only collects
prices, puts them on one monthly calendar and writes them out compactly.
"""

from __future__ import annotations

import csv
import io
import json
import re
import shutil
import subprocess
import sys
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / "goods.js"

WB_PAGE = "https://www.worldbank.org/en/research/commodity-markets"
FRED = "https://fred.stlouisfed.org/graph/fredgraph.csv?id={}"
SP500 = "https://raw.githubusercontent.com/datasets/s-and-p-500/main/data/data.csv"
AEI_LAND = "https://www.aei.org/housing/land-price-indicators/"
DAVIS_LAND = "https://www.aei.org/wp-content/uploads/2018/10/LANDDATA_FHFA.NATIONAL.2018Q2.xlsx"
NASS_LAND = "https://esmis.nal.usda.gov/publication/agricultural-land-values"
INDEX_BASE = "1960-01"   # the "invested" items (stocks, bonds) are worth $1 here

# Everything can be measured in everything. Each entry: what one unit is, and how it is priced.
#   thing: how it reads as the thing being measured ("an ounce of gold")
#   unit:  how it reads as the yardstick ("oz of gold")
#   kind:  wb (World Bank column header, scaled), fred (series id, scaled or inverted), sp500, one,
#          calc (worked out below from other series: stocks and bonds with interest, land)
ITEMS = [
    dict(id="usd",    thing="a dollar",             unit="dollars",           kind="one"),
    dict(id="chf",    thing="a swiss franc",        unit="swiss francs",      kind="fred", key="EXSZUS",   invert=True,
         note="exchange rate, monthly average"),
    dict(id="eur",    thing="a euro",               unit="euros",             kind="fred", key="EXUSEU",
         note="exchange rate, monthly average, from 1999"),
    dict(id="gbp",    thing="a british pound",      unit="british pounds",    kind="fred", key="EXUSUK",
         note="exchange rate, monthly average"),
    dict(id="jpy",    thing="a japanese yen",       unit="japanese yen",      kind="fred", key="EXJPUS",   invert=True,
         note="exchange rate, monthly average"),
    dict(id="cpi",    thing="a 1983 dollar",        unit="1983 dollars",      kind="fred", key="CPIAUCSL", scale=0.01,
         note="consumer prices (CPI-U): what cost 1 dollar in 1982-84"),
    dict(id="hour",   thing="an hour of work",      unit="hours of work",     kind="fred", key="AHETPI",   scale=1,
         note="average hourly earnings, US production & non-supervisory workers"),
    dict(id="year",   thing="a year of work",       unit="years of work",     kind="fred", key="AHETPI",   scale=2000,
         note="2000 hours at average hourly earnings"),
    dict(id="house",  thing="an average us house",  unit="us houses",         kind="fred", key="ASPUS",    scale=1,
         note="average sales price of houses sold in the US (quarterly)"),
    dict(id="sp500",  thing="the s&p 500",          unit="s&p 500s",          kind="sp500",
         note="S&P 500 index level, monthly average"),
    dict(id="stocks", thing="us stocks", unit="us stocks", kind="calc",
         note="$1 put into us stocks (the s&p 500) in january 1960, dividends reinvested (published monthly dividends)"),
    dict(id="tbill",  thing="3-month t-bills", unit="3-month t-bills", kind="calc",
         note="$1 in january 1960, rolled over in 3-month us treasury bills"),
    dict(id="tbond",  thing="10-year treasuries", unit="10-year treasuries", kind="calc",
         note="$1 in january 1960 in 10-year us treasuries, interest reinvested. worked out from the monthly yield"),
    dict(id="aaa",    thing="aaa bonds", unit="aaa bonds", kind="calc",
         note="$1 in january 1960 in top-rated (aaa) us corporate bonds, interest reinvested. worked out from the published yield "
              "as a 25-year bond, less an estimated 0.05% a year for defaults and downgrades"),
    dict(id="baa",    thing="baa bonds", unit="baa bonds", kind="calc",
         note="$1 in january 1960 in medium-grade (baa) us corporate bonds, interest reinvested. worked out from the published "
              "yield as a 25-year bond, less an estimated 0.3% a year for defaults and downgrades"),
    dict(id="lot",    thing="a quarter-acre lot",   unit="quarter-acre lots", kind="calc",
         note="us residential land without the house on it: a standard quarter-acre lot, national average. "
              "2012 on: AEI land data (yearly); 1975-2011: Davis & Heathcote's land price index (quarterly). "
              "months in between are interpolated"),
    dict(id="farm",   thing="an acre of farmland",  unit="acres of farmland", kind="calc",
         note="us farm real estate (land and its buildings), average per acre on 1 june (USDA). "
              "months in between are interpolated"),
    dict(id="bitcoin", thing="a bitcoin",           unit="bitcoins",          kind="fred", key="CBBTCUSD",
         note="price, monthly average"),
    # everyday goods: us city average retail prices (BLS average price data, via FRED)
    dict(id="eggs",   thing="a dozen eggs",         unit="dozens of eggs",    kind="fred", key="APU0000708111",
         note="grade a large, us city average retail price"),
    dict(id="milk",   thing="a gallon of milk",     unit="gallons of milk",   kind="fred", key="APU0000709112",
         note="fresh whole milk, us city average retail price, from 1995"),
    dict(id="bread",  thing="a pound of white bread", unit="lbs of white bread", kind="fred", key="APU0000702111",
         note="white pan bread, us city average retail price"),
    dict(id="mince",  thing="a pound of ground beef", unit="lbs of ground beef", kind="fred", key="APU0000703112",
         note="100% ground beef, us city average retail price, from 1984"),
    dict(id="banana", thing="a pound of bananas",   unit="lbs of bananas",    kind="fred", key="APU0000711211",
         note="us city average retail price"),
    dict(id="chicken", thing="a pound of chicken",  unit="lbs of chicken",    kind="fred", key="APU0000706111",
         note="fresh whole chicken, us city average retail price"),
    dict(id="gas",    thing="a gallon of gasoline", unit="gallons of gasoline", kind="fred", key="APU000074714",
         note="unleaded regular at the pump, us city average"),
    dict(id="power",  thing="a month of electricity", unit="months of electricity", kind="fred", key="APU000072610", scale=900,
         note="900 kwh, about what an average us home uses in a month, at the us city average price"),
    dict(id="gold",   thing="an ounce of gold",     unit="oz of gold",        kind="wb", key="Gold",               scale=1),
    dict(id="silver", thing="an ounce of silver",   unit="oz of silver",      kind="wb", key="Silver",             scale=1),
    dict(id="platinum", thing="an ounce of platinum", unit="oz of platinum",  kind="wb", key="Platinum",           scale=1),
    dict(id="oil",    thing="a barrel of oil",      unit="barrels of oil",    kind="wb", key="Crude oil, average", scale=1),
    dict(id="copper", thing="a kilo of copper",     unit="kg of copper",      kind="wb", key="Copper",             scale=0.001),
    dict(id="wheat",  thing="a kilo of wheat",      unit="kg of wheat",       kind="wb", key="Wheat, US HRW",      scale=0.001),
    dict(id="rice",   thing="a kilo of rice",       unit="kg of rice",        kind="wb", key="Rice, Thai 5%",      scale=0.001),
    dict(id="sugar",  thing="a kilo of sugar",      unit="kg of sugar",       kind="wb", key="Sugar, world",       scale=1),
    dict(id="coffee", thing="a kilo of coffee",     unit="kg of coffee",      kind="wb", key="Coffee, Arabica",    scale=1),
    dict(id="cocoa",  thing="a kilo of cocoa",      unit="kg of cocoa",       kind="wb", key="Cocoa",              scale=1),
    dict(id="beef",   thing="a kilo of beef",       unit="kg of beef",        kind="wb", key="Beef",               scale=1),
    dict(id="logs",   thing="a cubic metre of logs", unit="m³ of logs",       kind="wb", key="Logs, Malaysian",    scale=1,
         note="tropical hardwood logs, malaysian export price"),
]

# Farmland, dollars per acre on 1 June (USDA farm real estate: land and buildings).
# 1950-2021: ERS chart data (1950-2023 release). 2022 on: NASS Land Values 2026 Summary, which
# re-benchmarked recent years to the 2022 census. The newest NASS report overrides the years it covers.
FARM_ACRE = {
    1950: 65, 1951: 74, 1952: 82, 1953: 83, 1954: 82, 1955: 85, 1956: 90, 1957: 97, 1958: 103, 1959: 111,
    1960: 117, 1961: 119, 1962: 125, 1963: 130, 1964: 138, 1965: 147, 1966: 158, 1967: 168, 1968: 179, 1969: 189,
    1970: 196, 1971: 203, 1972: 219, 1973: 246, 1974: 302, 1975: 340, 1976: 397, 1977: 474, 1978: 531, 1979: 628,
    1980: 737, 1981: 819, 1982: 823, 1983: 788, 1984: 801, 1985: 713, 1986: 640, 1987: 599, 1988: 632, 1989: 668,
    1990: 683, 1991: 703, 1992: 713, 1993: 736, 1994: 798, 1995: 844, 1996: 887, 1997: 926, 1998: 974, 1999: 1030,
    2000: 1090, 2001: 1150, 2002: 1210, 2003: 1270, 2004: 1340, 2005: 1610, 2006: 1830, 2007: 2010, 2008: 2170,
    2009: 2090, 2010: 2150, 2011: 2300, 2012: 2520, 2013: 2730, 2014: 2940, 2015: 3000, 2016: 2990, 2017: 3030,
    2018: 3100, 2019: 3160, 2020: 3160, 2021: 3380,
    2022: 3720, 2023: 3970, 2024: 4170, 2025: 4350, 2026: 4500,
}

# Bundles: fixed quantities of several goods, each bundle worth exactly one dollar at 1967 prices.
# A part is (label, cents of it in the 1967 dollar, source). Only price changes since 1967 matter,
# so a price index works as well as a price.
BASE_YEAR = "1967"
NITRO = ("fred", "WPU065201")   # PPI nitrogenates: US nitrogen fertilisers, ammonium nitrate among them
PLYWOOD = ("fred", "WPU083")    # PPI plywood, US
BUNDLES = [
    dict(id="ancap",  thing="an ancap",          unit="ancaps",
         note="robert hall's proposed commodity standard (1982). nitrogen fertiliser and plywood: us producer price indexes",
         parts=[("ammonium nitrate", 33, NITRO), ("copper", 12, ("wb", "Copper")),
                ("aluminium", 36, ("wb", "Aluminum")), ("plywood", 19, PLYWOOD)]),
    dict(id="metals", thing="a metals bundle",   unit="metal bundles",
         parts=[(m.lower().replace("aluminum", "aluminium"), 100 / 6, ("wb", m))
                for m in ("Aluminum", "Copper", "Lead", "Nickel", "Tin", "Zinc")]),
    dict(id="food",   thing="a food bundle",     unit="food bundles",
         parts=[(n, 100 / 6, ("wb", k)) for n, k in (("wheat", "Wheat, US HRW"), ("maize", "Maize"), ("rice", "Rice, Thai 5%"),
                                                     ("soybeans", "Soybeans"), ("sugar", "Sugar, world"), ("beef", "Beef"))]),
    dict(id="energy", thing="an energy bundle",  unit="energy bundles",
         parts=[("crude oil", 100 / 3, ("wb", "Crude oil, average")), ("us natural gas", 100 / 3, ("wb", "Natural gas, US")),
                ("european natural gas", 100 / 3, ("wb", "Natural gas, Europe"))]),
]


def get(url: str) -> bytes:
    """Download with curl when it exists (macOS, Linux, GitHub Actions), else urllib.

    Why curl: python.org builds on macOS ship without CA certificates, the World Bank
    refuses Python's default user agent, and FRED refuses unknown ones. curl passes all three.
    """
    if shutil.which("curl"):
        return subprocess.run(["curl", "-fsSL", "--retry", "3", "--retry-all-errors", "-m", "120", url],
                              check=True, capture_output=True).stdout
    with urllib.request.urlopen(url, timeout=120) as r:
        return r.read()


def ym(y: int, m: int) -> str:
    return f"{y:04d}-{m:02d}"


def mnum(k: str) -> int:
    """'1960-01' -> a month count, so months can be subtracted."""
    return int(k[:4]) * 12 + int(k[5:7]) - 1


def mkey(i: int) -> str:
    return ym(i // 12, i % 12 + 1)


def interpolate(points: dict[str, float]) -> dict[str, float]:
    """Monthly values between yearly or quarterly ones: a straight line on a log scale."""
    ks = sorted(points)
    out = {}
    for a, b in zip(ks, ks[1:]):
        ia, ib = mnum(a), mnum(b)
        for i in range(ia, ib):
            out[mkey(i)] = points[a] * (points[b] / points[a]) ** ((i - ia) / (ib - ia))
    out[ks[-1]] = points[ks[-1]]
    return out


def rebase(s: dict[str, float], month: str = INDEX_BASE) -> dict[str, float]:
    return {k: v / s[month] for k, v in s.items()}


# ---------- World Bank Pink Sheet (xlsx, read with the standard library) ----------

NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"


def xlsx_sheet(data: bytes, name: str | None = None) -> list[dict[str, str]]:
    """One sheet of an .xlsx file (the first if no name) as rows of {column letter: cell text}."""
    z = zipfile.ZipFile(io.BytesIO(data))
    try:
        shared = ["".join(t.text or "" for t in si.iter("{%s}t" % NS["m"]))
                  for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", NS)]
    except KeyError:
        shared = []
    targets = {r.get("Id"): r.get("Target") for r in ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
    sheets = {s.get("name"): targets[s.get(REL)] for s in ET.fromstring(z.read("xl/workbook.xml")).find("m:sheets", NS)}
    target = sheets[name] if name else next(iter(sheets.values()))
    path = target.lstrip("/") if target.startswith("/") else "xl/" + target
    rows = []
    for row in ET.fromstring(z.read(path)).find("m:sheetData", NS).findall("m:row", NS):
        r = {}
        for c in row.findall("m:c", NS):
            v = c.find("m:v", NS)
            if v is not None:
                r[re.match(r"[A-Z]+", c.get("r")).group()] = shared[int(v.text)] if c.get("t") == "s" else v.text
        rows.append(r)
    return rows


def pink_sheet() -> dict[str, dict[str, float]]:
    page = get(WB_PAGE).decode("utf-8", "replace")
    links = re.findall(r"https?://[^\"' ]*CMO-Historical-Data-Monthly\.xlsx", page)
    if not links:
        raise RuntimeError("World Bank page has no link to CMO-Historical-Data-Monthly.xlsx")
    header, series = None, {}
    for r in xlsx_sheet(get(links[0]), "Monthly Prices"):
        if header is None:
            if r.get("B", "").startswith("Crude oil"):
                header = {col: name.strip().rstrip("*").strip() for col, name in r.items()}
                series = {name: {} for name in header.values()}
            continue
        m = re.fullmatch(r"(\d{4})M(\d{2})", r.get("A", ""))
        if not m:
            continue
        key = ym(int(m.group(1)), int(m.group(2)))
        for col, name in header.items():
            try:
                series[name][key] = float(r.get(col, ""))
            except ValueError:
                pass  # "…" = no value
    return series


# ---------- FRED (CSV export, no key) ----------

def fred(series_id: str) -> dict[str, float]:
    """Monthly values; a daily series (bitcoin) is averaged over each month."""
    rows = csv.reader(io.StringIO(get(FRED.format(series_id)).decode()))
    next(rows)
    sums: dict[str, list[float]] = {}
    for d, v in rows:
        try:
            x = float(v)
        except ValueError:
            continue
        t = sums.setdefault(d[:7], [0.0, 0])
        t[0] += x
        t[1] += 1
    return {k: t / n for k, (t, n) in sums.items()}


def fill_quarters(s: dict[str, float]) -> dict[str, float]:
    """Quarterly series (dated at the quarter's first month): same value for all three months."""
    out = {}
    for k, v in s.items():
        y, m = int(k[:4]), int(k[5:])
        for i in range(3):
            out[ym(y, m + i)] = v
    return out


# ---------- S&P 500 monthly ----------

def sp500() -> tuple[dict[str, float], dict[str, float]]:
    """The index level, and $1 invested with dividends reinvested.

    The dividend is a yearly rate per index unit, so a month earns a twelfth of it. It lags the
    index by a few months: the last known dividend stands in for at most six months."""
    rows = [r for r in csv.DictReader(io.StringIO(get(SP500).decode())) if r.get("SP500")]
    level = {r["Date"][:7]: float(r["SP500"]) for r in rows}
    total, prev, div, stale = {}, None, None, 0
    for r in rows:
        k, p = r["Date"][:7], float(r["SP500"])
        if r.get("Dividend"):
            div, stale = float(r["Dividend"]), 0
        else:
            stale += 1
        if prev is None:
            total[k] = 1.0
        elif div is None or stale > 6:
            break
        else:
            total[k] = total[pk] * (p + div / 12) / prev
        prev, pk = p, k
    return level, total


# ---------- bonds: a total-return index from monthly yields ----------

# What a rating's yield series leaves out. Such a series only ever holds bonds that still have the rating, so a
# default, or the fall in price of a bond that is downgraded, never shows; a fund holding the bonds pays for both.
# Rough long-run averages in percent a year, taken off the return: published default studies find next to no
# defaults for aaa; for baa about 0.2% a year default and about 40% is recovered, and downgrades cost about as
# much again. An estimate, not a measurement.
CREDIT_LOSS = {"aaa": 0.05, "baa": 0.3}


def bond_index(yields: dict[str, float], years: float | None, loss: float = 0.0) -> dict[str, float]:
    """What $1 grows to, from monthly yields (percent a year).

    Each month buy a new bond at par, its coupon the yield of that month; a month later sell it at the
    next month's yield and keep a month of interest. years=None: treasury bills, which just earn their yield.
    loss: credit losses in percent a year, taken off evenly month by month.
    Yields are monthly averages, so this is a close model of a bond fund, not an exact one."""
    ks = sorted(yields)
    out = {ks[0]: 1.0}
    for a, b in zip(ks, ks[1:]):
        if mnum(b) - mnum(a) != 1:
            raise RuntimeError(f"gap in yields between {a} and {b}")
        c, y = yields[a] / 100, yields[b] / 100
        r = c / 12 - loss / 100 / 12
        if years:
            n, h = 2 * (years - 1 / 12), y / 2   # half-year coupons left, half-year yield
            price = c / 2 * (1 - (1 + h) ** -n) / h + (1 + h) ** -n
            r += price - 1
        out[b] = out[a] * (1 + r)
    return out


# ---------- land without the house ----------

def land_lot() -> dict[str, float]:
    """A standard quarter-acre residential lot, land only, US average, in dollars.

    2012 on: AEI Housing Center land values (Davis, Larson, Oliner and Shui), yearly, set at July.
    1975-2011: Davis and Heathcote's quarterly land price index, scaled to meet AEI in 2012."""
    page = get(AEI_LAND).decode("utf-8", "replace")
    links = re.findall(r"https?://[^\"' ]*AEI_adjusted-Land-Data[^\"' ]*\.xlsx", page)
    if not links:
        raise RuntimeError("AEI page has no link to the land data")
    rows = xlsx_sheet(get(sorted(set(links))[-1]), "Nation")
    if "1/4 Acre" not in rows[0].get("D", ""):
        raise RuntimeError(f"AEI land data: column D is {rows[0].get('D')!r}, expected the quarter-acre lot")
    aei = {int(float(r["B"])): float(r["D"]) for r in rows[1:] if r.get("B") and r.get("D")}
    davis = {}
    for r in xlsx_sheet(get(DAVIS_LAND))[1:]:
        m = re.fullmatch(r"(\d{4})Q([1-4])", r.get("A", ""))
        if m and r.get("E"):   # E: LAND_PI
            davis[int(m[1]), int(m[2])] = float(r["E"])
    first = min(aei)
    joint = [v for (y, _), v in davis.items() if y == first]
    scale = aei[first] / (sum(joint) / len(joint))
    points = {ym(y, 3 * q - 1): v * scale for (y, q), v in davis.items() if y < first}
    points.update({ym(y, 7): v for y, v in aei.items()})
    return interpolate(points)


def farmland() -> dict[str, float]:
    """Dollars per acre of US farm real estate, set at June, with the newest NASS report on top."""
    acre = dict(FARM_ACRE)
    try:
        page = get(NASS_LAND).decode("utf-8", "replace")
        links = {(m[2], m[1]): m[0] for m in re.finditer(r"(?:https://esmis\.nal\.usda\.gov)?/sites/default/release-files/[^\"' >]*?/land(\d\d)(\d\d)\.txt", page)}
        if not links:
            raise RuntimeError("no Land Values report found")
        url = links[max(links)]
        url = url if url.startswith("http") else "https://esmis.nal.usda.gov" + url
        report = nass_farm_values(get(url).decode("utf-8", "replace"))
        print(f"  NASS {url.rsplit('/', 1)[1]}: {report}", file=sys.stderr)
        acre.update(report)
    except Exception as e:   # the table above is enough to go on with
        print(f"  NASS land values not read ({e}); using the built-in table", file=sys.stderr)
    return interpolate({ym(y, 6): float(v) for y, v in acre.items()})


def nass_farm_values(txt: str) -> dict[int, float]:
    """The United States row of "Farm Real Estate Average Value per Acre" in a NASS Land Values report."""
    title, years = "", []
    for line in txt.splitlines():
        if re.match(r"[A-Z][A-Za-z ,-]* Average Value per Acre", line) and "...." not in line:
            title, years = line, []
        elif m := re.match(r"\s*Region and State\s*:(.*)", line):
            years = [int(f) for f in m[1].split(":") if re.fullmatch(r"\s*\d{4}\s*", f)]
        elif title.startswith("Farm Real Estate") and years and line.startswith("United States"):
            nums = re.findall(r"\d[\d,]*", line.split(":", 1)[1])[:len(years)]
            if len(nums) == len(years):
                return {y: float(n.replace(",", "")) for y, n in zip(years, nums)}
    raise RuntimeError("no United States farm real estate row")


# ---------- put it together ----------

def previous(item_id: str) -> dict[str, float]:
    """The series as the last goods.js has it; empty if there is none."""
    try:
        old = json.loads(OUT.read_text().split("window.GOODS = ", 1)[1].strip().rstrip(";"))
    except (OSError, IndexError, ValueError):
        return {}
    t0 = int(old["start"][:4]) * 12 + int(old["start"][5:]) - 1
    at = lambda i: ym((t0 + i) // 12, (t0 + i) % 12 + 1)
    for it in old.get("items", []):
        if it.get("id") == item_id and "v" in it:
            return {at(it["from"] + j): v for j, v in enumerate(it["v"]) if v is not None}
    return {}


def or_last(item_id: str, fetch) -> dict[str, float]:
    """Some sites refuse a cloud runner (AEI does): then keep the item's values from the last build, and say so."""
    try:
        return fetch()
    except Exception as e:  # noqa: BLE001 - any failure of that one source
        old = previous(item_id)
        if not old:
            raise
        print(f"{item_id}: could not fetch ({str(e)[:160]}); keeping the values from the last build", file=sys.stderr)
        return old


def sig(x: float, n: int = 5) -> float:
    return float(f"{x:.{n}g}")


def main() -> None:
    print("fetching World Bank Pink Sheet …", file=sys.stderr)
    wb = pink_sheet()
    fred_cache: dict[str, dict[str, float]] = {}
    print("fetching S&P 500 …", file=sys.stderr)
    sp, sp_total = sp500()

    def source(kind: str, key: str) -> dict[str, float]:
        if kind == "wb":
            return wb[key]
        if key not in fred_cache:
            print(f"fetching FRED {key} …", file=sys.stderr)
            fred_cache[key] = fill_quarters(fred(key)) if key == "ASPUS" else fred(key)
        return fred_cache[key]

    this_month = date.today().strftime("%Y-%m")
    done = lambda s: {k: v for k, v in s.items() if v > 0 and k < this_month}   # the running month is not over yet
    print("working out stocks, bonds and land …", file=sys.stderr)
    calc = {
        "stocks": rebase(sp_total),
        "tbill": rebase(bond_index(done(source("fred", "TB3MS")), None)),
        "tbond": rebase(bond_index(done(source("fred", "GS10")), 10)),
        "aaa": rebase(bond_index(done(source("fred", "AAA")), 25, CREDIT_LOSS["aaa"])),
        "baa": rebase(bond_index(done(source("fred", "BAA")), 25, CREDIT_LOSS["baa"])),
        "lot": or_last("lot", land_lot),      # scraped from web pages, the likeliest to fail
        "farm": or_last("farm", farmland),
    }
    raw: dict[str, dict[str, float]] = {}
    for it in ITEMS:
        kind = it["kind"]
        src = sp if kind == "sp500" else calc[it["id"]] if kind == "calc" else None if kind == "one" else source(kind, it["key"])
        f = (lambda v: 1 / v) if it.get("invert") else (lambda v, x=it.get("scale", 1): v * x)
        raw[it["id"]] = None if src is None else {k: f(v) for k, v in done(src).items()}

    # bundles: value(t) = sum of share x price(t) / average price in the base year
    for bd in BUNDLES:
        parts = []
        for label, cents, (kind, key) in bd["parts"]:
            s = {k: v for k, v in source(kind, key).items() if v > 0 and k < this_month}
            base = [v for k, v in s.items() if k.startswith(BASE_YEAR)]
            if len(base) != 12:
                raise RuntimeError(f"{bd['id']}: {label} has {len(base)} months in {BASE_YEAR}")
            parts.append((cents / 100 / (sum(base) / 12), s))
        common = set.intersection(*(set(s) for _, s in parts))
        raw[bd["id"]] = {k: sum(q * s[k] for q, s in parts) for k in common}

    # one calendar from the earliest to the latest month any series has
    keys = sorted({k for s in raw.values() if s for k in s})
    first, last = keys[0], keys[-1]
    months = []
    y, m = int(first[:4]), int(first[5:])
    while ym(y, m) <= last:
        months.append(ym(y, m))
        y, m = (y + 1, 1) if m == 12 else (y, m + 1)

    items = []
    for it in ITEMS + BUNDLES:
        s = raw[it["id"]]
        entry = {k: it[k] for k in ("id", "thing", "unit", "note") if k in it}
        if "parts" in it:
            entry["parts"] = [[label, round(cents, 1)] for label, cents, _ in it["parts"]]
            entry["base"] = BASE_YEAR
        if s is None:
            entry["one"] = True
        else:
            have = [i for i, k in enumerate(months) if k in s]
            a, b = have[0], have[-1]
            # gaps inside the range: null (the chart breaks the line there)
            entry["from"] = a
            entry["v"] = [sig(s[months[i]]) if months[i] in s else None for i in range(a, b + 1)]
        items.append(entry)

    data = {
        "built": date.today().isoformat(),
        "start": first,
        "months": len(months),
        "items": items,
        "sources": [
            {"name": "World Bank Commodity Price Data (The Pink Sheet)", "url": WB_PAGE, "license": "CC BY 4.0"},
            {"name": "FRED, Federal Reserve Bank of St. Louis (CPIAUCSL, AHETPI, ASPUS, WPU083, WPU065201; yields TB3MS, GS10, "
                     "AAA, BAA; exchange rates EXSZUS, EXUSEU, EXUSUK, EXJPUS; CBBTCUSD)",
             "url": "https://fred.stlouisfed.org/"},
            {"name": "Stock index levels and dividends, monthly (datahub.io)", "url": "https://github.com/datasets/s-and-p-500"},
            {"name": "Land prices: AEI Housing Center land price indicators; Davis & Heathcote land price index", "url": AEI_LAND},
            {"name": "Farmland values: USDA ERS and NASS Land Values", "url": NASS_LAND},
        ],
    }
    # same prices as last time: leave the file alone (so the monthly job only commits real news)
    same = lambda d: {k: v for k, v in d.items() if k != "built"}
    if OUT.exists():
        try:
            old = json.loads(OUT.read_text().split("window.GOODS = ", 1)[1].strip().rstrip(";"))
            if same(old) == same(data):
                print("no new prices, goods.js unchanged", file=sys.stderr)
                return
        except (IndexError, ValueError):
            pass
    js = "/* generated by data/build.py – do not edit */\nwindow.GOODS = " + json.dumps(data, separators=(",", ":")) + ";\n"
    OUT.write_text(js)
    print(f"wrote {OUT.name}: {len(items)} items, {first} … {last}, {len(js) // 1024} KB", file=sys.stderr)


if __name__ == "__main__":
    main()
