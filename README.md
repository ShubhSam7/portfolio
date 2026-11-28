This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Portfolio game

On a viewport at least **1440px wide and 640px high**, the **Play** button sits in the left screen margin and a pixel hand sits in the right margin. Play slides three gesture choices in from the left and the computer's hand in from the right. Click a hand or press **1**, **2**, or **3**; each reveal automatically returns to the next round. Scores continue without a match limit and persist in the current browser tab's session. **Esc** closes the game, and **Reset score** starts fresh. Closing or resizing below the minimum cancels an unfinished round. The portfolio remains scrollable throughout; motion follows the visitor's reduced-motion preference.

Run the rules and match-state checks with `npm run test:game`. The game runs entirely in the browser without an external service.

## Getting Started

Mouse-wheel and trackpad scrolling use Lenis with a gentle easing tail (`lerp: 0.085`). Section links and Back to top use the same scrolling instance. Touch and nested fields keep native scrolling, and reduced-motion preferences disable the smoothing automatically.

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

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
