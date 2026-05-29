# What Should We Do? NYC

A starter website inspired by TheSkint-style daily recommendations for New York City.

## What it does

- Shows a fresh set of NYC activity picks every day
- Lets users search and filter by borough and price
- Uses a clean, mobile-friendly layout with event cards

## Run locally

```bash
python3 -m http.server 3000
```

Then open <http://localhost:3000/public>.

## Upgrade path to real-time discovery

To make this fully automatic (true “find new things every day”), next add:

1. A backend ingestion job (RSS/API scraping)
2. Event dedupe + scoring rules
3. Daily database snapshots and newsletter/email export
4. Admin curation tools for top picks
