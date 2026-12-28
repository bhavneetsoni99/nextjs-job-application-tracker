This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Render

This app uses MongoDB and Better Auth, so configure both before starting the Render service.

1. Create a MongoDB database in MongoDB Atlas and allow network access from Render (`0.0.0.0/0`, or a static Render egress range).
2. Push this repository to GitHub or GitLab.
3. In Render, choose **New > Blueprint** and select the repository. Render reads `render.yaml`.
4. Enter the MongoDB connection string as `MONGODB_URI`.
5. After the first deployment, set `BETTER_AUTH_URL` to the service URL, for example `https://job-application-tracker.onrender.com`.
6. Redeploy the service.

For manual setup, use `npm ci && npm run build` as the build command and `npm start` as the start command. The service must run as a Node.js web service; Render supplies the `PORT` environment variable, and `next start` uses it automatically.
