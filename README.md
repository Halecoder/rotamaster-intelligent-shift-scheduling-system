# Cloudflare Workers React Template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Halecoder/rotamaster-intelligent-shift-scheduling-system)

A production-ready full-stack starter template for Cloudflare Workers. Features a powerful backend with Hono API routing and Durable Objects for stateful storage, paired with a modern React frontend built on Vite, TypeScript, Tailwind CSS, and shadcn/ui.

## ✨ Key Features

- **Full-Stack TypeScript**: End-to-end type safety across frontend and backend.
- **Cloudflare Durable Objects**: Built-in stateful storage with counter and demo item management.
- **Hono API**: Fast, lightweight routing with CORS and logging middleware.
- **React 18 + Vite**: Lightning-fast development and builds with hot module replacement.
- **shadcn/ui**: Beautiful, customizable UI components with Tailwind CSS.
- **Advanced Styling**: Tailwind with custom design system, dark mode, animations, and gradients.
- **State Management**: TanStack Query for data fetching, Zustand for client state.
- **Error Handling**: Global error boundaries and client error reporting to the Worker.
- **Sidebar Layout**: Optional responsive sidebar with collapsible mobile support.
- **Production Optimized**: Tree-shaking, code-splitting, and Cloudflare-specific bundling.

## 🛠️ Tech Stack

| Category | Technologies |
|----------|--------------|
| **Backend** | Cloudflare Workers, Hono, Durable Objects |
| **Frontend** | React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui |
| **Data/UI** | TanStack Query, React Router, Lucide Icons, Sonner (Toasts) |
| **State/UI** | Zustand, Framer Motion, Radix UI Primitives |
| **Dev Tools** | Bun, Wrangler, ESLint, Prettier |
| **Other** | Immer, Zod, UUID, Recharts |

## 🚀 Quick Start

1. **Clone and Install**:
   ```bash
   git clone <your-repo-url>
   cd rota-master-otyejaaplwo8kvryuicz0
   bun install
   ```

2. **Generate Types** (Cloudflare bindings):
   ```bash
   bun run cf-typegen
   ```

3. **Development**:
   ```bash
   bun run dev
   ```
   - Frontend: `http://localhost:3000`
   - API: `http://localhost:3000/api/health`

4. **Build & Preview**:
   ```bash
   bun run build
   bun run preview
   ```

## 💻 Development Workflow

- **Frontend**: Edit files in `src/`. Uses Vite HMR for instant updates.
- **Backend**: Add custom API routes in `worker/userRoutes.ts`. Core logic stays untouched.
- **Durable Objects**: Extend storage methods in `worker/durableObject.ts`.
- **Shared Types**: Define types in `shared/` for cross-boundary safety.
- **UI Components**: Use or extend shadcn/ui components in `src/components/ui/`.
- **Theme**: Toggle light/dark mode via `ThemeToggle` component.
- **Linting**: `bun run lint`

**Pro Tips**:
- Restart dev server after Worker changes.
- Use `console.log` in Worker for real-time logs.
- Test API endpoints with `curl http://localhost:8787/api/demo`.

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/test` | Simple test |
| GET/POST | `/api/counter` | Get/increment counter (Durable Object) |
| GET/POST/PUT/DELETE | `/api/demo` | CRUD demo items (Durable Object) |
| POST | `/api/client-errors` | Report frontend errors |

Example:
```bash
curl http://localhost:8787/api/demo
```

## 🚀 Deployment

Deploy to Cloudflare Workers with a single command:

```bash
bun run deploy
```

- Configured via `wrangler.jsonc`.
- Assets served as SPA (single-page application).
- Automatic Durable Object migrations.
- Observability enabled.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Halecoder/rotamaster-intelligent-shift-scheduling-system)

**Custom Domain**:
```bash
wrangler deploy --var CLOUDFLARE_ACCOUNT_ID:your-account-id
npx wrangler pages publish dist --project-name=your-project
```

## 📚 Project Structure

```
├── shared/          # Shared types & mock data
├── src/             # React frontend (Vite)
│   ├── components/  # UI components & shadcn/ui
│   ├── hooks/       # Custom React hooks
│   └── pages/       # Page components
├── worker/          # Cloudflare Worker backend
│   ├── index.ts     # Main entry (DO NOT EDIT)
│   ├── userRoutes.ts # Add your routes here
│   └── durableObject.ts # Storage logic
├── public/          # Static assets
└── wrangler.jsonc   # Worker config
```

## 🤝 Contributing

1. Fork the repo.
2. Create a feature branch (`bun run dev`).
3. Commit changes (`bun run lint`).
4. Open a PR.

## 🔒 License

MIT License. See [LICENSE](LICENSE) for details.

## 🙌 Support

- Found an issue? [Open an issue](https://github.com/your-repo/issues).
- Questions? Check the [Cloudflare Workers docs](https://developers.cloudflare.com/workers/).

Built with ❤️ for Cloudflare Workers.