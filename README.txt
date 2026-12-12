COVATELLÉ — MODULAR WEBSITE

DEPLOY: Extract the complete archive and upload ALL files and folders inside it into the repository or Cloudflare deployment root. Do not upload the ZIP itself to GitHub Pages. Use a local HTTP server for preview; GPS requires HTTPS or localhost.

EDIT A PAGE: Each collection, homepage, featured product and tool is now an independent HTML file. Shared CSS and JS are in assets/. Edit assets/layout.js to update the shared logo, navigation or social footer across pages. The checkout-specific buttons remain separate variants inside the same layout file.

EDIT PRODUCTS: assets/shop-data.js is the master catalog. For easy overrides, edit productOverrides in assets/store-settings.js using the existing product ID (example: sol). Preserve IDs so existing cart contents continue to resolve. The homepage, product menus, search, pricelist and checkout read the catalog. Update monthly campaign in store-settings.js; if changing the featured cake, also supply the matching editorial page/artwork, and change its page link.

ADD A TOOL: Copy a tool HTML page, rename it, update its main content and page-specific JS, then add a new record to assets/tools-directory.js so the tool directory can display its link. Do not duplicate assets/shop-data.js or create a new cart storage key. Existing tools-experience.js includes page-specific behavior and should be extended if a new tool needs new logic.

CART: All pages use the same origin and browser localStorage key covatelle-cake-cart-v1. No Firebase/sign-in. Data is shared on the same browser and site origin, not across devices. The public static website is not a server-side order database.

ORDER PNG: One shared exporter uses the cart quantities and actual receipt text, with confirmed order snapshot for submitted orders. Estimated payable excludes unconfirmed delivery fees. Delivery pin link is included if supplied.

DELIVERY MAP: Click Set exact delivery location; GPS, coordinates and pasted Google Maps links supported. Map pin picker uses Leaflet/OpenStreetMap online; if unavailable use coordinates/Google Maps. GPS needs customer permission.

MUSIC: Playback position and mute choice survive same-tab page changes; a normal page reload may briefly interrupt music and browser autoplay policies may require a tap.

LOADING: Original bitten-cookie frames with mobile/desktop marble and no visible text or progress bar; no ribbon reveal video. Other animations and NOIR media retained.

HOSTING: For a commercial store, use Cloudflare Pages for public hosting and GitHub as a repository. Keep the full folder structure. No build step.
