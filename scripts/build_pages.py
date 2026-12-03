"""Assemble the static Pages site with same-origin copies of organizer calendars."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import re
import shutil
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ("index.html", "orientation-events.js", "pathways-academy-logo.png")
MAX_CALENDAR_BYTES = 10 * 1024 * 1024
FEEDS = {
    "solano.ics": "https://solanoemployment.org/events.ics",
    "antelope-valley.ics": "https://avworklocal.com/events/list/?ical=1",
    "vernon-central.ics": "https://coalitionrcd.org/events/?ical=1",
    "archdiocesan-youth.ics": "https://www.ayela.org/icalendar1.ics",
    "golden-sierra.ics": "https://goldensierra.com/calendar?ical=1",
    "sacramento-works.ics": (
        "https://www.seta.net/events/category/sacramento-works/"
        "?post_type=tribe_events&ical=1&eventDisplay=list"
    ),
    "fresno.ics": "https://www.workforce-connection.com/events/?ical=1",
    "san-bernardino.json": (
        "https://workforce.sbcounty.gov/wp-json/tribe/events/v1/events?per_page=50"
    ),
    "madera.json": (
        "https://www.maderaworkforce.org/wp-json/tribe/events/v1/events?per_page=50"
    ),
}


def validate_calendar(text, suffix):
    if suffix == ".json":
        payload = json.loads(text)
        if isinstance(payload, dict) and isinstance(payload.get("events"), list):
            return
    elif re.fullmatch(r"BEGIN:VCALENDAR\b.*END:VCALENDAR", text.strip(), re.I | re.S):
        return
    raise ValueError("organizer response was not a calendar")


def download_feed(destination, url):
    request = Request(url, headers={"User-Agent": "California Workforce Connections"})
    try:
        with urlopen(request, timeout=15) as response:
            data = response.read(MAX_CALENDAR_BYTES + 1)
        if len(data) > MAX_CALENDAR_BYTES:
            raise ValueError("organizer calendar exceeded the download limit")
        validate_calendar(data.decode("utf-8-sig"), destination.suffix)
    except (OSError, ValueError) as error:
        print(f"::warning::{destination.name}: {error}", flush=True)
        return
    destination.write_bytes(data)
    print(f"Downloaded {destination.name}", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="A new or empty build directory")
    output = parser.parse_args().output
    output.mkdir(parents=True, exist_ok=True)
    if any(output.iterdir()):
        parser.error("the output directory must be empty")

    for asset in ASSETS:
        shutil.copyfile(ROOT / asset, output / asset)

    feed_directory = output / "feeds"
    feed_directory.mkdir()
    with ThreadPoolExecutor(max_workers=len(FEEDS)) as pool:
        list(pool.map(lambda name: download_feed(feed_directory / name, FEEDS[name]), FEEDS))


if __name__ == "__main__":
    main()
