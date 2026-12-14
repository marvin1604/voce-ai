# Voce AI

**Customer feedback intelligence — interactive portfolio demo**

Voce AI demonstrates how a restaurant could explore customer feedback, identify recurring topics and turn individual reviews into actionable insights. The interface is in Italian and works on desktop and mobile.

[View the current deployed demo](https://voce-ai-one.vercel.app/) · [Implementation plan](docs/plan-demo-portafolio.md)

## Try the demo

- Explore the overview, reviews, topics and sample insights for **Pasticceria Aurora**, a fictional business. Its reviews, classifications and insights are example data bundled with the application.
- Select **Prova l’analisi**, write a review and choose one to five stars. When Gemini is configured and enabled, the application sends the text to Gemini and displays a live analysis. The result is not added to the shared sample data.
- Public AI analysis is disabled by default; the currently deployed demo may not yet include or enable the latest local changes.

Do not submit personal or sensitive information. The text is sent to Google Gemini to perform the analysis.

## Run locally

Requirements: Node.js and npm. The interactive dashboard uses local example data and does not require a database. Gemini requires an API key to run live analysis.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Add a `.env.local` file with the following to enable the live analysis locally:

```env
GEMINI_API_KEY=your_key_here
```

Never commit the key. `GEMINI_MODEL` can optionally override the default model configured in `src/lib/gemini.ts`. Prisma's configuration may also require `DATABASE_URL` during database-specific commands. The old CSV/database workflow is separate from the public demo.

Run the project checks with:

```bash
npm run lint
npm test
npm run build
```

## Production configuration

The public demo reads the bundled dataset; it does not require PostgreSQL. To enable the analysis endpoint on a production deployment, set `GEMINI_API_KEY` and `ENABLE_PUBLIC_DEMO_ANALYSIS=true` as **server-side** environment variables. Leave the latter unset or `false` to disable public analysis. Do not prefix the API key with `NEXT_PUBLIC_`.

Before enabling it, verify the Google project’s billing tier and quotas and review any platform protections available for the API endpoint. The app relies on Gemini's project quotas: it does **not** implement its own shared daily limit or per-visitor rate limit. A visitor can exhaust the shared quota, making analysis temporarily unavailable to others. If billing is enabled on the Google project, provider usage may incur charges. The application handles provider quota errors with a message, but cannot independently guarantee a spending cap.

The legacy import, database overview, review listing and saved-review analysis endpoints are disabled in production. The legacy database workflow uses a fixed organization and is not an authenticated multi-tenant system.

## Architecture and limitations

- **Next.js, React and TypeScript** provide the application and server routes; **Tailwind CSS** provides styling.
- Example reviews are bundled as JSON; dashboard figures are derived from sample data. The example insight narratives and suggested responses are illustrative, not live model outputs.
- **Google Gemini** analyzes text submitted through the interactive form; the API key stays on the server.
- Prisma, PostgreSQL and CSV import code remain for the previous prototype but are not required for the portfolio demo.
- There is no authentication, external review synchronization, automatic publishing or persistent review history in the demo.

## Author

**Walter Rodriguez** · [Portfolio](https://marvin1604-portafolio.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/walter-rodriguez-sanchez/) · [GitHub](https://github.com/marvin1604)
