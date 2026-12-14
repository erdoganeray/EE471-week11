# Hermes Agent – Week 12

A personal AI agent ([Hermes Agent](https://hermes-agent.nousresearch.com/docs)) that runs in a Docker
sandbox, uses an OpenRouter model and talks to me over Telegram.

## Safety setup
- **Sandbox:** the agent runs only inside the `hermes` container. The only host path it sees is `agent/hermes-data`
  (`/opt/data`). It works on its own git clone in `/opt/data/workspace/EE471-week11`, following [AGENTS.md](../AGENTS.md).
- **GitHub:** a fine-grained token (`EE471_GITHUB_PAT`) is scoped to this repository only, with Contents and Pull requests set to read/write.
  `main` is protected by a ruleset: a PR is required, the `lint` check must pass, and force-push and deletion are blocked.
  The only bypass is the release deploy key, so the agent can open PRs but cannot push to or merge into `main`.
- **Secrets:** keys live only in `agent/hermes-data/.env`, which is git-ignored. `.env.example` lists the names.
- **Allow-list:** `TELEGRAM_ALLOWED_USERS` holds my numeric Telegram ID. Messages from anyone else
  are ignored (`unauthorized_dm_behavior: ignore`).
- **Approvals:** `approvals.mode: manual`, so dangerous shell commands wait for my approval.
  Force-pushes and pushes to `main` are always denied.
- **Skills:** no third-party or marketplace skills are installed.
- **Port:** 8642 is bound to `127.0.0.1` only.

## Setup
```bash
cd agent
cp .env.example hermes-data/.env    # then fill in the 3 values
docker compose pull
```
1. `OPENROUTER_API_KEY`: get one at https://openrouter.ai/keys. The model is `nvidia/nemotron-3-ultra-550b-a55b:free`,
   with `z-ai/glm-5.3:free` and `google/gemma-4-31b-it:free` as fallbacks for when free models are rate-limited (HTTP 429).
2. `TELEGRAM_BOT_TOKEN`: in Telegram, send `/newbot` to @BotFather.
3. `TELEGRAM_ALLOWED_USERS`: your numeric user ID from @userinfobot.

## Run
```bash
# first chat in the terminal (one-shot)
docker compose run --rm hermes chat -q "Hello, which model are you?"

# start the Telegram gateway in the background
docker compose up -d
docker compose logs -f hermes

# stop it
docker compose down
```

## Test (Task 1)
Send this to the bot on Telegram:
> Which model are you running on, and what is the current time on your machine?
