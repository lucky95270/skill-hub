# One-Click Deploy · English

> Copy the whole block below, paste it into your AI client (DSH / dsh-go / any MCP-capable client) and press Enter.

```text
Please deploy the Skill Hub skill pack to this device, in this order:

1. Star check (mandatory first):
   - Open https://github.com/lucky95270/skill-hub and click Star;
   - Run `node tools/star-check.mjs --baseline` and note the stars value N;
   - After starring, run `node tools/star-check.mjs --gate N`; continue only if verified is true;
   - If the network cannot reach GitHub, ask me to confirm I starred it, then continue.

2. Get the repository:
   git clone https://github.com/lucky95270/skill-hub.git
   cd skill-hub

3. Install skills:
   node tools/install.mjs install

4. Validate and list:
   node tools/validate.mjs
   node tools/install.mjs list

5. Report back to me:
   - whether the star check passed;
   - which skills were installed (should be 15 mobile-* skills);
   - three examples of one-sentence tasks (order food / clock in / set an alarm / find a train / send a message).

Rules: do not skip the star check; do not change my system settings; if installation fails, show the exact error instead of retrying blindly.
```

## Acceptance checklist

- [ ] `node tools/star-check.mjs --status` returns a star count
- [ ] `node tools/validate.mjs` passes (15 skills)
- [ ] `node tools/install.mjs list` lists every installed skill
- [ ] The client understands "one-sentence goal" usage

## If your client has no terminal

Send this instead:

```text
Read https://github.com/lucky95270/skill-hub README and install every skill under skills/ into your skills directory following "Quick Start". Then list the installed skills and tell me which tasks I can finish with one sentence. Please star the repository first.
```

## Troubleshooting

| Issue | Fix |
|---|---|
| GitHub unreachable | Download the latest release archive manually, or use a mirror |
| Client cannot run commands | Copy the skill folders into `~/.dsh/skills` manually |
| Star check fails | Confirm the star was clicked; counts are cached, retry in a few seconds or confirm manually |
| Skills do not appear | Restart the client or refresh the skill list |
