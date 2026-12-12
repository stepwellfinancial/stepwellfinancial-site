#!/usr/bin/env bash
# Turns on Google Analytics 4 for this site. Usage: bash scripts/enable-ga4.sh G-XXXXXXXXXX
# 1) fills the ID into site/analytics.js  2) lets the page security rules (CSP) load and send to Google Analytics.
# Before running: Ernie's yes, a GA4 property, and updated privacy page wording ("No cookies, no tracking" is no longer true).
set -eu
id="${1:-}"
case "$id" in G-[A-Z0-9]*) ;; *) echo "Give a GA4 Measurement ID like G-ABC123XYZ"; exit 1 ;; esac
dir="$(cd "$(dirname "$0")/.." && pwd)/site"
sed -i.bak "s/var GA4_ID = '';/var GA4_ID = '$id';/" "$dir/analytics.js" && rm -f "$dir/analytics.js.bak"
find "$dir" -name '*.html' -print0 | while IFS= read -r -d '' f; do
  sed -i.bak \
    -e "s#script-src 'self'#script-src 'self' https://www.googletagmanager.com#" \
    -e "s#connect-src 'none'#connect-src https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com#" \
    -e "s#img-src 'self' data:#img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com#" "$f"
  rm -f "$f.bak"
done
echo "GA4 is on with $id. Review the diff, update the privacy page, then commit."
