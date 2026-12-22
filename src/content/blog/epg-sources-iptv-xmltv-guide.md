---
title: "EPG Sources IPTV: XMLTV Setup & Missing Guide Fixes"
description: "Learn how EPG sources for IPTV and XMLTV URLs populate missing TV guides in Canada. Fix channel mapping, tvg-id mismatches, and time-zone offsets fast."
h1: "IPTV EPG Sources and XMLTV Setup: How to Fix Missing TV Guides"
takeaway: "This guide explains how EPG sources for IPTV work through XMLTV feeds, compares provider-mapped URLs against custom media-server guides, and walks Canadian viewers through fixing blank TV guides, tvg-id mismatches, and regional time-zone shifts."
audience: "Written for Canadian IPTV viewers on Fire TV, Android TV, Apple TV, Kodi, Plex, and Jellyfin who need accurate schedules across national and regional channels."
keyword: "epg sources iptv"
category: "learn-iptv"
origin: "new"
lang: "en-CA"
datePublished: "2026-12-17"
dateModified: "2026-12-22"
faqs:
  - q: "What is the best EPG source for IPTV in Canada?"
    a: "Your IPTV provider's built-in Xtream Codes feed or dedicated .xml.gz XMLTV URL is almost always the most accurate source because its tvg-id tags are already matched to Canadian national and regional stations. Third-party XMLTV files or media-server guides in Plex and Jellyfin work well as backups when you maintain a custom M3U playlist."
  - q: "Why does my IPTV guide say No Information even though channels play?"
    a: "Live video streams come from your M3U playlist or server endpoint, whereas schedule listings load from a separate XMLTV source. When your guide shows No Information, either the XMLTV link failed to download, the player's EPG cache needs a manual refresh, or the channel's tvg-id in your playlist does not match the channel id in the XMLTV file."
  - q: "Should I use an .xml or .xml.gz URL for my IPTV EPG?"
    a: "Always choose the .xml.gz (GZIP-compressed) URL when your IPTV player supports it. Uncompressed multi-country XMLTV files can exceed 50 MB to 100 MB, causing timeouts or memory crashes on Fire TV Sticks and Smart TVs, whereas .xml.gz downloads roughly 80 to 90 per cent smaller and parses much faster."
  - q: "How do I fix an IPTV EPG that is ahead or behind by one to three hours in Canada?"
    a: "First verify that your streaming device's clock and provincial time zone are set accurately, then clear and reload the EPG cache. If the schedule is still shifted because you are watching an Eastern feed in Western Canada (or vice versa), apply a per-playlist EPG time offset in your player instead of altering your device clock."
---

## What Are EPG Sources for IPTV, and How Does XMLTV Work?

**EPG (Electronic Programme Guide) sources for IPTV** are external schedule feeds—almost universally delivered in the **XMLTV format** (`.xml` or `.xml.gz`)—that supply channel names, programme titles, broadcast times, descriptions, and station icons to your streaming app. Your IPTV player loads live video streams from an M3U playlist or Xtream Codes login, then downloads the XMLTV file separately and links each channel's schedule using matching identifiers.

Without a valid EPG source, channels still play normally, but your grid displays **"No information"** across every row. Understanding how the two halves communicate makes troubleshooting fast, whether you use TiviMate, Kodi, Plex, Jellyfin, or a Smart TV player.

As defined in the official [XMLTV DTD specification on GitHub](https://github.com/XMLTV/xmltv/blob/master/xmltv.dtd), every compliant XMLTV document is built around two core record types inside a `<tv>` root element:

- **`<channel>` definitions:** Each station carries a unique `id` attribute (such as `TSN1.ca` or `CBC.Toronto.ca`), one or more `<display-name>` tags, and an optional `<icon>` logo URL.
- **`<programme>` entries:** Each scheduled broadcast specifies a `start` timestamp, a `stop` timestamp, and a `channel` attribute that points back to the matching `<channel id="...">`.

```text
#EXTM3U
#EXTINF:-1 tvg-id="TSN1.ca" tvg-name="TSN 1" group-title="Canada Sports",TSN 1 HD
https://example.com/live/stream123.m3u8

<!-- Matching XMLTV Snippet -->
<channel id="TSN1.ca">
  <display-name lang="en">TSN 1</display-name>
</channel>
<programme start="20261217190000 -0500" stop="20261217213000 -0500" channel="TSN1.ca">
  <title lang="en">NHL Hockey</title>
  <desc lang="en">Live coverage from Toronto.</desc>
</programme>
```

Notice how `tvg-id="TSN1.ca"` in the M3U line mirrors `id="TSN1.ca"` and `channel="TSN1.ca"` in the XMLTV file. Whenever a player reads a compressed `.xml.gz` feed, it unpacks that structure in memory, matches those IDs, and converts timestamps like `-0500` (Eastern Standard Time) into your television's local time zone. If you are brand new to playlist formats and app setup, check our broader [Learn IPTV guides](/category/learn-iptv/) or follow our step-by-step [installation guide](/installation-guide/) first.

## Which EPG Sources Work Best for Canadian IPTV Channels?

The most reliable **EPG sources for IPTV** in Canada are **provider-managed Xtream Codes feeds** and **curated `.xml.gz` XMLTV URLs**, because their channel IDs are pre-mapped to Canadian regional feeds such as CBC, CTV, Global, Citytv, Sportsnet Pacific/West/Ontario/East, TSN1–TSN5, RDS, and TVA. Independent XMLTV files and home-server aggregators work well as secondary sources, though they usually require manual channel mapping.

Choosing the right EPG source depends on whether you rely on a plug-and-play IPTV app or run your own media server at home. Compare the five common options below before spending hours editing playlists by hand.

| EPG Source Type | Best For | Channel Mapping Effort | Typical Reliability | Watch-Out for Canadian Viewers |
| :--- | :--- | :--- | :--- | :--- |
| **Provider Xtream Codes API** | TiviMate, IPTV Smarters, Televizo, Smart TV apps | Zero (auto-loaded with login) | High | Some apps cache stale guides for 24–72 hours until manually refreshed |
| **Provider Direct XMLTV URL (`.xml.gz`)** | Custom M3U playlists, Kodi, multi-source setups | Low (pre-mapped `tvg-id` tags) | High | Uncompressed `.xml` links can time out on low-RAM streaming sticks |
| **Jellyfin / Plex XMLTV Setup** | Whole-home DVR and local library integration | Medium (dashboard channel mapping) | High | Requires a dedicated server or NAS running continuously |
| **Community / Open XMLTV Feeds** | Hobbyists building free OTA or niche playlists | High (manual `tvg-id` matching) | Moderate | URLs move, throttle requests, or lack regional East/West splits |
| **Local Custom-Edited XML File** | Small curated lineups (under 150 channels) | High (manual or script updates) | High if automated | Goes blank within 7–14 days unless a scheduled script refreshes it |

If you host Live TV on a home server, both [Jellyfin's Live TV setup guide](https://jellyfin.org/docs/general/server/live-tv/setup-guide/) and [Plex's XMLTV guide documentation](https://support.plex.tv/articles/using-an-xmltv-guide/) natively accept either a remote XMLTV URL or a local `.xml` path, then let you map any unmatched tuner channels inside the admin dashboard. For most Canadian living-room setups on Fire TV, Apple TV, or Android TV, however, a provider's built-in Xtream Codes or `.xml.gz` source saves considerable maintenance.

## How Do You Add an XMLTV EPG Source to Popular IPTV Players?

To add an XMLTV source, open your player's **EPG** or **Playlist** settings, paste your exact `.xml` or `.xml.gz` link (or authenticate via **Xtream Codes**, which imports the EPG URL automatically), and run a manual **Update EPG** scan. Leave the app open on Wi-Fi or Ethernet for 30 to 90 seconds so the full schedule can download and index.

Follow the steps for your specific player family:

- **Xtream Codes apps (TiviMate, IPTV Smarters, Televizo):** Enter your server URL, username, and password under **Add Playlist → Xtream Codes**. Your primary EPG loads automatically. To attach a backup XMLTV link in TiviMate, open **Settings → EPG → EPG sources → Add source**, paste the `.xml.gz` URL, then link it under **Settings → Playlists → [Your Playlist] → EPG sources**.
- **Kodi (PVR IPTV Simple Client):** Open **Settings → Add-ons → My add-ons → PVR clients → PVR IPTV Simple Client → Configure**, documented in the official [Kodi PVR IPTV Simple Client repository](https://github.com/kodi-pvr/pvr.iptvsimple). Enter your M3U playlist under **General**, switch to the **EPG Settings** tab, select **Remote path (Internet address)**, paste your `.xml` or `.xml.gz` URL, and restart Kodi or clear PVR guide data to force an immediate import.
- **Jellyfin & Plex Media Servers:** Add your M3U tuner first, then open **Live TV → TV Guide Data Providers** (Jellyfin) or **Live TV & DVR** (Plex), select **XMLTV**, paste your file path or URL, and review the **Channel Mapping** screen so regional Canadian stations bind to the right listings.
- **Smart TV players (Samsung Tizen / LG webOS):** Because television processors carry far less RAM than dedicated streaming boxes, prefer `.xml.gz` URLs over raw `.xml` feeds and check the app's **Reload EPG** button after your initial setup.

Before committing to a long-term subscription or reorganising hundreds of favourites, you can verify how cleanly a pre-mapped guide loads on your own hardware with a [free trial](/free-trial/).

## Why Does Your IPTV TV Guide Say "No Information" or Show the Wrong Time?

A blank **"No information"** grid almost always happens because the `tvg-id` in your M3U playlist does not match the `<channel id="...">` in your XMLTV file, an oversized uncompressed XML file timed out on download, or your app is holding a stale cache. When listings appear at the wrong hour, the culprit is either a missing UTC offset in the XMLTV data or a mismatch between your streaming box's clock and the regional broadcast feed you are watching.

Use this diagnostic checklist to isolate and fix the exact bottleneck in under five minutes:

1. **Check for `tvg-id` and name mismatches:** Players search for an exact match between `tvg-id` and the XMLTV `<channel id>` first, then fall back to `tvg-name` or the plain channel label. Even a small difference—such as `TSN1.ca` versus `TSN 1 HD`—leaves that single row empty while neighbouring channels populate normally. In apps like TiviMate, long-press the blank channel and select **Assign EPG** to bind it manually.
2. **Switch from `.xml` to `.xml.gz`:** Global IPTV playlists often bundle 15,000+ channels across North America, Europe, and international sports. An uncompressed `.xml` guide for that many channels can balloon past 80 MB, exhausting memory on older Fire TV Sticks or Smart TVs before parsing finishes. Using the `.xml.gz` address cuts the transfer size dramatically and stops mid-download timeouts.
3. **Clear the EPG cache and set a 24-hour refresh:** If your guide went blank after working for weeks, your local cache may be stuck on an expired 7-day window or a failed refresh during a brief internet drop. Clear the EPG cache inside player settings, verify your link has no stray spaces, and set **Update interval** to **24 hours** (and enable **Update on playlist change**).
4. **Fix Canadian time-zone and Daylight Saving shifts properly:** Canada spans six primary time zones—from Pacific (`UTC-08:00` standard / `UTC-07:00` DST) through Mountain, Central, Eastern (`UTC-05:00` / `UTC-04:00`), Atlantic, and Newfoundland (`UTC-03:30` / `UTC-02:30`), as outlined in [Time in Canada](https://en.wikipedia.org/wiki/Time_in_Canada). Always confirm your Fire TV, Apple TV, or Android TV clock matches your province first. If a specific feed is still off by 1 to 3 hours—for instance, watching a Toronto Eastern feed from Calgary or Vancouver—apply a **per-playlist EPG time offset** in your player rather than changing your system clock, and remember to re-check regional offsets after March and November Daylight Saving transitions (excluding regions like Saskatchewan that stay on permanent standard time).
5. **Confirm your playlist itself is not filtering out EPG tags:** If you strip channel metadata through a third-party M3U editor without preserving `tvg-id` attributes, every edited channel will lose its guide match on the next refresh.

## How Should You Maintain and Organise EPG Data Across Multiple Canadian Devices?

Keep multi-room EPG guides fast and accurate by hiding unused international channel groups, scheduling automatic EPG updates once every 24 hours instead of on every app launch, and standardising all household TVs on the same `.xml.gz` or Xtream Codes source. Trimming unused bouquets reduces memory load and ensures every screen in the house displays identical schedules for live hockey, news, and prime-time series.

Follow these practical habits for trouble-free multi-device viewing across Canada:

- **Hide categories you never watch:** In TiviMate or Kodi, disabling dozens of foreign groups stops your device from rendering thousands of unnecessary programme blocks every time you open the TV guide.
- **Avoid rapid repeated refreshes:** Hammering an EPG server every hour can trigger rate limits (`HTTP 429` errors) that leave your guide empty until the block clears. One daily refresh plus an update on app start (or once every 24 hours) is plenty.
- **Label East and West feeds clearly:** When keeping both CTV Toronto and CTV Vancouver in your favourites, check their `tvg-id` mapping once so your PVR recordings or reminders fire at the intended local broadcast hour.
- **Use a provider with maintained Canadian EPG mapping:** Spending weekends repairing broken community grabbers quickly loses its appeal. Wow IPTV maintains pre-mapped EPG feeds across its **Standard** (`US$13.99/mo` 1-device, `+17K` channels, `+100K` VOD in FHD & HD) and **Premium** (`US$16.99/mo` 1-device, `+33K` channels, `+120K` VOD in 4K, FHD & HD) plans for 1 to 5 devices—compare tiers on our [pricing page](/#pricing), check our [setup walkthroughs](/installation-guide/), or reach out on our [contact page](/contact/) and message us on WhatsApp at **+1 (209) 755-9199** if you need help verifying your XMLTV link.

## Frequently Asked Questions

### What is the best EPG source for IPTV in Canada?

Your IPTV provider's built-in Xtream Codes feed or dedicated `.xml.gz` XMLTV URL is almost always the most accurate source because its `tvg-id` tags are already matched to Canadian national and regional stations. Third-party XMLTV files or media-server guides in Plex and Jellyfin work well as backups when you maintain a custom M3U playlist.

### Why does my IPTV guide say No Information even though channels play?

Live video streams come from your M3U playlist or server endpoint, whereas schedule listings load from a separate XMLTV source. When your guide shows No Information, either the XMLTV link failed to download, the player's EPG cache needs a manual refresh, or the channel's `tvg-id` in your playlist does not match the `channel id` in the XMLTV file.

### Should I use an .xml or .xml.gz URL for my IPTV EPG?

Always choose the `.xml.gz` (GZIP-compressed) URL when your IPTV player supports it. Uncompressed multi-country XMLTV files can exceed 50 MB to 100 MB, causing timeouts or memory crashes on Fire TV Sticks and Smart TVs, whereas `.xml.gz` downloads roughly 80 to 90 per cent smaller and parses much faster.

### How do I fix an IPTV EPG that is ahead or behind by one to three hours in Canada?

First verify that your streaming device's clock and provincial time zone are set accurately, then clear and reload the EPG cache. If the schedule is still shifted because you are watching an Eastern feed in Western Canada (or vice versa), apply a per-playlist EPG time offset in your player instead of altering your device clock.
