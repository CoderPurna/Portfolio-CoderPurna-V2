# CoderPurna Portfolio

The portfolio of [Purnabrata Dey](https://coderpurna.me), Full-Stack Engineer and creator of [CoderArena](https://coderarena.tech).

## Run locally

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm lint
```

The development server runs at http://localhost:1408. Copy `.env.example` to `.env.local` to configure deployment metadata, booking, contact details, analytics, or the visitor counter.

Profile information lives in `src/data/user.ts`. Experience, projects, skills, and social profiles live in `src/features/profile/data/`. Add published posts as MDX files in `src/content/blog/`.

## Credits

The portfolio layout is adapted from the [chanhdai.com open-source portfolio](https://github.com/ncdai/chanhdai.com). This repository also retains implementation from [codernandan.in](https://github.com/nandanNM/codernandan.in/tree/130be97), including its upstream credits and license. Oneko sprites come from [spicetify-oneko](https://github.com/kyrie25/spicetify-oneko).
