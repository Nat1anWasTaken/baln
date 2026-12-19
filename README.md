<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->

[![CI][ci-shield]][ci-url]
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/Nat1anWasTaken/baln">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="frontend/public/icons/icon-light-256.png">
      <img src="frontend/public/icons/icon-dark-256.png" alt="Baln logo" width="80" height="80">
    </picture>
  </a>

  <h3 align="center">Baln</h3>

  <p align="center">
    A multi-user, double-entry personal finance ledger with a mobile-first web app, a REST API, and an MCP endpoint for AI clients.
    <br />
    <a href="#usage"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="#screenshots">View Screenshots</a>
    &middot;
    <a href="https://github.com/Nat1anWasTaken/baln/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/Nat1anWasTaken/baln/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#features">Features</a></li>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li>
      <a href="#usage">Usage</a>
      <ul>
        <li><a href="#screenshots">Screenshots</a></li>
        <li><a href="#api-and-authentication">API and authentication</a></li>
        <li><a href="#mcp-integration">MCP integration</a></li>
      </ul>
    </li>
    <li>
      <a href="#development">Development</a>
      <ul>
        <li><a href="#development-urls">Development URLs</a></li>
        <li><a href="#useful-commands">Useful commands</a></li>
        <li><a href="#verification">Verification</a></li>
      </ul>
    </li>
    <li><a href="#production-deployment">Production Deployment</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

[![Baln overview][product-screenshot]](#screenshots)

Baln is a multi-user personal finance ledger built around double-entry bookkeeping. Every transaction is recorded as a balanced set of postings between accounts, so balances, budgets, and reports always add up. Baln provides a mobile-first web application for accounts, transactions, balances, budgets, and reports, plus an API and an OAuth-protected MCP endpoint for scripts and AI clients.

### Features

- Double-entry ledger with balanced entries and postings
- Asset, liability, income, expense, and equity accounts
- Searchable and editable transactions with atomic writes
- Quick entry with an on-screen keypad for recording expenses on a phone
- Period summaries and monthly income/expense reports
- Flexible recurring budgets with account filters, rollover, and an overview carousel
- Installable progressive web app with offline read-only access
- Google OpenID Connect login with PKCE
- Short-lived access tokens, rotating refresh tokens, and personal API tokens
- OAuth 2.1 + PKCE for MCP clients such as ChatGPT and Gemini
- PostgreSQL migrations, health checks, OpenAPI documentation, and Docker deployment

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

- [![Rust][Rust-badge]][Rust-url]
- [![Axum][Axum-badge]][Axum-url]
- [![PostgreSQL][PostgreSQL-badge]][PostgreSQL-url]
- [![React][React-badge]][React-url]
- [![TypeScript][TypeScript-badge]][TypeScript-url]
- [![Vite][Vite-badge]][Vite-url]
- [![Tailwind CSS][Tailwind-badge]][Tailwind-url]
- [![shadcn/ui][shadcn-badge]][shadcn-url]
- [![Docker][Docker-badge]][Docker-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

Follow these steps to run Baln locally with a development PostgreSQL database.

### Prerequisites

- Docker with Compose support
- Rust 1.91 or newer, using the toolchain in [`backend/rust-toolchain.toml`](backend/rust-toolchain.toml)
- Node.js 24 and pnpm 10 for frontend development
- A Google OAuth client for local sign-in

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/Nat1anWasTaken/baln.git
   cd baln
   ```

2. Configure the backend

   ```bash
   cp backend/.env.example backend/.env
   ```

   Edit `backend/.env` and set:
   - `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
   - `JWT_SECRET` to a random value of at least 32 bytes

   The Google OAuth client must allow this redirect URI:

   ```text
   http://localhost:8080/api/v1/auth/google/callback
   ```

   The checked-in example uses the local PostgreSQL service and frontend URLs. Do not commit `.env` files or production secrets.

3. Optionally configure the frontend. It defaults to the local API URL, but you can make it explicit with:

   ```bash
   cp frontend/.env.example frontend/.env
   ```

   Set `VITE_API_BASE_URL` if the backend runs at a different address.

4. Start PostgreSQL and prepare the database

   ```bash
   docker compose up -d postgres

   cd backend
   cargo run --bin baln-migrate -- up
   cargo run --bin baln-admin -- user ensure \
     --email person@example.com \
     --name "Person"
   ```

   Only active, pre-provisioned users can sign in. Replace the example email with the Google account you will use.

5. Start the application. Run the backend and frontend in separate terminals:

   ```bash
   # Terminal 1
   cd backend
   cargo run --bin baln-backend
   ```

   ```bash
   # Terminal 2
   pnpm --dir frontend install --frozen-lockfile
   pnpm --dir frontend dev
   ```

6. Open [http://localhost:5173](http://localhost:5173) and sign in with the provisioned Google account.

For the same workflow through the repository Makefile, use `make dev` after configuring `backend/.env` and provisioning a user. It starts PostgreSQL, waits for readiness, installs frontend dependencies, applies migrations, and runs both application servers.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE EXAMPLES -->

## Usage

### Screenshots

The screenshots below use demo data. The web app adapts its layout to desktop and mobile screens.

**Overview**: current budgets, period income and expense, top spending categories, and the financial position.

![Overview on desktop](docs/images/overview-desktop.png)

**Transactions**: filter by account, budget, text, and date range.

![Transactions on desktop](docs/images/entries-desktop.png)

**Budget detail**: spending pace, the remaining balance trend, and a day-by-day breakdown.

![Budget detail on desktop](docs/images/budget-detail-desktop.png)

**Reports**: period totals and category breakdowns compared with a previous period.

![Reports on desktop](docs/images/reports-desktop.png)

**Mobile**: bottom navigation, a budget carousel, and quick entry with an on-screen keypad.

<table>
  <tr>
    <td width="25%"><img src="docs/images/overview-mobile.png" alt="Overview on mobile"></td>
    <td width="25%"><img src="docs/images/quick-entry-mobile.png" alt="Quick entry on mobile"></td>
    <td width="25%"><img src="docs/images/budgets-mobile.png" alt="Budgets on mobile"></td>
    <td width="25%"><img src="docs/images/reports-mobile.png" alt="Reports on mobile"></td>
  </tr>
  <tr>
    <td align="center">Overview</td>
    <td align="center">Quick entry</td>
    <td align="center">Budgets</td>
    <td align="center">Reports</td>
  </tr>
</table>

### API and authentication

The REST API is rooted at `/api/v1` and covers authentication, accounts, entries, balances, budgets, and reports. Swagger UI and the generated OpenAPI document are available from the [development URLs](#development-urls).

Browser sessions use Google OIDC, an in-memory access token, and an HTTP-only refresh cookie. Personal API tokens begin with `baln_pat_`; the plaintext token is shown only when it is created and can be revoked from the web application.

Example API request:

```bash
curl http://localhost:8080/api/v1/accounts \
  -H 'Authorization: Bearer baln_pat_<secret>'
```

### MCP integration

Connect an MCP client to the deployed Baln URL with `/mcp` appended. Local development uses `http://localhost:8080/mcp`.

Baln uses OAuth 2.1 + PKCE with dynamic client registration. Public clients can
register with `token_endpoint_auth_method=none`; confidential clients can use
`client_secret_basic` or `client_secret_post`. In accordance with RFC 7591, an
omitted token endpoint authentication method defaults to `client_secret_basic`.
For Google Account Linking callback URLs, Baln instead selects
`client_secret_post` to match Gemini Spark's token exchange profile.

Resource scopes are:

```text
ledger:read ledger:write ledger:delete
```

The authorization server also accepts the optional `offline_access` scope for
OIDC-style clients, but refresh tokens do not depend on clients requesting it.

When writing entries, use positive movements from one account to another:

```json
{
  "operation_key": "9b6cc2cc-1173-4dab-8f1d-2e456d698b98",
  "entries": [
    {
      "description": "Lunch",
      "movements": [
        {
          "from_account_key": "asset.cash",
          "to_account_key": "expense.restaurant",
          "amount_minor": 320
        }
      ]
    }
  ]
}
```

Use a new UUID `operation_key` for each distinct create operation and reuse it
only when retrying that operation. `create_entries`, `update_entries`, and
`delete_entries` support atomic batches of up to 100 entries and are used even
for a one-entry batch.

_For deeper backend, frontend, and data-model details, see [`backend/README.md`](backend/README.md), [`frontend/README.md`](frontend/README.md), and [`backend/data-specification.md`](backend/data-specification.md)._

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- DEVELOPMENT -->

## Development

### Development URLs

| Service      | URL                                                                              |
| ------------ | -------------------------------------------------------------------------------- |
| Web app      | [http://localhost:5173](http://localhost:5173)                                   |
| REST API     | [http://localhost:8080/api/v1](http://localhost:8080/api/v1)                     |
| Swagger UI   | [http://localhost:8080/api/docs](http://localhost:8080/api/docs)                 |
| OpenAPI JSON | [http://localhost:8080/api/openapi.json](http://localhost:8080/api/openapi.json) |
| Liveness     | [http://localhost:8080/health/live](http://localhost:8080/health/live)           |
| Readiness    | [http://localhost:8080/health/ready](http://localhost:8080/health/ready)         |
| MCP endpoint | [http://localhost:8080/mcp](http://localhost:8080/mcp)                           |

The MCP OAuth discovery endpoints are available at:

```text
http://localhost:8080/.well-known/oauth-protected-resource/mcp
http://localhost:8080/.well-known/oauth-authorization-server
```

### Useful commands

From the repository root:

```bash
make dev       # Start PostgreSQL, migrate, and run backend + frontend
make db        # Start the local PostgreSQL service
make migrate   # Apply pending migrations
make down      # Stop local Docker Compose services
```

Backend commands, run from `backend/`:

```bash
cargo run --bin baln-migrate -- info
cargo run --bin baln-migrate -- up
cargo run --bin baln-migrate -- down

cargo run --bin baln-admin -- user list
cargo run --bin baln-admin -- user enable --email person@example.com
cargo run --bin baln-admin -- user disable --email person@example.com
cargo run --bin baln-admin -- user revoke-sessions --email person@example.com
```

Frontend commands, run from `frontend/` or prefix them with `pnpm --dir frontend`:

```bash
pnpm dev
pnpm typecheck
pnpm lint
pnpm test
pnpm test:e2e
pnpm build
pnpm format:check
```

### Verification

The backend integration tests use PostgreSQL and may create temporary test databases. With the development Compose service running:

```bash
cd backend
DATABASE_URL=postgres://baln:baln_dev@localhost:5432/baln cargo fmt --all -- --check
DATABASE_URL=postgres://baln:baln_dev@localhost:5432/baln cargo clippy --all-targets -- -D warnings
DATABASE_URL=postgres://baln:baln_dev@localhost:5432/baln cargo test --all-targets
```

The frontend test suite uses Vitest and MSW. The Playwright smoke tests mock the API, so they do not require a running backend:

```bash
pnpm --dir frontend test
pnpm --dir frontend test:e2e
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- PRODUCTION DEPLOYMENT -->

## Production Deployment

The production Compose file builds the backend and frontend images, runs PostgreSQL and migrations, and provisions the initial user:

```bash
# Create a deployment-specific .env file in the repository root first.
docker compose -f compose.prod.yaml up -d --build
```

Create a root `.env` file with these required variables:

```text
POSTGRES_PASSWORD=replace-me
GOOGLE_CLIENT_ID=replace-me
GOOGLE_CLIENT_SECRET=replace-me
JWT_SECRET=replace-with-at-least-32-random-bytes
INITIAL_USER_EMAIL=person@example.com
INITIAL_USER_NAME=Person
```

Also update `PUBLIC_BASE_URL`, `FRONTEND_ORIGIN`, `GOOGLE_REDIRECT_URL`, and `FRONTEND_AUTH_CALLBACK_URL` for the public HTTPS origin. Put a TLS reverse proxy in front of the frontend container.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->

## Roadmap

See the [open issues](https://github.com/Nat1anWasTaken/baln/issues) for a full list of proposed features (and known issues).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTRIBUTING -->

## Contributing

Contributions are welcome. If you have a suggestion that would make Baln better, please fork the repository and create a pull request. You can also open an issue with the tag "enhancement".

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feat/amazing-feature`)
3. Commit your Changes (`git commit -m 'feat: add some amazing feature'`)
4. Push to the Branch (`git push origin feat/amazing-feature`)
5. Open a Pull Request

Before opening a pull request, run the checks in [Verification](#verification). CI runs the same formatting, type, lint, unit, and browser checks.

### Top contributors:

<a href="https://github.com/Nat1anWasTaken/baln/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Nat1anWasTaken/baln" alt="contrib.rocks image" />
</a>

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- LICENSE -->

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- CONTACT -->

## Contact

Nat1anWasTaken - [@Nat1anWasTaken](https://github.com/Nat1anWasTaken)

Project Link: [https://github.com/Nat1anWasTaken/baln](https://github.com/Nat1anWasTaken/baln)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->

## Acknowledgments

- [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
- [shadcn/ui](https://ui.shadcn.com) and [Radix UI](https://www.radix-ui.com)
- [TanStack Query](https://tanstack.com/query)
- [Recharts](https://recharts.org)
- [Lucide](https://lucide.dev)
- [Motion](https://motion.dev)
- [SQLx](https://github.com/launchbadge/sqlx)
- [rmcp](https://github.com/modelcontextprotocol/rust-sdk)
- [utoipa](https://github.com/juhaku/utoipa)
- [Img Shields](https://shields.io)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[ci-shield]: https://img.shields.io/github/actions/workflow/status/Nat1anWasTaken/baln/ci.yml?branch=main&style=for-the-badge&label=CI
[ci-url]: https://github.com/Nat1anWasTaken/baln/actions/workflows/ci.yml
[contributors-shield]: https://img.shields.io/github/contributors/Nat1anWasTaken/baln.svg?style=for-the-badge
[contributors-url]: https://github.com/Nat1anWasTaken/baln/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/Nat1anWasTaken/baln.svg?style=for-the-badge
[forks-url]: https://github.com/Nat1anWasTaken/baln/network/members
[stars-shield]: https://img.shields.io/github/stars/Nat1anWasTaken/baln.svg?style=for-the-badge
[stars-url]: https://github.com/Nat1anWasTaken/baln/stargazers
[issues-shield]: https://img.shields.io/github/issues/Nat1anWasTaken/baln.svg?style=for-the-badge
[issues-url]: https://github.com/Nat1anWasTaken/baln/issues
[license-shield]: https://img.shields.io/github/license/Nat1anWasTaken/baln.svg?style=for-the-badge
[license-url]: https://github.com/Nat1anWasTaken/baln/blob/main/LICENSE
[product-screenshot]: docs/images/overview-desktop.png
[Rust-badge]: https://img.shields.io/badge/Rust-000000?style=for-the-badge&logo=rust&logoColor=white
[Rust-url]: https://www.rust-lang.org/
[Axum-badge]: https://img.shields.io/badge/Axum-000000?style=for-the-badge&logo=rust&logoColor=white
[Axum-url]: https://github.com/tokio-rs/axum
[PostgreSQL-badge]: https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white
[PostgreSQL-url]: https://www.postgresql.org/
[React-badge]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[TypeScript-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[Vite-badge]: https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white
[Vite-url]: https://vite.dev/
[Tailwind-badge]: https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[shadcn-badge]: https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white
[shadcn-url]: https://ui.shadcn.com/
[Docker-badge]: https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white
[Docker-url]: https://www.docker.com/
