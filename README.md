# Chance Merchant

A mock college admissions committee that runs on your own computer with your own AI keys.

You fill in an application shaped like the Common App. Specialist AI readers each read one part of it and write notes you can watch live. A chair then weighs those notes and returns a decision with reader ratings modelled on the school you picked. It never gives you a made-up "38% chance".

![A finished read: the decision, the chair's headline and the reader ratings](docs/screenshot.png)

*Sample output for an invented applicant.*

> **This is an AI estimate, not an admissions decision.** The project isn't affiliated with or endorsed by any university. Most schools don't publish how they rate files, so most scales here are reconstructions, and the report says when that is the case.

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer and an API key from Anthropic, OpenAI or both.

```bash
git clone https://github.com/albertdong120/chance-merchant.git
cd chance-merchant
npm install
npm run dev
```

Open <http://localhost:3025>, go to **Settings** and paste your key.

## API keys

| Key | Where to get it | What it runs |
|---|---|---|
| Anthropic | [console.anthropic.com](https://console.anthropic.com/settings/keys) | Reader 1 and the chair |
| OpenAI | [platform.openai.com](https://platform.openai.com/api-keys) | Reader 2, transcript reading and autofill |

One key is enough to run the committee. With both, every part of the application gets two independent reads.

There are two ways to add them:

- **In the app:** the Settings page saves them to `data/settings.json`.
- **In a file:** run `cp .env.example .env`, fill in the keys and restart the app. Keys in `.env` take priority.

Both files are ignored by git and stored unencrypted, so treat them like passwords.

**Cost:** a full read is about 11–15 AI calls, roughly **40–50¢** with both keys. The providers bill you directly. The app asks before every read and shows the estimated cost afterwards. Transcript reading, autofill and PDF import cost a cent or less each.

## Your data

- Drafts, reports and saved keys are plain files in `data/` on your computer. Delete that folder to erase everything.
- Your application is sent to Anthropic and/or OpenAI to be read, depending on which keys you add. Their API data policies apply.
- Transcript and application files you upload aren't kept, only the text and fields read from them.

### Don't put this on the internet

There is no sign-in. Anyone who could reach the app could read your applications and spend your keys, so it only listens on your own computer and refuses other addresses. Hosting it for other people would need accounts and separate storage for each user first.

## Schools

Boston College, Brown, Caltech, Carnegie Mellon, Cornell, Dartmouth, Duke, Georgetown, Harvard, Johns Hopkins, MIT, Northeastern, Northwestern, Penn, Penn State, Pitt, Princeton, Rice, Stanford, UC Berkeley, UChicago, UVA, Vanderbilt and Yale.

Requirements, prompts and admission numbers were collected in October 2026 for the 2026–27 cycle and go out of date each year.

## How it works

1. **Facts.** Code works out what doesn't need judgment, such as the test rating.
2. **Readers.** Up to nine specialists cover activities, academics, context, essays, fit, recommendations and any portfolio or special program. Each runs on every model you have a key for.
3. **Chair.** One model sees the whole file and every note, settles disagreements and rates the file on the school's scales.
4. **Decision.** Code turns the ratings into a decision using that school's rule, so the same ratings always give the same decision.

The readers are language models, so two reads of the same file can differ, especially near a boundary. Letters, portfolios and auditions are judged only from your description of them.

The source for each school's numbers and scales is in [`research_notes/`](research_notes) and [COLLEGES.md](COLLEGES.md). Several schools haven't been tested with real model runs yet, and COLLEGES.md says which.

## Contributing

- **Adding a school:** follow [ADDING_A_COLLEGE.md](ADDING_A_COLLEGE.md). It takes one config file and research notes with sources.
- **Code layout and design decisions:** [CLAUDE.md](CLAUDE.md).
- Run `npm run typecheck` and `npm run build` before opening a pull request.
- Never commit a real application, a report or an API key.

## License

[AGPL-3.0](LICENSE). If you run a modified version for other people over a network, you have to offer them its source code.
