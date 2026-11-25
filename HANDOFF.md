# Sheba website — project handoff

## Current project
Four perfumes: Intrigue, Dynasty, Intense, Enigma.
Style reference: https://potionparis.com/ (inspiration only).
Latest approved change: deep burgundy theme with antique gold accents, replacing green.
Live owner-private website: https://sheba-perfume-maison.coiledmeter16.chatgpt.site

## Implementation
Static website: plain HTML, CSS, JavaScript. No npm install or build required.
- dist/index.html: page structure and product dialogs.
- dist/style.css: responsive layout and theme. Main burgundy #4b1426, dark #290b16, gold #c7a76a.
- dist/app.js: product galleries, world tabs, scene-based finder, local saved favourites.
- dist/products.json: four product records and editorial descriptions.
- dist/assets/: 16 optimized WebP images from the user's supplied assets.

## Run locally
From this extracted project folder, run:
python3 -m http.server 4173 --directory dist
Then visit http://localhost:4173

## Current scope and limits
Galleries, finder, presentation tabs and favourites work. Favourites use the visitor browser's localStorage. No backend, customer accounts, cart or payment integration. Prices, sizes, fragrance notes, shipping policies and real contact details were not supplied. Do not invent these. Current descriptions describe the supplied campaign imagery, not verified scent compositions. Original full-resolution assets and videos are not included; bring the original Sheba folder if needed.

## Existing Sites hosting
.openai/hosting.json preserves the existing project identity. On the owning account, use Sites to fetch current access and obtain fresh repository credentials, open/sync source, package, and publish to the SAME project. Never create a replacement site just because credentials are missing. Never put tokens in files or commits.
Project ID: appgprj_6b035361a59c8191859087e469a465ed
Latest published source commit: cc91ca26ffeaf7ad6a73da18d5418490000b2e84
Hosting access belongs to the original account. Another account/tool may edit these source files, but may require separate authorization to publish to this existing private site. Do not assume transferring this ZIP transfers hosting access.
For any other static host, deploy the dist folder. .openai/hosting.json is only for the original Sites deployment.

## Suggested next steps
Get approved product facts, prices and selling currency; choose checkout platform; provide domain, business contact and shipping/return details. Preserve the approved burgundy-and-gold visual direction unless asked otherwise.

## Copy into a new coding chat
Continue the Sheba perfume website in the attached project ZIP. Read HANDOFF.md first and run the current site before changing it. Keep its burgundy-and-gold theme, all four products, supplied images and working interactions. Use this code as the starting point. Do not invent product facts or create a new hosted site without discussing the destination. My next change is: [describe your next request].
