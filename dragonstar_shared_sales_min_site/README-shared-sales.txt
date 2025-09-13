
DragonStar — Shared Sales (Minimal)
1) Put these files in a GitHub repo.
2) Netlify: Add new site -> Import from Git -> select repo.
3) Site Settings -> Environment variables: add ADMIN_TOKEN = your strong secret.
4) Deploy. Visit /api/listings to check it's working.
5) Open the homepage -> Sales -> post an item. Open the site on your phone/incognito: you'll see the same listing.
Moderation: in browser console on your site, run window.DSTAR_ADMIN_TOKEN='YOUR_ADMIN_TOKEN'; then click Remove on a listing.
