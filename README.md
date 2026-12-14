# Abbasi Furniture website

## Run
Needs Node.js 20 or newer.

    npm install
    npm run dev      # open http://localhost:3000

`npm run build` checks the production build. To publish, push to GitHub and import into Vercel.

## Before going live
1. `lib/site.js`: phone, WhatsApp, address, timings, minimum order, production time, delivery areas, sizes, materials.
2. Photos: put them in `public/photos/` and set each `img` in `lib/site.js`. For the home, showroom and about pages, add `src="/photos/x.jpg"` to the `<Photo>` tag.
3. `app/about/page.js`: your story and team names.
4. Confirm the service steps and catalogue set names are correct.

Forms open WhatsApp with the details filled in, so no server or database is needed.
