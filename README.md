# concepts.run

Umbrella hub for the **Concepts** interactive engineering learning network:

- **Robotics Concepts** — [roboticsconcepts.dev](https://roboticsconcepts.dev)
- **AI Concepts** — [aiconcepts.dev](https://aiconcepts.dev)
- **Agentic Concepts** — [agenticconcepts.dev](https://agenticconcepts.dev)

Built with Next.js 16, React 19, Tailwind CSS v4, and `@concepts-run/kit`.

## Local Development

Ensure `../concepts-kit` is built first (`cd ../concepts-kit && npm install && npm run build`), then:

```bash
npm install
npm run dev
```

## Static Export (GitHub Pages)

```bash
GITHUB_PAGES=true npm run build
```
