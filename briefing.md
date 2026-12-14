# Daily Briefing Bot (Week 12 – Task 2)

A Hermes Agent cron job that sends me a morning briefing on Telegram every weekday. It follows the
[Daily Briefing Bot tutorial](https://hermes-agent.nousresearch.com/docs/guides/daily-briefing-bot).
Sections that need e-mail, calendar or other personal accounts are skipped.

## Job settings
| Setting | Value |
|---|---|
| Job name | `Morning AI briefing` |
| Job ID | `dee1af744f5a` |
| Schedule | `0 8 * * 1-5` (weekdays at 08:00) |
| Timezone | `Europe/Istanbul` (per-job `--timezone`, and `timezone:` in `agent/hermes-data/config.yaml`) |
| Delivery | `telegram`, to the home channel set by `TELEGRAM_HOME_CHANNEL` (my DM with the bot from Task 1) |
| Model | `nvidia/nemotron-3-ultra-550b-a55b:free` via OpenRouter, with the fallback chain from `config.yaml` |
| Web search | Firecrawl (`web.backend: firecrawl`, `FIRECRAWL_API_KEY` in the git-ignored `.env`) |
| Shell approvals in cron | `approvals.cron_mode: deny`. The job only needs web search. |

## Commands
```bash
# create the job (run inside the container: docker exec -it -u hermes hermes bash)
hermes cron create "0 8 * * 1-5" "$(cat briefing_prompt.txt)" \
  --name "Morning AI briefing" --timezone Europe/Istanbul --deliver telegram

hermes cron list                 # check the schedule and next run
hermes cron run dee1af744f5a     # trigger once now (runs on the next gateway tick)
hermes cron runs dee1af744f5a    # run history
```

## Briefing prompt
A cron job starts in a fresh session with no memory of earlier chats, so the prompt is self-contained.
It sets the topic, the number of stories, the time window, the format and the tone:

```text
You are writing my weekday morning briefing, delivered as a Telegram message. Today is the day this job runs (timezone Europe/Istanbul).

TOPIC: "AI agents and open-source LLMs" (agent frameworks and platforms, open-weight model releases, notable open-source tooling and benchmarks).

TASK:
1. Use web search to find news published in the LAST 24 HOURS. If fewer than 3 qualify, widen the window to the last 72 hours and say so in the header.
2. Pick the TOP 3 most important, distinct stories. Prefer primary sources (official blog, GitHub release, paper) or reputable tech press.
3. Skip: press releases and paid wire services (Business Wire, PR Newswire, GlobeNewswire), funding-only announcements, listicles, generic "AI will change everything" opinion pieces, and duplicates of the same story.

FORMAT (plain Telegram text, no tables, under 200 words total):
☀️ Morning AI Briefing — <weekday, DD Month YYYY>

1. <bold title>
<2-sentence summary: what happened and why it matters to a developer>
🔗 <source name> — <full https URL>

(repeat for 2 and 3)

TONE: concise, factual, no hype, no emojis except the ones in the format above. Every story MUST include a real, working https link taken from the search results; never invent a URL. Do not include your reasoning, only the final briefing.
```

## How the prompt evolved (manual chat tests)
1. **First try:** "Search the latest news on 'AI agents and open-source LLMs' and summarize the top 3 stories with links."
   The output had **no links**, and one story was a **Business Wire press release**. The model also included its reasoning in the answer.
2. **Final:** links are now mandatory and must come from search results. Wire services and press releases are skipped.
   I added a fixed Telegram format and a 200-word limit. If the 24-hour window is too thin, the job falls back to 72 hours.
