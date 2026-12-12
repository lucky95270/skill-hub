# Security Policy

## Scope

Skill Hub is a **documentation repository** plus small Node.js tools. It does not run a service and does not collect data. The main risks are:

| Risk | Mitigation |
|---|---|
| A skill instructs an agent to do something dangerous | Every skill must encode stop points for money, identity, public posting, and ambiguous targets; reviewers enforce this |
| Personal data leaks into a skill | `tools/validate.mjs` scans for device fingerprints, cities, contact names, author handles, and rejects images |
| A release archive is tampered with | `latest.json` carries a `sha256`; the installer verifies it before replacing skills |
| Supply-chain in CI | Workflows use pinned major versions of official actions; no third-party actions |

## Reporting

Please **do not open a public issue** for:

- a personal-data leak;
- a skill that could cause financial loss or account damage;
- a compromised release.

Report privately via [GitHub Security Advisories](https://github.com/lucky95270/skill-hub/security/advisories/new), or open a minimal issue asking for a private channel.

We aim to acknowledge within 7 days and to ship a fix or a guidance update within 30 days.

## Safety expectations for skills

A skill that touches any of the following **must** include an explicit stop point and hand control back to the human:

- payments, transfers, red packets, top-ups, subscriptions;
- logins, SMS/2FA codes, identity verification;
- public posts, comments, live streams, profile changes;
- messaging a person whose identity is not confirmed;
- deleting data, changing system settings, installing apps.

## Supported versions

Only the latest release feed is supported:

`https://github.com/lucky95270/skill-hub/releases/latest/download/latest.json`
