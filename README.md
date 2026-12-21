<p align="center"><img src="docs/logo.svg" width="112" alt="Elixir logo"></p>
<h1 align="center">Elixir</h1>

Spots memecoin plays the moment they happen, on X and on live streams, then checks whether a coin already exists.

![Feed](docs/feed.png)

- **Feed:** tweets from the accounts you track. Play words are pulled out and coin-checked. Big plays get a panel with the 1st/2nd/3rd deploys ranked by real volume, rug/bundle checks, and ticker, image and vamp ideas.
- **Streams:** live transcripts of Twitch, YouTube, X broadcasts and Spaces, Kick, pump.fun, or any browser tab. It shows who's speaking, and funny moments, crypto talk and coin-able names get highlighted and pinged.
- **KOL wallets:** see what tracked wallets buy about half a second after it lands on-chain. Import your Axiom list. Dormant wallets are hidden and ping you when they come back.
- **Whales:** catch big money moving into fresh wallets before a launch: live pings when a whale-funded wallet buys a brand-new coin or deploys one, plus a trace tool (who funded this wallet, who were this coin's first buyers).

> **Your keys stay yours.** Elixir never asks for a private key and only listens on your own computer (127.0.0.1). Quick buy is optional: you connect your own wallet extension (Phantom, Solflare or Backpack), and every trade pops up there for you to approve. Elixir only builds the swap.

---


## Quick start (about 2 minutes)

1. **Install Node.js 22 or newer** from https://nodejs.org (the LTS button). On Windows you can skip this: if Node.js isn't installed, `start.bat` downloads a portable copy into the Elixir folder by itself, with no admin rights needed.
2. **Get the code:** on GitHub click the green **Code** button, then **Download ZIP**, and unzip it. With git: `git clone https://github.com/folahanduh/elixir`
3. **Double-click to start:**

   | | Real thing | Demo with fake data |
   |---|---|---|
   | Windows | `start.bat` | `demo.bat` |
   | Mac | `start.command` | `demo.command` |
   | Linux | `./start.sh` | `./start.sh demo` |

   The page opens by itself at **http://localhost:8787**. Use Chrome or Edge. Close the window, or press Ctrl+C, to stop it.

   **Windows PowerShell:** type `.\start.bat`, with the `.\` in front. PowerShell doesn't run files from the current folder without it. Double-clicking `start.bat` in File Explorer works too.

   On a Mac, the first time macOS may say the file is from an unidentified developer. Right-click it, choose **Open**, then **Open** again.

From a terminal it's the same thing: `npm start`, or `npm run demo`.

### What works out of the box (no keys)
- **Coin checks, deploy ranking, rug and bundle checks:** these use DexScreener, RugCheck and Solana's free public RPC.
- **KOL wallets:** they run on Solana's free public RPC. It's slower and rate-limited, so for big lists add a free Helius key.
- **Tweets:** come from the free X browser bridge, or paste them in.
- **Stream tools:** ffmpeg installs with the packages, and yt-dlp downloads itself on first start, so stream capture needs no manual installs.
- **Your mic and browser-tab streams:** transcribed free in the browser.

### Built-in accounts and live channels
Elixir starts with a hand-picked list of **179 X accounts** in `presets/accounts.json`:
- **Market movers** (VIP: every tweet alerts): Elon, Trump, the White House, CZ, Saylor, Vitalik, toly, Ansem…
- **Breaking news:** Watcher Guru, Tree News, Walter Bloomberg…
- **Solana and launchpads:** pump.fun, Jupiter, Helius…
- **Midterms and politics** (checked every cycle): Decision Desk HQ and AP race calls, Polymarket and Kalshi odds, congressional leaders.
- **Memecoin traders, on-chain sleuths, founders, and viral/celebrity accounts.**

Movers, news and Solana are checked every cycle; the rest every 4th cycle, to save API credit. Each poll only asks for tweets newer than the last one, so you aren't billed for the same tweets twice.

**Auto-watched live streams** (`presets/streams.json`) are deliberately few, only streams that move markets or spawn plays. Their **scheduled** streams show under **Upcoming**, on the Streams page and in the sidebar, with a countdown and a ping 15 minutes before:
- The White House
- the Federal Reserve (FOMC press conferences)
- SpaceX
- Tesla
- DVCES
- Market Bubble
- NVIDIA (GTC keynotes)
- OpenAI (launch streams)
- C-SPAN (Congress and election coverage; pings only, no auto-transcribe)

X live broadcasts and Spaces from VIP accounts start automatically from their tweets. 24/7 news channels are left out because they'd transcribe nonstop.

Add or remove anything in **Settings** or the Streams page. A preset you remove stays removed, and new presets from updates still arrive. To start with an empty list instead, set `"presets": false` in `config.json`.

### Auto-update
Every time you open or refresh the page, Elixir checks GitHub for a newer version. If there is one, it installs it, restarts itself and reloads the page, which takes a few seconds and needs no clicks. It also checks on every start.
- **Git installs:** it does a fast-forward `git pull`. If you've edited Elixir's own files, it leaves them alone and tells you.
- **ZIP installs:** it downloads the new source and copies it over, keeping `.env`, `config.json`, `data/` and `bin/`.
- **During a stream:** if a stream is being transcribed, the update waits so the capture isn't cut off. An **Update ready · install** button appears in the bottom bar instead.
- **To turn it off:** set `"autoUpdate": false` in `config.json`.

### No tweets showing?
The feed shows a red bar saying why. Then go to **API keys → Test tweets**, which fetches a day of tweets from a few big accounts and either fills your feed or shows the exact problem. The usual causes:
- **No key loaded.** Keys belong in `.env` or the API keys panel. Keys typed into `.env.example` are moved into `.env` automatically on the next start.
- **X search access.** Check your X plan and paste the **Bearer Token**, not the API key or secret.
- **TwitterAPI.io shutdown (410).** Remove the retired keys and use the browser bridge or configure X search below. Buying credits will not help.

On start, Elixir loads the last 2 hours of tweets, then only fetches new ones.

### Keys (optional extras)
**To add keys:** click **API keys** in the sidebar, or go to **Settings → API keys**. Paste a key and press **Save keys**. Each key is tested straight away, with a green **works** or the provider's error. No restart is needed. Keys are saved in a `.env` file in the Elixir folder on your computer. That file is never uploaded, never sent to the page, and git ignores it. (You can also edit `.env` by hand; `.env.example` shows the format.)

Never put keys in the repo or in an issue. Public keys get scraped by bots within minutes.

| Key | Unlocks | Cost |
|---|---|---|
| `SOLANA_WS_URL` | Faster KOL wallets and rug checks than the public RPC; needed for big wallet lists | Free ([Helius](https://helius.dev)) |
| `DEEPGRAM_API_KEY` | Live transcription from a stream **link** (Twitch, YouTube, X, Kick…) | Free credit ([Deepgram](https://deepgram.com)) |
| `ANTHROPIC_API_KEY` | Claude rates funny or meme-worthy moments, and gives ticker, image and vamp ideas (rule-based ideas work without it) | Pay per use ([Anthropic](https://console.anthropic.com)) |
| `TWITTERAPI_IO_KEY` or `X_BEARER_TOKEN` | Tweets pulled by API instead of the browser bridge | Paid |
| `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` | Pings on your phone | Free |
| `DISCORD_WEBHOOK_URL` | Pings in a Discord channel | Free |


---

## Website

The landing page lives in `docs/`. To publish it, go to **Settings → Pages → Source: `main` / `/docs`**, and it appears at `https://folahanduh.github.io/elixir/`.

## Layout

![Streams](docs/streams.png)


- **Sidebar (left):**
  - Search, the same as Quick check.
  - Everything live right now: running streams with their channel picture and a **Live** tag, and tracked plays with the leading coin's image, mcap and deploy slot.
  - Feature navigation.
  - Your KOL wallet count, and **Import** / **Scan tweet** buttons.
  - Fold it to icons with the button next to the name. On a phone it slides in from the menu button.
- **Header:** stat tiles for the page. On the feed: tweets, plays tracking, deploys found, alerts, source, bridge. On streams: streams live, lines heard, highlights, speech, Claude.
- **Status bar (bottom):** server connection and round-trip time, plus which tweet source, X bridge, speech engine and Claude judge are on.

## Pop-outs (for your trading terminal)

Click **⧉** on any panel, or **Pop out** in the header for a whole page, to open it in its own small window. That window has no sidebar or bottom bar, so you can crop it next to Axiom or GMGN. You can pop out:
- Live feed, Alerts, Stream moments, Hot words, Playbook
- KOL wallets
- Each stream card, plus Moments, Upcoming and Clips on the Streams page

In Chrome and Edge you can also pick **Float on top**, which keeps the window above your other apps.

All Elixir windows share one live connection, so pop-outs don't slow anything down. Only one window beeps for each alert.

## Plays page

**Plays** in the sidebar has its own page. Each play is a card showing:
- the tweet or stream line that started it
- its top coin, live: image, ticker, market cap, 5-minute volume and trades, and a verdict (**Took off / Getting volume / No traction yet**), with the live chart
- the 1st/2nd/3rd deploys underneath

**Activated** (the default tab) only shows plays whose coins actually got volume. **All** and **Ended** show the rest. Charts open by themselves on plays that took off. Pop the page out next to your terminal with ⧉.

## 1. Twitter plays: 1st / 2nd / 3rd deploys, ranked by real volume

When a big play lands, the tweet gets a **🎯 PLAY** panel right beside it:

- **Deploys:** every coin launched for it on **Pump, Float, Bags and Raydium** only. Pairs on other pools and odd quote tokens (OTC-desk style pairings) are ignored. Each coin is badged **1st / 2nd / 3rd…** by deploy time and shows how many seconds after the tweet it launched.
- **Ranked by real volume:** the 👑 coin has the most *estimated real* volume. Raw volume is discounted when it looks botted or washed: tiny matched buys and sells (volume bots), a few huge trades against thin liquidity, or volume far above market cap. Hover a number to see why. Switch to **Deploy order** with the toggle. Coins that already existed before the tweet are listed separately.
- **Ticker ideas:** what deployers will probably call it. The ticker the top coin is actually using comes first. Click one to copy it.
- **Likely coin image:** e.g. the tweet's photo, a screenshot of the tweet, or a cartoon of the subject.
- **Image references:** when a play lands, the tracker searches live indexes for what the coin image could be. It then shows thumbnails:
  - The tweet's photo.
  - What deployers actually used.
  - Same-name coins on any chain (DexScreener, millions of tokens).
  - The subject on Wikipedia (animals, people, objects, the memes themselves).
  - Matching meme templates (Imgflip).
  - Established coins and chains (CoinGecko).
  
  With an Anthropic key, Claude looks at the candidates about 45 s in, outlines its pick, and describes the image a deployer will most likely use.
- **🧛 If it gets vamped:** live vamps (the same name relaunched on a *different* launchpad, e.g. Float copying a Pump coin), plus suggested vamps: the name and ticker, the angle, which memecoin or meta it **pairs with** (dog meta → $DOGE/$WIF, frog → $PEPE, penguin → $PENGU, Elon/X meta…), and the launchpad it would most likely land on. Same-launchpad repeats are counted as copies, not vamps.

**When does a tweet become a play?** Click **🎯 Play** on any tweet (or 🎯 on a stream moment). Plays also start automatically when a tweet scores 5+: VIP account (+3), coins already deploying for its words (+3), huge engagement (+3; 1M views or 20k likes), big engagement (+2), watchlist hit (+2). A VIP tweet alone isn't enough, because big accounts tweet all day. Change `plays.autoScore` in `config.json` to make this stricter or looser.

Plays are re-checked every 15 seconds for the first 30 minutes, then every minute for 3 hours. You get a 🚀 ping whenever a new deploy appears. The **🎯 Plays** tab on the Feed shows only plays.

**With an Anthropic key**, Claude reads the tweet (and looks at its image) once per play and writes the ticker, image and vamp suggestions, marked "🤖 Claude". Without a key you get rule-based suggestions.

### ✅ Coin filter (DVCES's settings by default)
Every deploy, and every coin in Quick check, is run through an Axiom-Pulse-style filter. The default is DVCES's setup:

| Column | Rule |
|---|---|
| **New Pairs** | min **$200** volume, max **5 min** old |
| **Final Stretch** | min **$10,000** market cap, min **$5,000** volume, max **30 min** old |
| **Graduated** | min **2 SOL** fees paid |

- Coins get **✅ DVCES · New Pairs** (or Final Stretch / Graduated), **✗ DVCES**, or **✅ passed … earlier** (New Pairs only lasts 5 minutes, so a pass is remembered). Hover a badge to see each check.
- **✅ DVCES only** in the play panel hides everything that never passed.
- You get a **✅ ping** the first time a deploy passes.
- **Fees:** DexScreener doesn't report fees paid, so graduated coins show **≈ Graduated (fees unchecked)**. Confirm the 2 SOL on Axiom.
- **Bonding curve vs graduated:** Pump uses DexScreener's `pumpfun` (curve) vs `pumpswap` (graduated). Bags uses the `DBC` label, and Raydium the `LaunchLab` label. Float's curve marker is unknown, so Float coins are checked against both curve columns. Set `plays.launchpads.float.curve` once you know it.
- Change the numbers in **Settings → Coin filter**, or go back with **Reset to DVCES filter**.

### Rug, bundle and fake-chart checks, with memory
Every deploy in a play gets a risk badge: **RUGGED −94%**, **RISK · reason**, **CAUTION · reason** or **CLEAN**. Hover it for every flag.
- **Bundles:** reads the token's first on-chain buys and flags wallets that bought in the same block the coin was created (e.g. *"4 wallets bought 24% in the creation block"*). Needs `SOLANA_RPC_URL` / `SOLANA_WS_URL`.
- **Dev wallet:** how much the creator bought at launch, how much they still hold, and whether they've already sold most of it.
- **Rug levers (from RugCheck's free API):** mint authority not revoked (the dev can print more tokens), freeze authority on (the dev can stop you selling), top-holder concentration, insider wallet networks, plus RugCheck's own risk list.
- **Fake charts:** volume-bot patterns (tiny matched buys and sells), big volume with very few holders (wash trading), and identical-size bot buys at launch.
- **Memory:** a tracked coin that falls below 15% of its peak (from $20k+), or whose liquidity is pulled, is logged as a **rug**. Its creator and bundle wallets go into `data/risk-memory.json`. The next coin from that dev, or bundled by those wallets, is flagged *"Creator rugged 2 of 3 previous tokens"* / *"3 bundle wallets were in past rugs"*.
  - **Import:** paste your own lists in the Playbook under **Import** (e.g. from FlipDesk or your notes). Use one per line: `creator <wallet>`, `mint <address>`, or a bare wallet for bundlers.
- **One serious flag is enough:** a bundle, a dev dump or a known rugger each make a coin **RISK**.
- **Top clean:** if the #1 coin by real volume is high-risk, the best clean coin is marked **TOP CLEAN**.
- **Show filter:** *All / filter pass / Low risk / Both* hides the rest.
- **Alerts:** you get a ping when the top coin of a play is high-risk, and when a tracked coin rugs.
- **Quick check:** paste any token address to get the full report, or press **Risk** next to a result.

### Playbook: it learns from your plays
Every play is logged (`data/plays.jsonl` at 15 min, 1 h and 3 h; `data/play-outcomes.jsonl` when it ends). The **📒 Playbook** panel then shows which launchpad usually ends up with the top real-volume coin, which deploy slot (1st/2nd/3rd) usually wins, and how often vamps (especially Float vamps of Pump coins) come out on top. These stats are also fed to Claude for future suggestions. Your own trading notes live in `plays.notes` in `config.json` and are passed to Claude too. They're pre-filled with: *most volume is on Pump and Float; Float starts at ~$20k and often vamps Pump coins; ignore OTC-desk pairings.*

### ⚠️ One thing to set up: how Float coins are recognised
Pump coins are recognised by their `…pump` address ending, Bags by `…BAGS`, and Raydium by DexScreener's `raydium` id. I couldn't confirm how DexScreener labels **Float** coins. Open any Float coin on dexscreener.com and look at the address ending and the DEX name. Then fill in `plays.launchpads.float` in `config.json`, for example:
```json
"float": { "label": "Float", "suffixes": ["xxxx"], "dexIds": ["float"], "labels": ["float"], "startMcap": 20000 }
```
Any other launchpad can be added the same way.

## 2. KOL wallets (top-left panel)

It comes with **1,308 KOL and dev wallets** already loaded (`presets/wallets.json`), so it works straight away. Add your own with **Import**, and remove any you don't want (removed ones stay removed). The panel sits at the top-left of the main column on both pages. Click **KOLs** in the header (or **KOL wallets** in the sidebar) to show or hide it. It lists what tracked wallets are buying and selling. Buy rows are tinted green and sell rows red. Each row shows the wallet's emoji, and its name in the wallet's highlight colour.

- **How fast:** each wallet is streamed from a Solana RPC websocket at "processed" commitment. You see the swap within about half a second of it landing in a block. That's before it's confirmed, and usually several seconds before GMGN or Axiom show it.
- **First, from the logs:** the row appears straight away as e.g. `alpha  BUY  Pump · landing…`.
- **About a second later:** the transaction is read and the row fills in with the coin, SOL size and market cap, plus GMGN / Axiom / tx links.
- **×2, ×3…** with a gold edge means that many tracked KOLs bought the same coin within 15 minutes. You get a **KOL CLUSTER** alert (sound, pop-up, Telegram). Set `kols.clusterMin` / `kols.clusterMinutes` in `config.json` to change it, and list names in `kols.alertOn` to be pinged on every buy from those KOLs.
- **What counts as a trade:** swaps on Pump, PumpSwap, Raydium (AMM / CPMM / LaunchLab), Meteora (DBC / DAMM) and Jupiter. Plain transfers are ignored.
- **The buys toggle** hides sells. Click a coin to copy it and check it.

**Why not "before it's filled":** Solana has no public mempool, so nobody outside the validators and block engines can see a transaction before it lands. Bots that see pending transactions get them through private access, and they use it to front-run and sandwich. This tracker doesn't do that. "Processed" is the earliest public view there is.

**Setup:**
1. Get a free RPC key with websockets, e.g. Helius (helius.dev).
2. Paste the Helius **websocket** URL (`wss://mainnet.helius-rpc.com/?api-key=…`) under **API keys**. Without one, the free public Solana RPC is used, which is fine for a few dozen wallets.
3. Restart, then load your wallets in one of two ways:
   - **Import (Axiom export):** click **Import** in the panel or sidebar. Paste the whole export, all batches at once with the `===== BATCH` lines left in, or drop the `.json` / `.txt` file on the box. Each wallet keeps its name, emoji, highlight colour, groups and toast setting. Toast off means no pop-up for that wallet's single buys, though it still counts toward clusters. Addresses are taken exactly as exported. Leave **replace list** unticked to merge with the wallets you already have.
   - **Edit:** one per line, `emoji  name  address` (the emoji is optional). Get addresses from the GMGN, Kolscan or Cielo KOL leaderboards.

**Dormant wallets (big lists):**
- On start, each wallet's last transaction is looked up at about 5 per second. A 1,300-wallet list takes roughly 4–5 minutes, and the panel status shows progress. The result is saved in `data/kol-activity.json`, so it only happens once.
- Wallets with **no transaction in 30 days** are hidden from the panel and are **not** streamed. That keeps the socket load down to the wallets that actually trade.
- Dormant wallets are still checked in the background, about every 10 minutes for the whole list. When one moves you get a **BACK ONLINE · 🍕 name moved again after 43 days quiet** alert (sound, pop-up, Telegram). It shows in the panel with a **BACK 43d** tag and is streamed live from then on.
- **Dormant N** in the panel header lists them with how long each has been quiet.
- Active wallets that go quiet for a month drop off on the next 6-hourly re-sort.
- Settings live under `kols` in `config.json`:
  - `dormantDays` (default 30)
  - `scanRps` (lookups per second, default 5; lower it if your RPC rate-limits)
  - `subsPerSocket` (default 250; subscriptions are spread over several websocket connections)
- A free Helius key copes with the activity checks. Hundreds of live subscriptions may need a paid plan, depending on the provider.

## Whales: catch money moving in before a launch

Sidebar → **Whales**. Big launches usually start the same way: a whale or the team sends SOL to a brand-new wallet, and that wallet deploys the coin or buys it in its first minutes. Elixir watches for exactly that:

- **Live moves.** Your whale wallets (and every live KOL wallet) are watched. A transfer of 25+ SOL to a *fresh* wallet (10 transactions or fewer) means that wallet gets followed for 48 h, along with anything it funds, up to 3 hops. If a followed wallet **buys a coin under 24 h old** or **deploys a coin**, you get pinged with the money trail: `Whale → fresh wallet → bought $X`.
- **Whale volume, with the CA.** When tracked wallets (whales, the fresh wallets they funded, KOLs) put 50+ SOL in total into one brand-new coin within 30 minutes, a red card is pinned to the top of Live moves with the full contract address and a Copy CA button. Your phone gets the same ping with the CA in the text. It pings again at 100, 250 and 500 SOL. The threshold is under Rules.
- **Live watchlist (next to the bubble map).** New coins with big money going in during their first minutes. That's a big dev buy, big buys piling in (buys under 3 SOL are ignored, so a swarm of $100 buys never counts), or a new Meteora/Raydium/other pool opened with big liquidity ($50K+) or doing big early volume. Each entry shows the name and picture it's using right now, the CA with a Copy button, the dev's buy, how many big wallets bought, and the total SOL in. Click one to map its holders and see the wallets that put the money in. When the big money in a coin's first 5 minutes crosses 100 SOL, it's marked **MAJOR** and you get a **LAUNCH VOLUME** ping with the CA. A big new pool fires **BIG POOL**. All the thresholds are under **Rules** on the watchlist. Data comes from PumpPortal's free launch feed (pump.fun and LetsBonk) and GeckoTerminal's new pools (every Solana DEX). It uses one light connection and no RPC calls.
- **The mascot (top right, or press Alt+X).** The Elixir drop with eyes. Click it, or press **Alt+X**, then drag a box over any coin on the page: a ticker, a CA, a card or a row. You can also highlight some text first and then click it. It researches the coin from live data (market cap, liquidity, volume, buy/sell flow, rug and bundle checks, holder concentration, and what your KOL and whale wallets did), then answers in a speech bubble: **Looks good / Mixed / Avoid**, a score and the reasons. With an Anthropic key, Claude writes the verdict from those facts. Without one, Elixir writes a plain rule-based summary. It's not financial advice.
- **Fast answers.** All the checks start the moment you ask, side by side. Market data and a first read show in a fraction of a second, with the **Risk** block on top (mint and freeze authority, bundles, dev history, top holders, liquidity) and the research under it: the rule-based read, why it's moving and the tweets. Claude's write-up replaces the research when it lands. While you hold the mascot over a coin, Elixir already starts researching it, so the answer is usually ready by the time you let go.
- **The AI setting.** In **Settings**, *Mascot's AI write-up* picks the model. **Fastest** (the default) uses Claude Haiku 5.5: about a second, and much cheaper, with Opus as the backup if Haiku can't answer. **Best judgment** uses Claude Opus 5.5 in fast mode: a few seconds, sharper.
- **Honest risk checks.** The Risk block only says **Clean** once everything was actually checked. While the launch-block bundle scan or the holder count is still running, it says **Checking…** and the card updates itself when they finish. It shows: bundled launch (wallets and % in the creation block), snipers in the first seconds (from the live launch feed), the dev's bag (how much they bought, hold, and sold), **Not a natural chart** when the launch was bundled, sniped or bot-bought, top holders, and whether any of your tracked KOL wallets are in it. Buy/sell counts come from whichever of DexScreener and Jupiter counted more trades, labelled with the window ("since launch" for fresh coins) and the source.
- **Stories come from the news too, not just X.** For every coin Elixir also checks: the tweet or article the coin itself links to (read without any X key), pump.fun's description of the coin (which usually names the subject, e.g. "Jensen Huang" for $JENSENHUNG), Google News (every outlet: Reuters, AP, Bloomberg, CNBC, Fox, BBC…), the crypto press (CoinDesk, Cointelegraph, Decrypt, The Block, Blockworks, Bitcoin Magazine, CryptoSlate, The Defiant, Watcher.Guru; read every 3 minutes so matches are instant) and Reddit. Articles show up in the timeline with the outlet and how long before or after launch they came out, and real coverage of the subject makes it a **Real story**. No keys needed. If X can't be searched, it's a short note, not the whole answer.
- **Stories include what happened on-chain.** Next to the tweets, the story timeline shows your tracked KOL wallets trading the coin (with the market cap at the time), whale moves and the dev selling. "Slingor sold the whole bag at $310K; it's back up to $520K (+68%)" counts as a real story: real buyers took the supply. A bundled launch is called out even when the story is real. If X can't be searched, the card says exactly that. It never says "no tweets" when it couldn't look. Story search can still use a configured X bearer token even when feed fallback is off.
- **Why isn't the transcript coming in?** Each stream card says which part is stuck: the audio (the stream won't open, or dropped) or the speech-to-text (Deepgram). When Deepgram refuses to connect, Elixir asks it why and shows the answer: key rejected, out of credit (top up at console.deepgram.com), or a setting it won't take (it then retries with a shorter word list on its own). Without a Deepgram key the card says the transcript is off. When a stream won't open at all, Elixir downloads the newest yt-dlp and tries once more, since sites change and old copies stop working. If YouTube asks to confirm you're not a bot, the card says so; use the stream's X or website link instead, or open it in your browser and use **Tab** audio.
- **Transcribe the player.** If a stream won't transcribe on its own (YouTube blocks it, an X broadcast, a site Elixir can't open), press **🎙 Transcribe the player** on its card. The player opens with sound, Chrome asks to share this tab (keep "Also share tab audio" on and press **Share**), and what the player says is sent to Deepgram as that stream's transcript, with pings and moments as usual. Keep the Elixir tab open while it plays. Works in Chrome and Edge.
- **The extension updates itself.** When Elixir updates, the extension in its `extension` folder reloads itself with the new version (checked every minute and after each answer), and the mascot is swapped in every open tab. This needs the extension loaded with **Load unpacked** from Elixir's own `extension` folder (the one Elixir updates), not from a separate copy.
- **Launchpad coins.** Coins still on a bonding curve (pump.fun, LetsBonk, Bags, Believe, Moonshot…) are looked up on Jupiter's token list at the same time as DexScreener, so they're found from their first trades, with curve progress, holder count, dev holdings and mint/freeze checks. Axiom links to a coin on the curve point at the curve, not the coin: Elixir works out the coin from the radar or straight from the chain. The card's footer shows where the time went: finding the coin, the rug and holder checks, and the AI.
- **Coin pages are ready before you ask.** With the extension, opening a coin's page (Axiom, DexScreener, GMGN, pump.fun…) starts the market and rug checks straight away. If you stay on the page for 3 seconds, the AI write-up is prepared too, so Alt+X answers at once. Each AI write-up is an Anthropic API call (a fraction of a cent on Fastest, a few cents on Best judgment). Nothing runs while the mascot is hidden. In Elixir, resting the pointer on a coin row does the same for the market and rug checks.
- **Move and resize the answer card.** Drag the little bar at the top of the card to put it anywhere on the screen, and drag its bottom-right corner to resize it. It opens there, at that size, next time. Double-click the bar to put it back next to the mascot. The × in its corner always stays visible; only the inside scrolls.
- **Why it's moving, and is the story real?** Each answer also has a **Why it's moving** section. It shows where the coin came from (the tweet or stream moment Elixir caught, and how long after it the coin launched). It shows the string of tweets that led up to it, oldest first, each marked with followers and how long before or after launch it was posted. Then it calls the narrative: **Real story** when a real account talked about the subject before the coin existed, or big accounts discuss the subject itself; **Looks manufactured** when the coin came first and nearly every post is a $TICKER / CA promo from small accounts; **Story unclear** otherwise. Every call quotes its evidence. Tweets come from your feed straight away. With X search access, Elixir can also look for recent posts about the CA, $TICKER and name (successful searches are cached for 5 minutes). With an Anthropic key, Claude reads the same tweets and writes the "why" in a sentence or two.
- **Drag the mascot onto a coin.** Pick the mascot up and drag it over a coin card or row: the coin lights up. Drop it there and it researches that coin. Works in Elixir and with the extension on any site.
- **Hide the mascot.** Hover over it and click the little **×**, click **Hide mascot** at the bottom of any answer, right-click it → **Hide mascot**, or press **Alt+Shift+X**. Press Alt+Shift+X again (or click **Show mascot** in Elixir's bottom bar) to bring it back. In the extension, hiding it hides it on every tab. Right-click → **Back to my spot** sends it home.
- **The mascot on every tab (browser extension).** The `extension` folder puts the mascot on every website, sitting on the top edge of the page with its legs dangling. It gets smaller when the window is small. **Hold it and drag it anywhere on the screen**: near the top edge it sits down, anywhere else it floats. It remembers the spot. Right-click it for a menu: back to its spot, or hide it. The mascot inside Elixir moves the same way. Press **Alt+X** on X, Axiom, DexScreener, GMGN, pump.fun or any other site, box a coin, and it asks the Elixir running on your PC. On a coin's own page it uses the coin in the page address. **Alt+Shift+X** hides or shows it. To install it in Chrome, Edge, Brave or on a Chromebook: open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and pick the `extension` folder inside Elixir. That's the folder that has `manifest.json` directly in it; if you unzipped from GitHub it's usually `elixir-main/elixir-main/extension`. Picking the outer folder gives "Manifest file is missing". You can change the hotkeys at `chrome://extensions/shortcuts`. Elixir has to be running for the research to work.
- **Quick buy (⚡ beside every ticker).** Connect your wallet from the bottom bar. A ⚡ button next to a ticker buys your set amount (0.1 / 0.5 / 1 / 2 SOL or your own) in one click: Elixir builds the swap through Jupiter with a priority fee, your wallet pops up, and you approve it. Brand-new pump.fun coins that Jupiter can't route yet go through PumpPortal, which charges a fee per trade. The wallet menu sets slippage, speed, a max buy size and a max price impact (bigger trades are refused), and lists your positions with **Sell 50%** / **Sell all**. The buttons are on the watchlist, whale alerts, the bubble map, KOL buys, feed coins, plays and stream coins. Set `JUPITER_API_KEY` if you have a Jupiter key; otherwise the free Jupiter API is used. **Send** (same menu) sends SOL or any coin you hold to another wallet. You get a review step, Phantom approves it, and the recipient is checked first: a coin's CA, a token account or a program address is refused, because funds sent there are usually lost.
- **Bubble map: coins.** Paste a coin: its top holders become bubbles sized by their share of the supply. Connected holders share a colour and are joined by lines. Connected means a shared funder, one funded the other, the token moved between them, or they bought in the same transaction. Exchanges and busy wallets never count as a shared funder, and pools are drawn dashed. **Amber rings** mark *pre-funded* wallets, which got their SOL in the 3 days before launch. A **green dot** marks a fresh wallet. The panel shows the % held by connected wallets, the biggest cluster, and the % held by pre-funded wallets.
- **Bubble map: wallets.** Paste a wallet to see its connections: the funding trail (up to 3 hops, stopping at an exchange or a wallet you know), every wallet it sent SOL or tokens to, and every wallet that sent to it. The SOL amounts are on the arrows, and the coins it bought lately are listed with their CA. **Double-click any bubble** to open that wallet's connections.
- **Wallet cards.** Hover or click any bubble for its details: SOL balance, holding, who funded it, how much and when (and how long before launch), first buy after launch, wallet age, transactions, last activity, and every connection. It also has Copy, Solscan, GMGN, Watch and Name buttons.
- **Trace.** Paste a wallet to see who funded it, hop by hop, until it reaches a wallet you know (an exchange, a KOL, a whale). Paste a coin to see its biggest early buyers and where their money came from. Buyers funded by the same wallet are flagged as one group.
- **Rules.** Every threshold can be changed on the page.

It runs on your Solana RPC (Helius). A **Solscan Pro API key** (`SOLSCAN_API_KEY`, under API keys) is optional: it adds wallet names (exchanges, funds) and finds the first funder of old wallets in one call. Solscan's Pro API is a paid plan.

## 3. Live streams: pinpoint transcription

### What gets highlighted

Every line the streamer says is transcribed with a timestamp and saved. Each line is scored, and lines over your threshold are highlighted. Big ones ping you (sound, pop-up, desktop notification, Telegram).

| Tag | Fires when |
|---|---|
| 🪙 **COINABLE** | Something gets a name: *"his name is Sir Bleats"*, *"call it…"*, *"we should make a penguin coin"*, *"the ticker should be…"* |
| 💰 **CRYPTO** | Talk about coins, memecoins, tokens, pump.fun, tickers, charts, Dogecoin… |
| 😂 **FUNNY** | The streamer is laughing, says *"I'm dying"* or *"clip that"*, **Twitch chat floods with KEKW / LUL / LMAO**, or Claude rates the line as funny |
| 🐸 **MEME** | Claude rates it as having memecoin-narrative potential |
| 📢 **LOUD** | The streamer suddenly shouts, measured from the real audio level |
| 🔁 **REPEAT** | They keep saying the same word or phrase (a catchphrase forming) |
| 👀 **WATCH** | One of your watchlist words. These ping **while the word is still being spoken**, before the sentence ends |

For each highlighted line, the coin-able words are checked on DexScreener right away. You'll see **NO COIN** / **NEW 3m** / **2× $1.2M**, with GMGN and Axiom buttons. Click any highlighted word to copy it and paste it into Axiom or GMGN.

Twitch chat is read anonymously (no login needed). When chat suddenly laughs, spams one word, or asks for a clip, the lines from the last few seconds get tagged. The word chat is spamming is shown too, because that's often the meme.

Full transcripts are saved in `data/streams/` as both `.txt` (easy to read) and `.jsonl`. Set `"recordAudio": true` in `config.json` to also save the audio as MP3.

### What you need

| | What for | Get it |
|---|---|---|
| **Deepgram API key** (`DEEPGRAM_API_KEY`) | Real-time speech-to-text with word-level timing. Words show within about a second. | https://deepgram.com. New accounts get free credit; after that it's roughly $0.50 per hour of stream (check their pricing page) |
| **yt-dlp + ffmpeg** | Pulls audio straight from a stream link, so you don't need the stream open | **Installed automatically:** ffmpeg comes with the packages and yt-dlp downloads itself on first start (into `bin/`, updated weekly). Copies you already have are used first. |
| **streamlink** (optional) | Lower-delay audio for Twitch | Windows: `winget install Streamlink.Streamlink` · Mac: `brew install streamlink` |
| **Anthropic API key** (optional, `ANTHROPIC_API_KEY`) | Claude reads each batch of lines and rates how funny, meme-worthy and crypto-related they are, with ticker ideas. Keyword rules can't really tell a joke apart from someone just saying "haha". | https://console.anthropic.com |

The header on the Streams page shows whether these are ready.

**Claude cost:** the judge uses `claude-opus-5-5` at low effort, with a call every ~8 seconds while someone is talking. Expect a few dollars per stream-hour. To make it much cheaper, set `"model": "claude-haiku-5-5"` under `streams.judge` in `config.json`. Raising `everySeconds` also cuts cost. Server-side fallback is switched on, so if a request is ever declined by a safety filter, the API retries it on a fallback model automatically.

### Who's speaking, and stutters in real time
- **Speakers:** every word is tagged with who said it (Deepgram's speaker separation, `streams.diarize`). Lines show a coloured name chip, and the bar above the transcript shows each speaker's share of talk time.
  - **Name them:** click a name to rename it, e.g. *Speaker 2 → Elon*.
  - **Ping filter:** tick **ping** next to the people who matter. Only they trigger pings, while everyone is still transcribed and highlighted. With none ticked, everyone pings.
- **Stutters and pauses:** a line keeps growing while the same person keeps talking. A gap longer than 0.7 s is drawn as **…** in place, so *"hello" (2 s) "solana"* shows live as **hello … solana**.
  - **While they're quiet:** the live line shows a trailing **…** until they speak again.
  - **Watch phrases:** these match across the stutter, so a watchlist phrase like `hello solana` pings the moment "solana" is heard.
  - **When a line ends:** after 2.5 s of silence, or when someone else talks.
  - **Tuning:** `streams.pauseMs` and `streams.mergeGapMs` in `config.json`.
- **Speed:** audio goes to speech-to-text in 100 ms chunks, with no ffmpeg buffering. Words show within about 0.3–0.5 s of the audio you receive. The platform's own stream delay still applies (Twitch with streamlink is the lowest).
- Speaker separation needs the link or tab capture (Deepgram). The free mic mode can't tell speakers apart.

### Three ways to capture a stream

1. **Paste a link → ▶ Transcribe** (best). The server pulls the audio itself, so you don't need the stream open. Works for `twitch.tv/name`, YouTube live links, `x.com/i/broadcasts/…`, `x.com/i/spaces/…`, `kick.com/name` and anything else yt-dlp supports. You can run several streams at once.
2. **🖥 Share a tab's audio.** For anything that plays in Chrome (pump.fun streams, sites yt-dlp can't read). Pick the tab and tick **"Also share tab audio"**. It's transcribed with the same accuracy as option 1. Keep that tab open.
3. **🎙 Use my mic (free).** No keys needed. It uses Chrome's built-in speech recognition on your microphone, so it's rougher: no word timing and no loudness detection.

### Auto-start: never miss the start of a stream

- **Auto-watch** (right side of the Streams page): add `twitch.tv/dvces`, `youtube.com/@name/live` and so on. Each channel is checked every 60 seconds. When it goes live you get a 🔴 ping and transcription starts on its own.
- **X live streams and Spaces:** when an account you track on the Feed tweets a live broadcast or Space link, transcription starts automatically. This works through the X API or the browser bridge.
- Some X Spaces need you to be logged in. If one fails, add `"ytdlpArgs": ["--cookies-from-browser", "chrome"]` under `streams` in `config.json`.

### Coins from what streamers say
When a streamer says something coin-able (DV naming his neighbour's goat), Elixir tracks it like a tweet play:
- It ranks the 1st, 2nd and 3rd deploys and runs the same risk checks.
- It pings you at **20K / 50K / 100K / 250K / 1M** market cap.
- At the first milestone, it **clips the moment it was said**. Stream video is kept for 15 minutes for this (`streams.clips.ringMinutes`).

Without a Deepgram key, stream links are still recorded so you can clip them, but nothing is transcribed. The Streams page says so.

### Who is streaming: channel pictures
Every stream shows the channel's real profile picture and name. These appear on the stream card, on each moment, in the Auto-watch list, in the feed page's Stream moments and in the sidebar. A small corner mark shows the platform (TW, YT, X, K, N for news).
- **YouTube:** channel name and avatar read with yt-dlp.
- **Twitch and X:** profile picture via unavatar.io. For X broadcasts and Spaces it uses the tweet author's picture.
- **Kick:** the profile picture from Kick's channel API.
- **pump.fun:** the coin image.
- **News and other sites** (Fox News, Sky News, Bloomberg, CNBC, CoinDesk…): the site's logo, with a proper name.

Pictures are downloaded once into `data/avatars/` and refreshed weekly. If one can't be fetched, you see the channel's initials instead, and it retries hourly.

### Watch it and clip it inside the tracker
- **▶ Watch** on a stream card opens the live player right in the tracker (Twitch, YouTube, Kick). **Open on Twitch / YouTube / X / Kick** opens it on the site. X live streams can't be embedded, so they open on X.
- **✂ Clips:** while a stream is captured from its link, the tracker keeps a rolling ~6-minute video buffer (480p, so bandwidth stays low). **Every pinged moment is clipped automatically** (25 s before to 8 s after), and **✂** on any transcript line, or **✂ Clip** on the card, clips it by hand. Clips play in the **Clips** panel and save to `data/clips/` as MP4s you can download. Settings are under `streams.clips` (`enabled`, `autoClip`, `before`, `after`, `quality`).
- Tweets that link to a stream (Twitch, YouTube, Kick, X broadcast or Space) get a **🎙 Transcribe this stream** button.

### Tuning

On the Streams page, under **Sensitivity**:
- **Highlight at score** (default 4): lower it to see more lines.
- **Ping at score** (default 8): lower it to get pinged more often.
- **Language:** pick "Auto / mixed" for streams that switch languages.

Add stream-specific names to `streams.keyterms` in `config.json`. They are also boosted in speech recognition, so unusual names get heard right. Your watchlist words are boosted automatically.

---

## 4. Tweets

[TwitterAPI.io](https://twitterapi.io/) shut down on 2026-12-19. Remove
`TWITTERAPI_IO_KEY` and any numbered copies from your key settings. With
`provider` set to `auto`, a saved X bearer token can enable paid requests.
For bridge-only use, remove those tokens too. Restart after editing `.env`.

| Option | Cost | Speed | Setup |
|---|---|---|---|
| **A. X browser bridge** | Free | Fast (as fast as X shows it to you) | Tampermonkey + keep one X tab open |
| **B. Official X API** | Check search access and pricing on your plan | About every 15 s | `X_BEARER_TOKEN` in `.env` |

**Bridge setup:** install the Tampermonkey extension. With the radar running, open http://localhost:8787/x-bridge.user.js and click Install. Keep an X List of your accounts open in a tab. A "● Radar linked" badge appears bottom-left on X. *If you installed the bridge before, reinstall it to get v1.2: it now passes live-stream links, tweet images and like/view counts through.*

On the Feed, VIP accounts alert on every tweet, and each tweet shows how many seconds it took to reach you. Play words (`$CASHTAGS`, hashtags, "quoted names", Proper Nouns) are coin-checked, and **Hot words** shows what's trending across tweets *and* streams.

---

## 5. Telegram pings (optional)
1. Message **@BotFather** on Telegram, send `/newbot`, and copy the token.
2. Message your new bot once. Then open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy `chat.id`.
3. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in `.env`, restart, and click **Test alert**.

## Settings reference (`config.json`)
- `accounts`, `vip`, `watchlist`, `ignore`, `chains`: also editable in the Feed's Settings.
- `streams.watch`: auto-watched channels (also editable on the Streams page).
- `streams.highlightScore` / `streams.pingScore`: sensitivity.
- `streams.judge`: `enabled`, `model`, `effort`, `everySeconds`.
- `streams.recordAudio`: save MP3s of captured streams.
- `streams.autoFromTweets`: auto-transcribe X live links tweeted by tracked accounts.

## Notes
- Everything runs on your own computer, and the server only listens on `localhost`.
- How far behind live you are depends on the platform. Twitch with streamlink is usually 2–5 s behind the streamer, and YouTube and X can be 5–15 s. Tab sharing is exactly what you're watching.
- "NO COIN" means none is listed *yet*. New pump.fun coins can take a few seconds to a minute to appear on DexScreener.
- This is a research tool, not financial advice. Copycat coins with the same name are common, so always check the contract address.

---

## Contributing

Issues and pull requests are welcome.
- Plain Node.js with no build step: the server is `server.js` plus `lib/`, and the pages are `public/`.
- Run `npm run check` before opening a PR. It syntax-checks everything, runs a few unit checks and boots the demo server. CI runs the same check on Windows, Mac and Linux.
- Never commit `.env`, `config.json` or `data/`. They hold your keys, wallet list and logs, and `.gitignore` already skips them.

## License

MIT. See [LICENSE](LICENSE).

### Stop Elixir opening your browser on start

By default Elixir opens a tab in your default browser (Brave, Chrome…) every time you start it. To stop that, do any one of these:
- In Elixir, open **Settings**, untick **Open my browser when Elixir starts** and press **Save**.
- Start it with `./start.sh --no-open` (just for that run).
- Add a line `NO_OPEN=1` to the `.env` file in the Elixir folder.

Then open `http://localhost:8787` yourself whenever you want it.

### Updates are automatic

You don't need `git pull`. Elixir checks GitHub when it starts and every 3 minutes while it runs. When there's a new version it installs it, restarts itself (when started with `start.sh` / `start.bat`) and the page reloads. It waits while someone is talking on a stream you're transcribing, but never more than 30 minutes. If you've edited Elixir's own files, those edits are set aside with `git stash` (get them back with `git stash pop`) instead of blocking the update. To turn updates off, set `"autoUpdate": false` in `config.json`.
