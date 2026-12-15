# Paruhang navigation and logo study

A React design preview of a navigation bar based on the structure of [New Sunflower Nursery](https://newsunflowernursery.com.np/). It keeps the rounded translucent desktop bar, centered links, bright green action, and full-screen mobile menu. The bar intentionally has no logo. The page also displays a new playful Paruhang wordmark and the earlier heritage seal.

## Run

```bash
npm install
npm run dev
```

`npm run build` creates a production bundle. Design files and exported previews are under [`design/`](design/README.md).

This is a design preview, not a connected nursery website. The links point to sections on the preview page. The contact action points to its visit section because no company phone number was supplied.

## Interaction details

The desktop navigation and hero buttons use restrained hover and press feedback. On smaller screens, the Paruhang wordmark appears in the header and the pill expands into the navigation menu. Escape, keyboard focus wrapping, and backdrop clicks close the menu. Background content is inert while the menu is active. Motion is disabled when the visitor prefers reduced motion.
