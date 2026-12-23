# Dava Lane: demo pharmacy site

    npm install
    npm run dev        # http://localhost:3000

For a video, record the fast build: `npm run build && npm start`

## Edit

- Shop name, address, hours, WhatsApp number: `lib/shop.ts`
- Medicines, prices, stock: `data/medicines.json`
- Colours: top of `app/globals.css`
- Medicines per page: `PER_PAGE` in `lib/medicines.ts`
- Each section is its own file in `components/`, with its CSS beside it

## New or renamed medicine

The name is printed on the pack image, so render it again after changing the JSON:

    cd tools/pack-images
    npm install && npx playwright install chromium
    node render.mjs azithromycin     # ids containing this word
    node render.mjs                  # everything

The website does not need this folder to run.
