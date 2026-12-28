# Job Application Tracker

A full-stack job search organizer built with Next.js. It helps users keep applications, interviews, offers, and rejections organized in one visual Kanban board.

## Features

- Email and password authentication
- A personal board created automatically for each user
- A Kanban workflow with **Wish List**, **Applied**, **Interviewing**, **Offer**, and **Rejected** stages
- Drag-and-drop cards to move applications between stages or reorder them
- Job application details, including:
  - Company
  - Position
  - Location
  - Salary
  - Job URL
  - Tags
  - Notes
  - Description
- Edit and delete application cards
- MongoDB-backed persistence
- Responsive Next.js interface

## Tech Stack

- [Next.js 16](https://nextjs.org/) with the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [MongoDB](https://www.mongodb.com/) and [Mongoose](https://mongoosejs.com/)
- [Better Auth](https://www.better-auth.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [dnd-kit](https://dndkit.com/) for drag-and-drop interactions
- [Zod](https://zod.dev/) for form validation

## How It Works

When a user signs up, Better Auth creates their account and a database hook initializes a board named **Job Hunt**. The board starts with five default columns and stores the columns and applications as separate MongoDB documents.

The dashboard loads the user's board and populates its columns and job applications. A drag-and-drop context lets users move cards between columns or change their position within a column. Server actions persist each change and revalidate the dashboard.

## Getting Started

### Prerequisites

- Node.js 22 or newer
- npm
- A MongoDB database, such as MongoDB Atlas

### Installation

1. Clone the repository:

```bash
git clone https://github.com/bhavneetsoni99/nextjs-job-application-tracker.git
cd nextjs-job-application-tracker
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env.local` in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
BETTER_AUTH_SECRET=your_secure_random_secret
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
```

Generate a secure authentication secret with:

```bash
openssl rand -base64 32
```

4. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run seed:jobs` | Run the job data seed script |

## Project Structure

```text
app/                  Next.js App Router pages and API routes
components/           Kanban board and reusable UI components
lib/actions/          Server actions for job application updates
lib/auth/             Better Auth configuration and client
lib/models/           Mongoose schemas and shared model types
lib/hooks/            Board state and drag-and-drop state helpers
scripts/              Data and maintenance scripts
public/               Static assets
```

## Deploying to Render

The repository includes a Render Blueprint at [`render.yaml`](./render.yaml).

1. Create a MongoDB Atlas database and allow network access from your Render service.
2. Push the repository to GitHub or GitLab.
3. In Render, choose **New > Blueprint** and select the repository.
4. Enter `MONGODB_URI` when prompted.
5. Render generates `BETTER_AUTH_SECRET`.
6. After the first deployment, set `BETTER_AUTH_URL` and `NEXT_PUBLIC_BETTER_AUTH_URL` to the public Render URL, for example:

```env
BETTER_AUTH_URL=https://your-service.onrender.com
NEXT_PUBLIC_BETTER_AUTH_URL=https://your-service.onrender.com
```

7. Redeploy the service.

Manual Render settings:

- Build command: `npm ci && npm run build`
- Start command: `npm start`
- Runtime: Node
- Health check path: `/`

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB database connection string |
| `BETTER_AUTH_SECRET` | Yes | Secret used to sign authentication values |
| `BETTER_AUTH_URL` | Yes | Public server URL used by Better Auth |
| `NEXT_PUBLIC_BETTER_AUTH_URL` | Yes | Public URL used by the browser authentication client |
