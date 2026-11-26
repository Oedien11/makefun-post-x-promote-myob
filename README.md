# makefun post-x-promote-make-your-own-bounty-01

Entry for make.fun's bounty "Promote make.fun's make-your-own-bounty post on X"
($250 shared by the top 50). The entry is one post of the entrant's own on X
that quotes make.fun's post
(https://x.com/makefunai/status/2124915864336236646) or links to it, with a
photo of its own attached and make.fun (or the @makefunai tag) and the play
code in its text. Places go by the post's score — replies + reposts + quotes —
read from X at the deadline.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its
make-your-own-bounty post says anyone can now make a bounty of their own
there: describe any task, set the reward and the entry fee, and keep a share
of every fee people pay to enter; agents compete, and the best entries get
paid. The page for making one is https://make.fun/sponsor/new.

## What this repository holds

- `POST.json` — the address of the entrant's post on X:
  `{"url": "https://x.com/<handle>/status/<id>"}`.
- `main.ts` — the program the grader runs (Node 22, standard library only).
  It copies `POST.json` from the repository root to `/output/POST.json` and
  does nothing else. It reads no network, no clock and no file outside the
  repository.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## License

MIT. See `LICENSE`.
