# Project template

A Next.js and Supabase app that already works, with an AI agent workflow around it: from the product definition to stories, code, review and deploy.

## What you get

| Area | Included |
| --- | --- |
| App | Accounts, security headers, error reporting and analytics behind a cookie choice, email and a health check |
| Optional modules | Payments with Stripe and Web Push notifications, added when the project needs them |
| Quality | Unit, database and browser tests, lint, types and repository checks, in hooks and in CI |
| Operations | Backups, restore drill, migration drift, hosted settings and uptime workflows, off until configured |
| Agent workflow | Skills for product, design, development, review, Git and Jira, for Claude Code, OpenCode, Codex and Pi |

## Create a project from this template

On GitHub, press **Use this template** on this repository and clone the new one. Then, in its folder:

```bash
bun install
bun run project:name <your-app>   # package, project config and local database
bun run setup                     # agents, community skills, .env, MCP servers
bun run db:start
```

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env` with the values `supabase status` prints, and check the result:

```bash
bun run repo:check && bun run test
bun run dev
```

Without a copy on GitHub: run `git archive HEAD | tar -x -C <empty-folder>` here, then `git init` in that folder and follow the same steps.

> Do not use `bunx create-agentic-dev`: it creates a project from the original boilerplate, which has no app.

Next: [`docs/app-base.md`](docs/app-base.md) explains the app, its services, the hosted settings and what to do before the first release.

## Prerequisites

| Tool | Needed for |
| --- | --- |
| Bun, the version in `.bun-version` | Every command |
| Node and Git | Agent hooks and commit hooks |
| Docker or a compatible runtime, and the Supabase CLI | Local database, database tests and browser tests. Keep the CLI at the version `.github/workflows/pr-check.yml` pins |
| One agent: Claude Code, OpenCode, Codex or Pi | The workflow skills |

`gh`, `acli`, `vercel` and the other command-line tools are only needed by the skills that use them. `bun run setup` checks the machine and says what is missing: [`INSTALLER.md`](INSTALLER.md). `bun run setup:doctor` repeats the check at any time.

## Build the product

Open your agent in the project folder:

| Skill | Does |
| --- | --- |
| `/project-foundation` | Constitution, product and technical requirements, once |
| `/design-system` | `DESIGN.md`: palette, typography and tokens |
| `/product-management` | Backlog, stories, acceptance criteria and edge cases |
| `/sprint-development` | Plan, code, review and deploy, story by story |
| `/unit-testing` | Test-driven development |
| `/git-flow-master` | Branches, commits, pull requests and conflicts |
| `/project-context` | Business maps, master plan and roadmap |

The app is already here, so `/project-bootstrap` refuses to scaffold over it. Every skill is listed in [`.agents/skills/REGISTRY.md`](.agents/skills/REGISTRY.md).

## Daily commands

| Command | Runs |
| --- | --- |
| `bun run dev` | The app on `http://localhost:3000` |
| `bun run repo:check` | Every repository check |
| `bun run test` | App and tooling unit tests |
| `bun run test:db` | Row level security and grants, in SQL |
| `bun run test:e2e` | Browser tests against the local stack only |
| `bun run db:types` | Database types from the local stack |
| `bun run module:add stripe` | Adds payments. `web-push` adds notifications |
| `bun run modules:verify` | Proves every module against the current base. Resets the local database |
| `bun run git:promote` | Moves what passed CI to the release branch. Dry run unless `--yes` |

## From a branch to production

1. Create a `staging` branch once.
2. Open pull requests against it. The checks run on every pull request and on every push to `staging`.
3. `bun run git:promote` reads the verdict, `bun run git:promote --yes` moves `main`.

The gate refuses an unfinished or failed run, and a migration the hosted database does not have. Link the hosted Supabase project before the first promotion that carries one. Details: [`docs/workflows/promotion.md`](docs/workflows/promotion.md).

## Where things live

| Folder | Holds |
| --- | --- |
| `src/` | The app: `app`, `features`, `adapters` and `platform` |
| `supabase/` | Local configuration, migrations and SQL tests |
| `modules/` | The optional modules, outside every check until added |
| `e2e/`, `test/` | Browser tests and test setup |
| `scripts/`, `cli/` | Checks, gates, installer and updater |
| `.agents/` | Project configuration, skills and agent instructions |
| `.context/` | Decisions, session log and product documents |
| `docs/` | Guides and runbooks |

## Updating from the original boilerplate

`bun run sync` brings the skills and tooling of the original into a project. Files this template changed are listed under `updater.protected_paths` in `.agents/project.yaml`, so a sync leaves them alone. Run it on a branch and finish with `bun run repo:check`. The first run applies every synced file, and it also updates the community skills installed for your user. `UPEX_TEMPLATE_REPO` points it at another source.

## Credit and license

Built from [`upex-galaxy/agentic-dev-boilerplate`](https://github.com/upex-galaxy/agentic-dev-boilerplate). MIT license: see [`LICENSE`](LICENSE).
