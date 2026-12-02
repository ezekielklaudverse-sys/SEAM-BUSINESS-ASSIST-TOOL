# BusinessAssist AI

BusinessAssist AI is a responsive MVP workspace for a small-business customer support assistant. It includes a dashboard, sample salon profile, knowledge-base management, assistant preview, profile editing, and settings. The sample interface is clearly demo data; business edits and document names currently live only in browser memory and are not persisted.

## Run locally

Requirements: Node.js 22+ and npm.

1. Install packages with `npm install`.
2. Copy `.env.example` to `.env.local` if configuring AWS. The app can run in demo mode without AWS credentials.
3. Start the development server with `npm run dev` and open `http://localhost:3000`.
4. Check the project with `npm run typecheck`, `npm run lint`, and `npm run build`.

## Run with Docker

Set up `.env.local` if needed, then use `docker compose up --build`. The app listens on port 3000.

## AWS integration status

Server-side integration boundaries are included, but the AWS services are not configured by this repository. Use a least-privilege AWS role or local AWS profile; do not put credentials in the browser or commit them.

The intended deployment region is **Europe (Stockholm), `eu-north-1`**. Keep the app and AWS resources in that region unless you explicitly choose otherwise. An AWS CLI sign-in URL may mention a different region because that is the authentication service endpoint; it does not change the app deployment region.

- **Amazon Bedrock Knowledge Bases:** Set `BEDROCK_KNOWLEDGE_BASE_ID`, `BEDROCK_MODEL_ARN`, and `AWS_REGION`. The chat route uses RetrieveAndGenerate and filters retrieval by the authenticated Cognito subject (`tenant_id`). Configure the KB data source to index this metadata and validate that the filter matches your data-source metadata format.
- **Amazon S3:** Set `DOCUMENTS_BUCKET`. The upload URL route issues short-lived, encrypted, tenant-prefixed PUT URLs plus a Bedrock metadata sidecar. Configure bucket CORS for your app origin, block public access, enable suitable lifecycle/retention policies, and scope IAM access narrowly. The browser demo currently does not complete an AWS upload flow.
- **Amazon Cognito:** Set `COGNITO_USER_POOL_ID` and `COGNITO_CLIENT_ID`. Cloud API routes require a valid Cognito ID token in an `Authorization: Bearer …` header. The dashboard does not yet include sign-up/sign-in, token acquisition/refresh, or per-user business data persistence; those are required before using this as a multi-user production service.
- The API can return sample answers when Bedrock is not configured and `DEMO_MODE` is not `false`. Demo content is illustrative, not connected to uploaded documents.

Before production, add authenticated onboarding and session management, durable business/profile/document records, ingestion and Bedrock data-source synchronization, authorization tests, observability, and AWS infrastructure provisioning. Do not treat the sample salon content as real business policy or pricing.

## Main interactions

- Use the left navigation to switch between overview, knowledge base, assistant preview, business profile, and settings.
- The overview chat calls the local `/api/chat` route; without AWS configuration it returns an explicitly demo-mode sample answer.
- Add sample files in Knowledge base to explore the UI. Their names are not uploaded or persisted in demo mode.
- Edit the profile and assistant settings to see the form interactions; demo changes are not persisted across refreshes.
