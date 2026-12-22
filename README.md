<div align="center">

<img src="docs/banner.svg" alt="Truvend" width="100%" />

**Buy from strangers without getting scammed: payments are held in escrow, and every listing shows a fraud-risk level before you pay.**

<p>
  <img src="https://img.shields.io/badge/status-in%20progress-f59e0b?style=for-the-badge" alt="Status: in progress" />
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

</div>

> [!NOTE]
> **🚧 Work in progress.** This repo is the frontend architecture for Truvend. The core patterns, types, mock data and page routes are in place; the homepage, live listings and the backend API (`NEXT_PUBLIC_API_URL`) are still being built.

## The problem

Online marketplaces in Nigeria run on trust that often isn't there. Buyers pay first and hope the item arrives; sellers ship first and hope they get paid. Scam listings look the same as honest ones.

## The idea

- **Escrow by default:** the buyer's money is held until they confirm delivery, and either side can open a dispute.
- **Risk you can see:** each listing carries a 0–100 risk score with a plain-language explanation (e.g. *"Seller has 11 completed orders and no warning signs found"*).
- **Risk changes the UI:** a clear listing shows a small badge; a high-risk listing blocks checkout behind a warning modal.

| Risk level | How it's shown | Blocks checkout? |
|---|---|---|
| `clear` | Badge | No |
| `caution` | Badge with popover | No |
| `suspicious` | Banner | No |
| `high_risk` | Blocking modal | **Yes** |

## Architecture

The frontend is deliberately organised around classic design patterns, so each concern lives in one place and can be swapped or tested on its own.

| Pattern | Where | What it does here |
|---|---|---|
| **Strategy** | `src/strategies/` | Maps a risk level to how it's displayed and whether checkout is blocked; swappable search modes |
| **State** | `src/state/` | One handler per order status, saying what the user can do (confirm delivery, dispute) |
| **Command** | `src/commands/` | Checkout, dispatch, confirm delivery and report-listing as discrete actions |
| **Chain of Responsibility** | `src/chain/` | Request pipeline: auth → validation → request → error handling |
| **Observer / Singleton** | `src/observers/` | A single `EventBus` that listing and order observers subscribe to |
| **Decorator** | `src/decorators/` | `withRetry`, logging and auth wrappers around API calls |
| **Adapter** | `src/adapters/` | Converts API responses into the app's `Listing` and `Order` types |
| **Builder / Factory** | `src/builders/`, `src/factories/` | Build listings, orders and risk badges consistently |
| **Mediator** | `src/mediator/` | Coordinates marketplace and seller interactions |
| **Proxy** | `src/proxy/` | API and auth proxies in front of the services |

### Order lifecycle

```mermaid
stateDiagram-v2
    [*] --> pending
    pending --> paid
    paid --> in_escrow
    in_escrow --> dispatched
    dispatched --> delivered
    delivered --> completed
    paid --> disputed
    in_escrow --> disputed
    dispatched --> disputed
    pending --> cancelled
    completed --> [*]
```

Disputes can be opened while an order is `paid`, `in_escrow` or `dispatched`, matching the `canDispute` flag on each state handler.

## Project structure

```
src/
  app/            routes: login, signup, listings, create listing, listing detail, orders, seller
  components/     common UI, layout, listing cards, risk badge and modal, order status
  strategies/     state/  commands/  chain/  observers/  decorators/
  adapters/       builders/  factories/  mediator/  proxy/
  services/api/   typed API clients (auth, listings, orders, seller)
  types/          Listing, Order and risk types
  mocks/          sample listings and orders
```

## Run locally

```bash
git clone https://github.com/oyedelemartins480-lab/marketplace-app.git
cd marketplace-app
npm install
```

Create `.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_API_URL=http://localhost:4000
```

```bash
npm run dev
```

## Roadmap

- [x] Domain types, mock data and page routes
- [x] Pattern-based architecture (strategy, state, command, chain, observer, decorator…)
- [ ] Homepage and listing UI wired to real data
- [ ] Backend API: listings, orders, escrow
- [ ] Fraud risk service (`src/services/fraud`) and checkout facade (`src/services/payment`)
- [ ] Repositories backed by Supabase
- [ ] Tests for risk strategies and order states

## Contributing

1. Create a branch from `main` (for example `feat/risk-tests`).
2. Make your change and run `npm run lint`.
3. Open a pull request describing what changed and why. Credit anyone who helped with a `Co-authored-by:` line in the commit message.

---

<div align="center">

Built by **[Martins Oyedele](https://github.com/oyedelemartins480-lab)** · Lagos, Nigeria

<img src="docs/footer.svg" width="100%" alt="" />

</div>
