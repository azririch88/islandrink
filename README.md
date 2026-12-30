# Island Drink — Complete Cafe Cart Website

A responsive static website with 40 drink recipes:
- 10 coffee blends
- 15 alcohol-free mocktails
- 15 healthy fruit blends

## Files
- `index.html` — page structure and content
- `style.css` — responsive visual design
- `script.js` — menu filters, search, recipe modal and serving controls
- `drinks.json` — all 40 recipes and ingredients

## Preview locally
Because the page loads `drinks.json`, run it through a local web server rather than opening the HTML file directly.
- Python: run `python -m http.server 8000` in this folder, then visit `http://localhost:8000`.
- Or use the VS Code Live Server extension.

## Publish with GitHub Pages
1. Create a new repository on GitHub, e.g. `sip-and-spin-cafe`.
2. Upload all four website files to the repository root. Keep the filenames unchanged.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for the Pages deployment to finish. Your site address will be:
   `https://YOUR-GITHUB-USERNAME.github.io/sip-and-spin-cafe/`

## Customise before publishing
- Change the brand name `SIP & SPIN` in `index.html`.
- Change `hello@example.com` to your business email.
- Add your actual cart location, opening hours and social links.
- Add your real prices and product photos if desired.

## Important
This is a front-end menu/recipe showcase. It does not currently take orders, accept payments or store customer data. Ingredient amounts are starting recipes and should be tested and standardised for your serving cups and taste preferences. Check allergies and cross-contact, especially for milk, nuts, gluten and other allergens. Follow local food-safety requirements.
