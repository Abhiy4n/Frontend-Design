# Paruhang Nursery storefront demo

A responsive React and Vite design demo for a plant nursery. It combines a calm, editorial storefront with quick actions on product cards.

## Pages

- Home: hero, featured plants, nursery story, and contact invitation
- Shop: plant filters and product cards with save, add to bag, and detail actions
- Product detail: care facts, quantity, wishlist, bag, and related plants
- Contact: details and a demo form
- Shared footer and responsive navigation

The plant photography in `public/images/` was generated for this demo. Product names, prices, care notes, and contact details are sample content and should be confirmed before launch. The bag and wishlist use in-memory state; checkout and form delivery are not connected.

The typography uses Fraunces and Outfit as open-licensed substitutes for Bloomscape’s licensed Nib and Raisonné typefaces. The rounded navigation restores the earlier Paruhang wordmark design. Nursery photos can replace the demo images when selected assets are available.

## Run

```bash
npm install
npm run dev
```

`npm run build` creates the production bundle. The earlier brand concepts remain in [design/](design/README.md).
