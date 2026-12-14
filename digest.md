# Daily Tech Digest (Week 12 – Task 3)

A second Hermes Agent cron job that curates technical links from sources I picked. It follows the
"AI News Digest" pattern in Hermes' [Automation Blueprints](https://hermes-agent.nousresearch.com/docs/guides/automation-blueprints)
and is tuned for daily delivery and my own interests.

## Job settings
| Setting | Value |
|---|---|
| Job name | `Daily tech digest` |
| Job ID | `cc3fd5cbee32` |
| Schedule | `0 20 * * *` (every day at 20:00) |
| Timezone | `Europe/Istanbul` |
| Delivery | `telegram` (home channel = my DM with the bot from Task 1) |
| Model | `nvidia/nemotron-3-ultra-550b-a55b:free` via OpenRouter, with the 5-model free fallback chain from `agent/hermes-data/config.yaml` |
| Tools | `web_extract` / `web_search` via Firecrawl |

## Interests and sources
- **Interests (categories):** 🔌 Embedded & IoT · 🤖 Robotics · 🧠 AI agents & LLM tooling
- **Sources (5):**
  - [Hacker News](https://news.ycombinator.com/)
  - [GitHub Trending](https://github.com/trending?since=daily)
  - arXiv [cs.RO](https://arxiv.org/list/cs.RO/new) + [cs.AI](https://arxiv.org/list/cs.AI/new)
  - [Hackaday RSS](https://hackaday.com/blog/feed/)
  - [Interrupt by Memfault RSS](https://interrupt.memfault.com/feed.xml)

## Commands
```bash
# inside the container: docker exec -it -u hermes hermes bash
hermes cron create "0 20 * * *" "$(cat digest_prompt.txt)" \
  --name "Daily tech digest" --timezone Europe/Istanbul --deliver telegram

hermes cron edit cc3fd5cbee32 --prompt "$(cat digest_prompt.txt)"   # after the first run
hermes cron run cc3fd5cbee32                                         # trigger manually
hermes cron runs cc3fd5cbee32                                        # run history
```

## Final prompt
```text
You are curating my daily tech digest, delivered as a Telegram message every evening (timezone Europe/Istanbul). I am an electrical & electronics engineering student who builds embedded, robotics and AI-agent projects.

MY INTERESTS (= the categories):
- 🔌 Embedded & IoT: microcontrollers (STM32, ESP32, RP2040, nRF), RTOS (Zephyr, FreeRTOS), firmware, low-power design, PCB/hardware hacks
- 🤖 Robotics: ROS 2, control, SLAM/perception, drones, robot arms, autonomous systems
- 🧠 AI agents & LLM tooling: agent frameworks, MCP, coding agents, open-weight models usable by developers

SOURCES (fetch each with web_extract; use web_search only to confirm or find the primary link):
1. Hacker News front page — https://news.ycombinator.com/
2. GitHub Trending (today) — https://github.com/trending?since=daily
3. arXiv new submissions — https://arxiv.org/list/cs.RO/new and https://arxiv.org/list/cs.AI/new
4. Hackaday — https://hackaday.com/blog/feed/
5. Interrupt by Memfault (embedded blog) — https://interrupt.memfault.com/feed.xml

SELECTION:
- Only items from the last 24 hours (for arXiv: today's listing; for blogs: newest posts; if a blog has nothing new, skip it).
- Pick 5–8 items in total that clearly match my interests; at least one per category if a good one exists.
- SOURCE DIVERSITY: take at most 2 items from any single source, and include at least 3 different sources. Check GitHub Trending and Interrupt explicitly before filling slots from Hackaday or arXiv.
- RELEVANCE TEST: only include an item if it directly helps someone building embedded, robotics or AI-agent projects. If the "Why it matters" sentence needs a stretch to connect it (e.g. generic file-sharing, crypto, distribution or legal tooling), drop the item.
- SKIP: duplicates (same story from two sources: keep the primary source), press releases and marketing posts, generic AI hype or opinion pieces ("AI will replace X"), thin listicles ("Top 10 ..."), funding/acquisition-only news, and anything unrelated to my three categories.

FORMAT (plain Telegram text, no tables, under 450 words):
🛰️ Daily Tech Digest — <weekday, DD Month YYYY>

<category emoji + name>
• <title>
  <one-sentence summary>
  💡 Why it matters: <one sentence, specific to an EE student building embedded/robotics/agent projects>
  🔗 <full https URL> · <source name>

(group items under their category; omit a category that has no good item)

TONE: concise, technical, no hype. Every link MUST be a real URL taken from the fetched pages; never invent one. Output only the digest, no reasoning. If nothing qualifies at all, reply exactly: [SILENT]
```

## What I changed after the first run
After the first run, I added the **SOURCE DIVERSITY** and **RELEVANCE TEST** rules.
All three Embedded items had come from Hackaday, and GitHub Trending and Interrupt were missing.
An off-topic BitTorrent model-distribution tool had also slipped in with a forced "why it matters" line.

| Run | Result |
|---|---|
| 1st (`e98f6263…`) | 8 items: Hackaday ×3, arXiv ×4, HN ×1. Included the off-topic "pirateface" BitTorrent infohash tool. |
| 2nd (`3cb83a16…`) | 6 items from 4 sources (Hackaday ×2, arXiv ×2, GitHub Trending ×1, HN ×1). No source had more than 2 items, the BitTorrent tool was dropped, and the VLA paper moved to Robotics. Interrupt had no new post, so it was skipped. |
