# Product Listing Page

A mock product listing page built with Next.js, React, TypeScript and Tailwind CSS. The 20 products come from the [Fake Store API](https://fakestoreapi.com/products).

## What it does

| Requirement | How it works | Main file |
|---|---|---|
| Responsive grid | 2 columns on mobile, 4 from 1024px | `src/components/product-grid.tsx` |
| Product tile | Image, title, price, rating and an "Add to Cart" button. The button does nothing, because there is no cart. | `src/components/product-tile.tsx` |
| Category filter | Apply or clear it without a page refresh | `src/components/product-listing.tsx` |
| Infinite scrolling | Shows 8 products, then 8 more each time. Stops when all matching products are shown. | `src/components/product-listing.tsx` |
| No duplicates | Repeated product IDs are removed when the data loads | `src/lib/products.ts` |
| Rich content in the grid | A full-width banner. Its type and row come from a config file. | `src/config/rich-content.ts` |
| Loading, empty and error states | Placeholder tiles, a "No products found" message, and an error message with "Try again" | `src/app/loading.tsx`, `src/app/page.tsx`, `src/app/error.tsx` |

## Setup

You need [Node.js](https://nodejs.org) 24 and Git. Node 20 can run the app, but not the tests.

```bash
git clone https://github.com/techy21/Product-Listing-Page.git
cd Product-Listing-Page
npm install
npm run dev
```

Open http://localhost:3000.

### Environment variable

The app works without any settings. This one is optional:

| Name | Default | Use |
|---|---|---|
| `PRODUCTS_API_URL` | `https://fakestoreapi.com/products` | Get the products from another address |

To set it on your computer, create a file named `.env.local` in the project folder. Git ignores this file. Product images must still come from `https://fakestoreapi.com/img/`, which is the only address allowed in `next.config.ts`.

### Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Runs the unit tests |
| `npm run build` | Makes the production build |
| `npm start` | Runs the production build |

## Change the banner

Edit `src/config/rich-content.ts`:

```ts
{
  id: "discover-more",
  type: "promo-banner",
  afterRow: 2,
  props: { title: "Discover more products" },
}
```

Change `afterRow` to move the banner. No other file needs to change.

- `afterRow` counts rows of products. Row 2 is after 4 products on mobile and after 8 on desktop.
- If a filter leaves too few rows, the banner goes after the last product.
- If the row has not loaded yet, the banner waits until it has.

### Add a new type of content

1. Add the type and its props to `RichContentPropsMap` in `src/types/rich-content.ts`.
2. Create its component in `src/components`.
3. Add it to the registry in `src/components/rich-content.tsx`.
4. Add a block to `src/config/rich-content.ts`.

The grid does not change. TypeScript shows an error if the type is missing from the registry or a block has the wrong props.

Each block is in the HTML twice, once per layout, and CSS hides one copy. Keep this in mind for content that plays by itself or uses HTML ids.

## Main decisions

- **One request per page load.** The API has only 20 products, so the server gets them all at once. Filtering and scrolling then happen in the browser with no more requests.
- **No caching.** The products are always fresh, and the build does not depend on the API. The cost is one API request per visit. With more traffic, I would cache the list for a short time.
- **The banner position is a pure function.** It is in `src/lib/grid-items.ts`, separate from the components, so it is easy to test. It uses all matching products, not only the visible ones, so the banner does not move while scrolling.
- **CSS chooses the banner position for each layout.** The server cannot know the screen width. Placing one copy for each layout stops the banner from moving after the page loads.
- **API data is checked.** If the response is not a list, or a product has a missing field, the page shows the error state instead of broken tiles.
- **Accessibility.** The page uses semantic HTML, a label for the filter and alt text. The product count is announced when the filter changes, and focus goes back to the menu after "Clear filter".

### Assumptions

- Prices are shown in Canadian dollars. The API does not give a currency.
- Category names are shown as the API spells them, including "jewelery".

### Not included

Cart, sorting, search, the filter in the URL, server-side paging, and tests for components or the full page.

## Testing

### Automated tests

```bash
npm run typecheck
npm run lint
npm test
```

There are 7 unit tests, for the logic most likely to break:

- **Duplicates** (`src/lib/products.test.ts`): the first product for each ID is kept, in the same order.
- **Banner position** (`src/lib/grid-items.test.ts`): both layouts, short lists, rows that have not loaded, scrolling, and an empty list.

They use the test runner built into Node.js, so there is no extra test package. Node may print a warning about the module type. It is harmless.

### Check in the browser

1. **Grid:** 4 columns on a wide window, 2 below 1024px.
2. **Filter:** men's clothing shows 4 products, jewelery 4, electronics 6 and women's clothing 6. "Clear filter" brings back all 20.
3. **Scrolling:** the grid goes from 8 to 16 to 20 products, then shows "All matching products are shown".
4. **Banner:** it is after row 2 in both layouts and does not move while you scroll. On desktop, choose electronics and it goes after the last product.

### Check the error and empty states

Put one of these lines in `.env.local`, then restart the server:

```bash
# Error state
PRODUCTS_API_URL=https://fakestoreapi.com/wrong

# Empty state
PRODUCTS_API_URL=data:application/json,[]
```

Delete the line and restart the server when you finish. The loading state shows for a moment on each page load, while the server waits for the API.

## Deployment

The app needs a host that can run Node.js. A static export will not work, because the server gets the products on each request.

### Vercel

1. Push the project to GitHub.
2. In [Vercel](https://vercel.com/new), import the repository. Vercel finds the Next.js settings by itself.
3. In the project settings, choose Node.js 24.
4. Add `PRODUCTS_API_URL` only if you want another address.
5. Deploy.

### Any Node.js server

```bash
npm ci
npm run build
npm start
```

The app runs on port 3000. For another port, use `npm start -- -p 8080`.

### After you deploy

Check that the products and their images load. The Fake Store API uses Cloudflare, which can block requests from some servers:

- **If only the images are missing,** add `unoptimized: true` to `images` in `next.config.ts`. The browser then gets the images directly.
- **If the error message shows,** the server cannot reach the API. Set `PRODUCTS_API_URL` to an address that returns the same data.

## Project structure

```text
src/
  app/          Page, layout, loading and error states
  components/   Tile, grid, filter and banner
  config/       Grid settings and rich content
  lib/          Data loading, banner position and tests
  types/        Product and rich content types
PLAN.md         The build plan, step by step
```
