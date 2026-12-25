# Plan: Product Listing Page

## Requirements
- Responsive grid with reusable tiles: image, title, price, rating, Add to Cart button. No cart.
- Category filter. Apply and clear it without a page refresh.
- Infinite scrolling. No duplicates. Stop when all matching products are shown.
- One full-width rich component inside the grid. Its type and row come from config. Changing the row needs no change to the grid code. It works with responsive layouts, the filter and scrolling. New types need few changes.
- Loading, empty and error states.
- Clean reusable components, good TypeScript, efficient data fetching and rendering.

## Decisions
- Look: heading "Product Listing Page", then an "All categories" menu, then the grid. Tiles show the image on top, then title, price, rating and button.
- Banner look: full width, light blue background, dashed blue border, centred text, title "Discover more products".
- Columns: 2 on mobile, 4 from 64rem. The Tailwind classes and the column numbers live together in src/config/grid.ts.
- Data: page.tsx is a Server Component. It fetches the full list once per page load, with no cache. The API has only 20 products, so filtering and scrolling happen in the browser with no more requests.
- page.tsx calls "await connection()" from next/server before getProducts(), so the fetch and PRODUCTS_API_URL are used on each request and not during the build. Do not import next/server in src/lib/products.ts, because Node cannot load it in the tests.
- API address: PRODUCTS_API_URL if it is set, otherwise https://fakestoreapi.com/products.
- Keep only the product fields we use.
- cacheComponents and partialPrefetching stay on. loading.tsx is the loading state. error.tsx uses the "retry" prop, not "reset".
- Page size is 8. That is two full rows on desktop.
- Banner position = the smaller of (row x columns) and the number of ALL matching products. Never use only the visible products, or the banner will jump while scrolling. If there are too few rows, it goes after the last product.
- If the banner position is not reached yet, do not show the banner yet.
- Rich content types live in one props map. The config type, the registry and the renderer all use that map. The registry is a map of render functions, and the renderer is generic: RichContent<T extends RichContentType>. This must still pass the type check when a second type is added.
- Tests: only for removing duplicates and for the banner position. Write them first. Use the Node test runner, with no extra package.
- Prices show as Canadian dollars. The API gives no currency, so this is an assumption.
- Use system fonts and a light theme only.

## Step 1: Data, tiles and page states
- New files: src/types/product.ts, src/lib/products.ts, src/config/grid.ts, src/components/product-tile.tsx, src/components/product-grid.tsx, src/app/loading.tsx, src/app/error.tsx.
- Edit: src/app/page.tsx, src/app/layout.tsx, src/app/globals.css, next.config.ts.
- Tests: none.
- Add the Product type and getProducts() in src/lib/products.ts. Throw an error if the response is not OK or is not a list.
- In page.tsx, call "await connection()" and then getProducts().
- Add ProductTile and ProductGrid. Show all products for now.
- Use next/image. Allow only https://fakestoreapi.com/img/** in next.config.ts.
- Put the page heading in layout.tsx, so it also shows on the loading and error pages. Set the page title. Remove the Google fonts and the dark mode CSS from the template.
- Add loading.tsx with grey placeholder tiles, error.tsx with a "Try again" button, and an empty message "No products found".

Done when:
- 20 products show, with 4 columns on desktop and 2 on mobile.
- A bad API address shows the error page, and "Try again" works after the API is back.
- A slow API shows the loading tiles. An empty list shows "No products found".

## Step 2: Category filter
- New file: src/components/product-listing.tsx.
- Edit: src/app/page.tsx.
- Tests: none.
- Add a client component, ProductListing, that holds the filter state.
- Build the category list from the product data. The first option is "All categories".
- Show a "Clear filter" button only when a filter is on.
- Show the number of products above the grid.

Done when:
- Men's clothing shows 4, jewelery 4, electronics 6, women's clothing 6.
- Clear shows all 20 again. The page never refreshes.

## Step 3: Infinite scrolling
- New file: src/lib/products.test.ts.
- Edit: src/lib/products.ts, src/config/grid.ts, src/components/product-listing.tsx.
- Test first: uniqueById keeps the first product for each id, in the same order.
- Add uniqueById to src/lib/products.ts. Use it once, when the data is loaded.
- Show 8 products first. Add 8 more when an IntersectionObserver sees the "Continue loading products" line under the grid.
- On a tall screen, keep loading while that line is still visible.
- Changing or clearing the filter goes back to the first 8.
- When all are shown, stop watching and show "All matching products are shown".

Done when:
- The test failed first and passes now.
- The count goes 8, 16, 20 and then stops. No product appears twice.
- A filter with fewer than 8 products shows the end message at once.

## Step 4: Rich Product Grid
- New files: src/lib/grid-items.test.ts, src/lib/grid-items.ts, src/types/rich-content.ts, src/config/rich-content.ts, src/hooks/use-column-count.ts, src/components/promo-banner.tsx, src/components/rich-content.tsx.
- Edit: src/config/grid.ts, src/components/product-grid.tsx, src/components/product-listing.tsx, src/app/page.tsx.
- Add one pure function that mixes products and content, in src/lib/grid-items.ts. It takes all matching products, the visible count, the columns and the content blocks.
- Tests first, for that function:
  - 20 products, row 2: position 8 with 4 columns, and position 4 with 2 columns
  - 6 products, 4 columns, row 2: position 6, after the last product
  - 20 products, 8 visible, 4 columns, row 3: no banner yet
  - 20 products, 4 columns, row 2: still position 8 when 16 and 20 are visible
  - 0 products: no banner
- Add src/config/rich-content.ts with one block: id, type "promo-banner", afterRow 2, and its props.
- Add PromoBanner, the registry and the generic renderer.
- Read the column count in the browser with matchMedia and useSyncExternalStore. Use 4 on the server.
- ProductGrid only draws the list it is given. It knows nothing about rows or banner types.

Done when:
- The tests failed first and pass now.
- The banner is after row 2 on desktop and mobile, and does not move while scrolling.
- With a filter on, it goes after the last product when there are too few rows.
- Changing afterRow in the config moves it, with no other change.
- Adding a temporary second type passes the type check. Then remove it.

## Step 5: Clean-up and README
- New file: README.md content (setup, decisions, testing, deployment).
- Remove: src/hooks/use-column-count.ts and the unused template images in public.
- Edit: src/lib/grid-items.ts, src/lib/grid-items.test.ts, src/config/grid.ts, src/components/product-grid.tsx, src/components/product-listing.tsx.
- This replaces the matchMedia part of step 4. On phones the banner moved after the page loaded, because the server cannot know the screen width.
- Now the grid gets one copy of each content block for mobile and one for desktop. CSS shows the right copy.
- Test first: with 20 products and row 2, the mobile copy is after 4 products, the desktop copy is after 8, and each product appears once.
- On phones, hide the "Category" label visually, but keep it for screen readers. "Clear filter" then fits next to the menu and the grid does not move.

Done when:
- The banner is in the right place before the page's JavaScript loads.
- Choosing or clearing a filter on a phone does not move the grid.

## Not included
Cart, sorting, search, filter in the URL, server-side paging, tests for components or the full page.
