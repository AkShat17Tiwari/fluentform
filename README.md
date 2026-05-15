# FluentForm — AI Pronunciation Coach

<div align="center">

**Enterprise-grade Turborepo monorepo for AI-powered pronunciation coaching.**

[![Turborepo](https://img.shields.io/badge/Turborepo-EF4444?logo=turborepo&logoColor=white)](https://turbo.build)
[![pnpm](https://img.shields.io/badge/pnpm-F69220?logo=pnpm&logoColor=white)](https://pnpm.io)
[![Next.js](https://img.shields.io/badge/Next.js_15-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)

</div>

---

## Architecture

```
┌────────────────────────────────────────────────────────┐
│                     APPS LAYER                         │
│  ┌─────────┐   ┌─────────┐   ┌─────────┐             │
│  │apps/web │   │apps/admin│   │apps/    │             │
│  │Next.js  │   │Next.js   │   │mobile   │             │
│  │:3000    │   │:3002     │   │RN       │             │
│  └────┬────┘   └────┬────┘   └────┬────┘             │
├───────┼──────────────┼────────────┼────────────────────┤
│       │      SERVICES LAYER       │                    │
│       ▼                           ▼                    │
│  ┌─────────┐  ┌────────┐  ┌───────────┐  ┌─────────┐ │
│  │gateway  │→ │auth    │  │pronun-    │  │speech   │ │
│  │:3001    │  │:4001   │  │ciation    │  │:4003    │ │
│  │         │  │        │  │:4002      │  │         │ │
│  └─────────┘  └────────┘  └───────────┘  └─────────┘ │
│       │                                    ┌─────────┐ │
│       └────────────────────────────────→   │analytics│ │
│                                            │:4004    │ │
│                                            └─────────┘ │
├────────────────────────────────────────────────────────┤
│                  PACKAGES LAYER                        │
│  ┌────┐ ┌─────┐ ┌─────┐ ┌──────┐ ┌────────────────┐  │
│  │ ui │ │types│ │utils│ │logger│ │config-ts/eslint│  │
│  └────┘ └─────┘ └─────┘ └──────┘ └────────────────┘  │
├────────────────────────────────────────────────────────┤
│                  CONTRACTS LAYER                       │
│  ┌──────────────────┐  ┌──────────────────┐           │
│  │  contracts/api   │  │ contracts/events │           │
│  │  (DTOs, Schemas) │  │  (Event Payloads)│           │
│  └──────────────────┘  └──────────────────┘           │
└────────────────────────────────────────────────────────┘
```

## Quick Start

```bash
# Install dependencies
npx pnpm@9 install

# Run the web frontend
npx pnpm@9 --filter @fluentform/web dev

# Run all services in parallel
npx pnpm@9 run dev
```

## Folder Structure

```
fluentform/
├── apps/
│   ├── web/              # Next.js 15 — main frontend
│   ├── admin/            # Next.js 15 — admin dashboard
│   └── mobile/           # React Native (placeholder)
├── services/
│   ├── gateway/          # Express API gateway (auth, proxy, rate limiting)
│   ├── auth/             # Auth service (JWT, bcrypt, user CRUD)
│   ├── pronunciation/    # Pronunciation engine (REST + WebSocket)
│   ├── speech/           # Speech-to-text / text-to-speech
│   └── analytics/        # Dashboard stats, leaderboards
├── packages/
│   ├── ui/               # Shared React components (Button, Card, Input, Badge)
│   ├── types/            # Shared TypeScript types
│   ├── utils/            # Shared utility functions
│   ├── logger/           # Centralized JSON logger
│   ├── config-typescript/# Reusable tsconfig presets (base, nextjs, node, library)
│   └── config-eslint/    # Reusable ESLint configs
├── contracts/
│   ├── api/              # API contract types (DTOs, request/response schemas)
│   └── events/           # Event payloads for async communication
├── infrastructure/
│   ├── docker/           # Dockerfiles (Dockerfile.node, Dockerfile.web)
│   ├── k8s/              # Kubernetes manifests
│   └── terraform/        # IaC definitions
├── .github/workflows/    # CI/CD (lint → test → build)
├── docker-compose.yml    # Full-stack orchestration
├── turbo.json            # Turborepo pipeline config
├── pnpm-workspace.yaml   # pnpm workspace config
└── .env.example          # Environment variable template
```

## Tooling

| Tool | Purpose |
|------|---------|
| **Turborepo** | Build caching + parallel task execution |
| **pnpm** | Fast, strict dependency resolution |
| **Husky** | Git hooks (pre-commit, commit-msg) |
| **lint-staged** | Run linters on staged files only |
| **commitlint** | Enforce conventional commits |
| **Prettier** | Code formatting |
| **ESLint** | Shared linting config |

## Engineering Rules

- **Contract-first:** All cross-service types live in `contracts/`
- **No circular deps:** Dependency flow: `contracts → packages → services → apps`
- **Isolated features:** Each feature has `controller/service/repository/validator/types/tests`
- **Extend, don't modify:** New features extend the system via new modules
- **API versioning:** All routes prefixed with `/api/v1/`

## License

MIT
