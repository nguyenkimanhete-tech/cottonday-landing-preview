# Cottonday landing page

Use Node.js with no external packages. Run these commands in the project root.

    node build-v2.cjs
    node validate-v2.cjs
    node build-pages.cjs dist

Use a fresh output directory for the last command. For Cloudflare Pages direct upload, zip index.html, preview-v2.css and v2-components.css at the archive root. GitHub Pages serves the repository root.

## Working files

* v2-template.html and build-v2.cjs contain the editable markup, copy, product assembly and pH diagrams.
* navigation.js, cottonday.js, gallery.js and order-config.json are the live interaction and order sources. The build never reads original.html, plan-v2.md or v2-assets-extra.json. They remain solely for historical reference.
* asset-*.jpg and asset-logo.png are the 19 editable images used by the page. Replace files under the same names and rebuild. The brand section uses the upper right silk panel of asset-brandSilk.jpg. The second and third symptom cards use asset-odor.jpg and asset-itch.jpg respectively. The remaining two use asset-symptoms.jpg. The template defines all image keys. The builder embeds the local asset files into both HTML outputs.
* preview-v2.css and v2-components.css control the layout and responsive styling.
* gallery.js controls one-second autoplay, pause, swiping and keyboard navigation, plus the Mua lẻ / Combo product switcher. The script is embedded at build time.
* index.html and preview-v2.html are generated. Do not edit them by hand.
* validate-v2.cjs checks copy, assets, navigation, galleries, scripts and order form defaults.
* serve-local.cjs runs the local preview and responsive test page at http://127.0.0.1:5582/qa.

Review videos stream from Google Drive. Order submission is inactive until the lead endpoint is configured. Do not commit private API credentials or customer information.
