#!/usr/bin/env python3
"""Build the compact catalog consumed by the Amiri Match app.

Input : data/streams.json  (matchnow export)
Output: app/src/main/assets/catalog.json

The builder merges duplicate channels, turns every source into a quality
option (lowest first so weak devices start light), normalises the 90 raw
category names into clean packages/groups, and folds the Quran recitations
into one reciter per channel with 114 surah options.
"""
import argparse
import collections
import datetime
import json
import os
import re
import sys
import unicodedata
from urllib.parse import urlsplit

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DEFAULT_SRC = os.path.join(ROOT, "data", "streams.json")
DEFAULT_OUT = os.path.join(ROOT, "app", "src", "main", "assets", "catalog.json")

QURAN_GROUP = "القرآن الكريم"

PACKAGE_MAP = {
    "STC TV": "STC TV",
    "STC TV SPORTS": "STC TV SPORTS",
    "WORLD  SPORTS": "رياضة عالمية",
    "WORLD SPORTS": "رياضة عالمية",
    "ARABIC  SPORTS": "رياضة عربية",
    "ARABIC SPORTS": "رياضة عربية",
    "قنوات الرياضة العربية": "رياضة عربية",
    "قنوات الرياضة المصرية": "رياضة مصرية",
    "FRANCE CHANNELS  🇫🇷": "قنوات فرنسا",
    "FRANCE CHANNELS": "قنوات فرنسا",
    "ALGERIA CHANNELS  🇩🇿": "قنوات الجزائر",
    "ALGERIA CHANNELS": "قنوات الجزائر",
    "القنوات الجزائرية": "قنوات الجزائر",
    "Algeria": "قنوات الجزائر",
    "TURKICH CHANNELS  🇹🇷": "قنوات تركيا",
    "TURKICH CHANNELS": "قنوات تركيا",
    "KIDS  CHANNELS": "قنوات الأطفال",
    "KIDS CHANNELS": "قنوات الأطفال",
    "قنوات الأطفال": "قنوات الأطفال",
    "MBC  CHANNELS": "قنوات MBC",
    "MBC CHANNELS": "قنوات MBC",
    "ام بى سى": "قنوات MBC",
    "MBC جودة متوسطة": "قنوات MBC",
    "OSN  CHANNELS": "باقة OSN",
    "OSN CHANNELS": "باقة OSN",
    "باقة OSN": "باقة OSN",
    "IRAQ  CHANNELS     🇮🇶": "قنوات العراق",
    "IRAQ CHANNELS": "قنوات العراق",
    "SAUDIA CHANNELS  🇸🇦": "قنوات السعودية",
    "SAUDIA CHANNELS": "قنوات السعودية",
    "ALWAN TV CHANNELS": "قنوات ألوان",
    "ألوان الرياضية": "قنوات ألوان",
    "MOROCO CHANNELS  🇲🇦": "قنوات المغرب",
    "MOROCO CHANNELS": "قنوات المغرب",
    "القنوات المغربية": "قنوات المغرب",
    "ROTANA CHANNELS": "قنوات روتانا",
    "روتانا": "قنوات روتانا",
    "TUNISIE CHANNELS 🇹🇳": "قنوات تونس",
    "TUNISIE CHANNELS": "قنوات تونس",
    "SYRIA CHANNELS   🇸🇾": "قنوات سوريا",
    "SYRIA CHANNELS": "قنوات سوريا",
    "القنوات السورية": "قنوات سوريا",
    "YEMEN   CHANNELS  🇾🇪": "قنوات اليمن",
    "YEMEN CHANNELS": "قنوات اليمن",
    "NEWS  CHANNELS": "قنوات الأخبار",
    "NEWS CHANNELS": "قنوات الأخبار",
    "قنوات الأخبار": "قنوات الأخبار",
    "NETFLIX CHANNELS": "نتفليكس",
    "Netflix": "نتفليكس",
    "NETFLIX 2": "نتفليكس",
    "ROYA TV CHANNELS": "قنوات رؤيا",
    "WAYYAK CHANNELS": "قنوات وياك",
    "وياك": "قنوات وياك",
    "MAJISTIC CHANNELS": "قنوات ماجيستك",
    "ماجيستك": "قنوات ماجيستك",
    "Al FADJR CHANNELS": "قنوات الفجر",
    "قنوات الفجر": "قنوات الفجر",
    "SHOWTIME CHANNELS": "شوتايم",
    "شوتايم أفلام": "شوتايم",
    "FLIMAX CHANNELS": "فليماكس",
    "قنوات المصارعة": "قنوات المصارعة",
    "قنوات دبي": "قنوات دبي",
    "مسرح مصر": "مسرح مصر",
    "ميلودى": "ميلودى",
    "أفلام النجوم": "أفلام النجوم",
    "الأسطورة أفلام": "الأسطورة VIP",
    "الأسطورة VIP": "الأسطورة VIP",
    "شاهد mbc": "شاهد MBC",
    "باقة شاهد": "شاهد VIP",
    "شاهد VIP": "شاهد VIP",
    "SHAHID SPORTS": "شاهد رياضة",
    "SHAHID SPORTS شاهد سبورت": "شاهد رياضة",
    "ثمانية الرياضية": "ثمانية الرياضية",
    "قنوات ثمانية Tamaniya CH": "ثمانية الرياضية",
    "السعودية الرياضية": "السعودية الرياضية",
    "أبو ظبي الرياضية": "أبو ظبي الرياضية",
    "الكأس الرياضية": "الكأس الرياضية",
    "ستارز بلاي سبورت": "StarzPlay Sports",
    "ستارز بلاى سبورت": "StarzPlay Sports",
    "LIVE FOOTBALL": "كورة مباشرة",
    "الدوري الايطالي   SERIA A": "الدوري الإيطالي",
    "الدوري الايطالي SERIA A": "الدوري الإيطالي",
    "TSN": "TSN",
    "BT SPORT": "BT SPORT",
    "FOX SPORTS": "FOX SPORTS",
    "RMC Sport": "RMC Sport",
    "ART": "ART",
    "Falcon Eye HD": "Falcon Eye",
    "بى ان الترفيهية": "beIN Entertainment",
    "القنوات المصرية": "قنوات مصرية",
    "القنوات السودانية": "قنوات السودان",
    "قنوات السعودية": "قنوات السعودية",
}

SPORT_PACKAGES = {
    "beIN SPORTS", "STC TV", "STC TV SPORTS", "رياضة عالمية", "رياضة عربية",
    "رياضة مصرية", "شاهد رياضة", "ثمانية الرياضية",
    "السعودية الرياضية", "أبو ظبي الرياضية", "الكأس الرياضية",
    "StarzPlay Sports", "كورة مباشرة", "الدوري الإيطالي", "TSN", "BT SPORT",
    "FOX SPORTS", "RMC Sport", "beIN Entertainment",
}

SPORT_WORDS = ("sport", "رياض", "football", "كرة", "كورة", "kora", "bein", "match", "sfr", "ssc", "kass", "kass", "stadium", "ملعب", "دوري")

PACKAGE_ORDER = [
    "beIN SPORTS", "STC TV", "STC TV SPORTS", "رياضة عربية", "رياضة عالمية",
    "رياضة مصرية", "شاهد رياضة", "الأسطورة VIP", "ثمانية الرياضية",
    "السعودية الرياضية", "أبو ظبي الرياضية", "الكأس الرياضية",
    "StarzPlay Sports", "كورة مباشرة", "الدوري الإيطالي", "TSN", "BT SPORT",
    "FOX SPORTS", "RMC Sport", "beIN Entertainment", "شاهد MBC", "شاهد VIP",
    "باقة OSN", "قنوات MBC", "نتفليكس", "شوتايم", "قنوات روتانا",
    "قنوات ألوان", "قنوات دبي", "قنوات مصرية", "قنوات السودان", "قنوات الجزائر",
    "قنوات المغرب", "قنوات تونس", "قنوات السعودية", "قنوات العراق",
    "قنوات سوريا", "قنوات اليمن", "قنوات فرنسا", "قنوات تركيا",
    "قنوات الأخبار", "قنوات الأطفال", "قنوات الفجر", "قنوات المصارعة",
    "قنوات رؤيا", "قنوات وياك", "قنوات ماجيستك", "فليماكس", "أفلام النجوم",
    "مسرح مصر", "ميلودى", "ART", "Falcon Eye",
]

ARABIC_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")

SURAH_NAMES = [
    "الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف",
    "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر",
    "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون",
    "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم",
    "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص",
    "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية",
    "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم",
    "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة",
    "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك",
    "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر",
    "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس", "التكوير",
    "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى",
    "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين",
    "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر",
    "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون",
    "النصر", "المسد", "الإخلاص", "الفلق", "الناس",
]

BAD_HOSTS = ("youtube.com", "youtu.be")
BAD_EXT = (".mpd", ".html", ".htm", ".php", ".mp4v", ".m4v")
BAD_WORDS = ("/watchtv.php", "/embed/", "/watch?", "/live?")


def clean_spaces(text):
    return re.sub(r"\s+", " ", (text or "").replace("\u200f", "").replace("\u200e", "")).strip()


def raw_group(cat):
    c = clean_spaces(cat).translate(ARABIC_DIGITS)
    c = re.sub(r"^سيرفر البث الرئيسي\s*/\s*", "", c)
    return c.strip()


def package_for(cat):
    raw = raw_group(cat)
    if raw in PACKAGE_MAP_NORM:
        return PACKAGE_MAP_NORM[raw]
    low = raw.lower()
    if "bein" in low or "بى ان" in raw or "بي ان" in raw:
        if "ترفيه" in raw:
            return "beIN Entertainment"
        return "beIN SPORTS"
    if low.startswith("stc tv"):
        return "STC TV SPORTS" if "sport" in low else "STC TV"
    if "شاهد" in raw and ("sport" in low or "رياض" in raw):
        return "شاهد رياضة"
    if "شاهد" in raw:
        return "شاهد VIP"
    if "الأسطورة" in raw:
        return "الأسطورة VIP"
    if "روتانا" in raw:
        return "قنوات روتانا"
    if "mbc" in low or "ام بى سى" in raw:
        return "قنوات MBC"
    if "قنوات" in raw or "باقة" in raw:
        return raw
    return raw


def clean_channel_name(name, group):
    n = clean_spaces(name).translate(ARABIC_DIGITS)
    n = re.sub(r"\s*[—–]\s*.*$", "", n).strip(" -–—|")
    n = re.sub(r"\s+", " ", n)
    if not n:
        n = "قناة"
    return n


def quality_from_text(text):
    s = clean_spaces(text).upper().replace("2016P", " ")
    if "4K" in s or "UHD" in s:
        return 2160
    m = re.search(r"(?<!\d)(2160|1080|900|720|576|560|480|432|360|320|288|240|144)(?!\d)", s)
    if m:
        return int(m.group(1))
    if "FHD" in s:
        return 1080
    if re.search(r"(^|[^A-Z])HD([^A-Z]|$)", s):
        return 720
    if re.search(r"(^|[^A-Z])SD([^A-Z]|$)", s):
        return 480
    if "LOW" in s or "LQ" in s:
        return 360
    return 0


def suffix_quality(name):
    s = clean_spaces(name).translate(ARABIC_DIGITS)
    if "—" not in s and "–" not in s:
        return 0, ""
    tail = re.split(r"[—–]", s)[-1].strip()
    q = quality_from_text(tail)
    if q:
        label = re.sub(r"[^\w\u0600-\u06FF+ ]+", " ", tail).strip()
        label = re.sub(r"\s+", " ", label)
        return q, label
    return 0, tail


def quality_label(q):
    if not q:
        return ""
    if q >= 2160:
        return "4K"
    if q >= 1080:
        return "FHD"
    if q >= 720:
        return "HD"
    if q >= 480:
        return "SD"
    if q >= 360:
        return "LOW"
    return "144P"


def is_sport(pkg, name):
    if pkg in SPORT_PACKAGES:
        return True
    hay = (clean_spaces(pkg) + " " + clean_spaces(name)).lower()
    return any(w in hay for w in SPORT_WORDS)


def url_supported(url):
    if not url:
        return False
    low = url.strip().lower()
    if not (low.startswith("http://") or low.startswith("https://")):
        return False
    if any(h in low for h in BAD_HOSTS):
        return False
    if any(w in low for w in BAD_WORDS):
        return False
    try:
        path = urlsplit(low).path
    except Exception:
        return False
    lowpath = path.lower()
    if lowpath.endswith(BAD_EXT):
        return False
    return True


PACKAGE_MAP_NORM = {clean_spaces(k): v for k, v in PACKAGE_MAP.items()}


def clean_headers(src):
    out = {}
    ua = clean_spaces(src.get("user_agent") or "").replace("\r", " ").replace("\n", " ")
    if ua:
        out["User-Agent"] = ua
    for k_in, k_out in (("referer", "Referer"), ("origin", "Origin"), ("cookie", "Cookie")):
        v = src.get(k_in) or ""
        if not v and isinstance(src.get("headers"), dict):
            for hk, hv in src["headers"].items():
                if str(hk).lower() == k_in and hv:
                    v = str(hv)
                    break
        v = str(v).replace("\r", " ").replace("\n", " ").strip()
        if v:
            out[k_out] = v
    return out


def sort_key_package(pkg):
    try:
        return (0, PACKAGE_ORDER.index(pkg), pkg)
    except ValueError:
        return (1, 0, pkg)


def build(src_path):
    with open(src_path, "r", encoding="utf-8") as f:
        rows = json.load(f)

    # ------------------------------------------------------------- quran
    quran_channels = []
    quran_rows = []
    for r in rows:
        if clean_spaces(r.get("category", "")).lower() != "quran audio":
            continue
        url = (r.get("url") or "").strip()
        m = re.search(r"/quran/([^/]+)/(\d{3})\.mp3", url)
        if not m:
            continue
        reciter = clean_spaces(m.group(1).replace("_", " "))
        reciter = re.sub(r"\s+", " ", reciter).strip()
        surah = int(m.group(2))
        if not (1 <= surah <= 114):
            continue
        quran_rows.append((reciter, surah, clean_spaces(r.get("name") or ""), url, r))

    grouped_quran = collections.OrderedDict()
    for reciter, surah, sname, url, r in quran_rows:
        grouped_quran.setdefault(reciter, {})[surah] = (url, r)

    reciter_names = {
        "abdulmun3im_abdulmubdi2": "عبد المنعم عبد المبدئ",
    }
    for reciter, surahs in sorted(grouped_quran.items(), key=lambda kv: kv[0].lower()):
        opts = []
        for surah in sorted(surahs.keys()):
            url, r = surahs[surah]
            if not url_supported(url):
                continue
            label = "سورة %03d — %s" % (surah, SURAH_NAMES[surah - 1])
            opts.append({
                "kind": "direct",
                "label": label,
                "q": 0,
                "source": "ED",
                "urls": [url],
                "headers": clean_headers(r),
            })
        if not opts:
            continue
        ar_name = reciter_names.get(reciter.lower(), "")
        name = ar_name or reciter
        quran_channels.append({
            "cat": -1,
            "name": name,
            "group": QURAN_GROUP,
            "source": "ED",
            "audio": True,
            "sport": False,
            "options": opts,
            "_reciter": reciter,
        })

    # --------------------------------------------------------- live TV
    channels = collections.OrderedDict()
    cat_counts = collections.Counter()
    for r in rows:
        raw_cat = clean_spaces(r.get("category") or "")
        if raw_cat.lower() == "quran audio":
            continue
        url = (r.get("url") or "").strip().replace("|", "%7C")
        if not url_supported(url):
            continue
        pkg = package_for(raw_cat)
        name = clean_channel_name(r.get("name"), pkg)
        key = (pkg, name)
        ch = channels.get(key)
        if ch is None:
            ch = {
                "cat": -1,
                "name": name,
                "group": pkg,
                "source": r.get("source") or "",
                "sport": is_sport(pkg, name),
                "options": [],
                "headers_seen": set(),
            }
            channels[key] = ch

        # quality: prefer the category marker, then the part after the dash
        rq = quality_from_text(raw_cat)
        sq, slabel = suffix_quality(r.get("name") or "")
        q = rq or sq

        raw_pkg = raw_group(raw_cat)
        # Human label for this option
        if rq and raw_pkg and raw_pkg != pkg and quality_from_text(raw_pkg):
            label = raw_pkg
        elif rq and raw_pkg and raw_pkg != pkg:
            label = raw_pkg
        elif sq and slabel:
            label = slabel
        elif raw_pkg and raw_pkg != pkg and quality_from_text(raw_pkg):
            label = raw_pkg
        else:
            label = "مصدر إضافي" if ch["options"] else "المصدر الرئيسي"
        label = clean_spaces(label)
        if not label:
            label = "مصدر"
        if q and quality_label(q).lower() not in label.lower():
            label = label + " · " + quality_label(q)

        headers = clean_headers(r)
        # Avoid duplicate URLs inside one channel.
        if url in ch.get("_urls", set()):
            continue
        ch.setdefault("_urls", set()).add(url)

        # Make labels unique inside the channel.
        base_label = label
        n = 2
        existing = set(o["label"] for o in ch["options"])
        while label in existing:
            label = base_label + " #" + str(n)
            n += 1

        opt = {
            "kind": "direct",
            "label": label,
            "q": q,
            "source": r.get("source") or "",
            "urls": [url],
            "headers": headers,
        }
        ch["options"].append(opt)
        if r.get("source") == "OS":
            ch["source"] = "OS" if not ch["options"][:-1] else ch["source"]

    # -------------------------------------------------------- finalize TV
    packages = collections.OrderedDict()
    for (pkg, name), ch in channels.items():
        # lowest quality first so the player starts light on weak devices
        ch["options"].sort(key=lambda o: (o["q"] if o["q"] else 99999, 0 if o["source"] == "OS" else 1))
        ch.pop("_urls", None)
        ch.pop("headers_seen", None)
        if not ch["options"]:
            continue
        ch["sources"] = len(set(o["source"] for o in ch["options"]))
        ch["qs"] = sorted(set(o["q"] for o in ch["options"] if o["q"]))
        packages.setdefault(pkg, []).append(ch)
        cat_counts[pkg] += 1

    # category order: sports & core packages first, then the rest, Quran last
    ordered_pkgs = sorted(packages.keys(), key=sort_key_package)

    # Build channels list + category index.
    categories = []
    final_channels = []
    # special sports shortcut is handled by JS (cat -2)
    for pkg in ordered_pkgs:
        cat_idx = len(categories)
        items = packages[pkg]
        # sort: channels with more options first, then name
        items.sort(key=lambda c: (-len(c["options"]), c["name"]))
        for ch in items:
            ch["cat"] = cat_idx
            ch["id"] = "ch%04d" % len(final_channels)
            final_channels.append(ch)
        categories.append({
            "id": "cat%d" % cat_idx,
            "name": pkg,
            "count": len(items),
            "sport": any(c.get("sport") for c in items),
        })

    if quran_channels:
        cat_idx = len(categories)
        for ch in quran_channels:
            ch["cat"] = cat_idx
            ch["id"] = "ch%04d" % len(final_channels)
            final_channels.append(ch)
        categories.append({
            "id": "cat%d" % cat_idx,
            "name": QURAN_GROUP,
            "count": len(quran_channels),
            "sport": False,
        })

    sport_count = sum(1 for c in final_channels if c.get("sport"))
    by_source = collections.Counter()
    for c in final_channels:
        for o in c["options"]:
            by_source[o.get("source") or "?"] += 1

    catalog = {
        "schema": 2,
        "name": "الأميري ماتش",
        "version": "1.0.0",
        "versionCode": 1,
        "generatedAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": "matchnow",
        "stats": {
            "categories": len(categories),
            "channels": len(final_channels),
            "live": len(final_channels) - len(quran_channels),
            "quran": len(quran_channels),
            "sport": sport_count,
            "options": sum(len(c["options"]) for c in final_channels),
            "bySource": dict(by_source),
        },
        "config": {
            "defaultUA": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/151.0.0.0 Safari/537.36",
            "updatesUrl": "https://raw.githubusercontent.com/m7372/tmat/main/updates.json",
            "repoUrl": "https://github.com/m7372/tmat",
            "apkUrl": "https://github.com/m7372/tmat/releases/latest/download/AmiriMatch.apk",
        },
        "categories": categories,
        "channels": final_channels,
    }
    return catalog


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=DEFAULT_SRC)
    ap.add_argument("--out", default=DEFAULT_OUT)
    args = ap.parse_args()
    catalog = build(args.src)
    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(catalog, f, ensure_ascii=False, separators=(",", ":"))
    st = catalog["stats"]
    print("wrote %s (%.1f KB)" % (args.out, os.path.getsize(args.out) / 1024.0))
    print("categories=%(categories)d channels=%(channels)d live=%(live)d quran=%(quran)d sport=%(sport)d options=%(options)d" % st)
    print("bySource:", st["bySource"])
    print("top packages:", ", ".join("%s(%d)" % (c["name"], c["count"]) for c in catalog["categories"][:14]))
    print("last package:", catalog["categories"][-1]["name"], catalog["categories"][-1]["count"])


if __name__ == "__main__":
    main()
