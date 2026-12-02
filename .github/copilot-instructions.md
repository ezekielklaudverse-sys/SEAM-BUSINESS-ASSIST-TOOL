# BusinessAssist AI — workspace instructions

- Product: customer-support assistant for small businesses; Next.js App Router, TypeScript, Tailwind CSS, Docker, AWS.
- Keep AWS secrets server-side. Do not expose credentials in client bundles.
- AWS targets: Bedrock for chat, S3 for document storage, Cognito for authentication. Mark cloud features as unconfigured until credentials/resources are provided.
- Prefer accessible, responsive UI and typed server-side boundaries. Keep demo/mock behavior visibly identified.
- Verify changes with `npm run typecheck`, `npm run lint`, and `npm run build` when practical.

## Setup checklist

- [x] Requirements clarified: Dockerized Next.js/TypeScript with AWS service targets.
- [x] Project scaffolded in the workspace root.
- [x] MVP interface and server-side AWS integration boundaries implemented.
- [x] No extensions requested; none installed.
- [x] Typecheck, lint, and production build verification passed.
- [x] No launch task required; app has npm and Docker run scripts.
- [x] README and environment template added. Live Cognito onboarding, persistence, and AWS ingestion remain future implementation work.
