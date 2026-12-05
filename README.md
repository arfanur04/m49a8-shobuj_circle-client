# 🌿 Shobuj Circle

A community-driven social development events platform where neighbours can **create**, **join** and **track** service events such as cleanups, tree plantations and donation drives.

- **Live site:** <https://m49a8-shobuj-circle-client.vercel.app>
- **Client repository:** <https://github.com/arfanur04/m49a8-shobuj_circle-client>
- **Server repository:** <https://github.com/arfanur04/m49a8-shobuj_circle-server>

## ✨ Features

- **Create events** with a title, description, type, thumbnail, location and a future date.
- **Browse upcoming events** and open full event details without logging in. Past events are hidden from the list.
- **Join events** and see all your joined events sorted by date.
- **Manage your own events**: only the creator can update or delete them.
- **Secure authentication** with BetterAuth (email/password and Google) and JWT-protected APIs.
- **Persistent private routes**: reloading a protected page keeps you logged in.
- **Light and dark themes** across the whole site.
- **Profile management** to update your name and photo.
- **Loading skeletons** and toast messages for clear feedback.
- **Responsive design** for mobile, tablet and desktop.

## 🗺️ Pages

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home: banner, features, 6 upcoming events, gallery, newsletter | Public |
| `/events` | Upcoming events | Public |
| `/events/[id]` | Event details and join | Public (login needed to join) |
| `/login`, `/register` | Authentication | Public |
| `/create-event` | Create event | Private |
| `/manage-events` | Update or delete your events | Private |
| `/manage-events/[id]/edit` | Update form | Private |
| `/joined-events` | Joined events | Private |
| `/profile` | Update profile | Private |

## 🛠️ Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript
- **UI:** HeroUI v3, Tailwind CSS 4, next-themes, React Icons
- **Auth:** BetterAuth, MongoDB adapter, JWT
- **Backend:** Express.js and MongoDB ([server repository](https://github.com/arfanur04/m49a8-shobuj_circle-server))

## 🚀 Run Locally

**Requirements:** Node.js 20.19 or later, a MongoDB database and Google OAuth credentials.

```bash
git clone https://github.com/arfanur04/m49a8-shobuj_circle-client.git
cd m49a8-shobuj_circle-client
npm install
```

Create `.env.local` in the project root:

```env
BETTER_AUTH_SECRET=your_long_random_secret
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_DB_URL=your_mongodb_connection_string
BETTER_AUTH_GOOGLE_CLIENT_ID=your_google_client_id
BETTER_AUTH_GOOGLE_SECRET=your_google_client_secret
BETTER_AUTH_GITHUB_CLIENT_ID=your_github_client_id
BETTER_AUTH_GITHUB_SECRET=your_github_client_secret
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the [server](https://github.com/arfanur04/m49a8-shobuj_circle-server), then run:

```bash
npm run dev
```

Open <http://localhost:3000>.

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | Lint the code |

## 📁 Folder Structure

```
src/
├── app/          # pages, layouts and the auth API route
├── components/   # reusable UI components
├── lib/          # auth, API client, validation and hooks
├── types/        # shared types
└── proxy.ts      # redirects guests away from private routes
```

## ☁️ Deployment

1. Import the repository into Vercel and add the environment variables above.
2. Set `BETTER_AUTH_URL` to the live client URL and `NEXT_PUBLIC_API_URL` to the live server URL.
3. Set `CLIENT_URL` on the server to the live client URL.
4. In Google Cloud, add the redirect URI `<live-client-url>/api/auth/callback/google`.
