/* Urban Kalakari on Odoo: the site-wide code.

   make_odoo_pack.py fills in CFG and the presentation functions it lifts out of
   site.js (hero, offer strip, swipe card, rails, videos, drawer, search, shop
   filter chips, product gallery), and publishes the result as uk.js in the
   public urban-kalakari-live repo. The founders' head code is only a loader
   for it, so a fix reaches their site without them pasting anything. Every
   page gets it, pasted pages or not, which is how the header, the moving strip
   and the WhatsApp button reach Odoo's own shop, product, cart and login pages.

   Three kinds of page are drawn here rather than pasted:
   * /shop?uk=<category>   our category page (one Odoo page fewer per category)
   * /shop/<odoo product>  our product page, over Odoo's, which stays hidden
                           underneath and still does the adding to cart
   * /shop?ukp=<our id>    a product Odoo does not sell yet: our page, with
                           "Coming soon"; it forwards to Odoo's page once it does

   The money still moves through Odoo. Our cards add to Odoo's real cart and
   wishlist through the same two calls Odoo's own buttons make, and our forms
   save into Odoo CRM through the same endpoint Odoo's Form block posts to. */
(function () {
  "use strict";
  var CFG = {"chrome": "<div aria-label=\"Announcements\" class=\"announce\"> <div class=\"announce-track\"> <span>Free Shipping Above ₹500<\/span><span>Reviving Indian Classics<\/span><span>Meaningful Aesthetic Designs<\/span><span>Inspired by and Made in India<\/span><span aria-hidden=\"true\">Free Shipping Above ₹500<\/span><span aria-hidden=\"true\">Reviving Indian Classics<\/span><span aria-hidden=\"true\">Meaningful Aesthetic Designs<\/span><span aria-hidden=\"true\">Inspired by and Made in India<\/span> <\/div> <\/div><header class=\"header\"> <div class=\"wrap header-bar\"> <a aria-label=\"Urban Kalakari, home\" class=\"brand\" href=\"/\"> <img alt=\"Urban Kalakari\" class=\"brand-word\" height=\"40\" src=\"https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/logo/wordmark-on-white-400.png\" width=\"120\"/> <\/a> <nav aria-label=\"Primary\" class=\"nav\"> <a href=\"/\">Home<\/a> <a href=\"/shop\">Shop<\/a> <a href=\"/bulk-orders\">Bulk Orders<\/a> <a href=\"/about-us\">About us<\/a> <a href=\"/contact-us\">Contact us<\/a> <a href=\"/faq\">FAQ<\/a> <\/nav> <div class=\"header-actions\"> <button aria-label=\"Search products\" class=\"icon-btn\" data-open-search=\"\" type=\"button\"> <svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"2\" viewbox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"7\"><\/circle><path d=\"m20 20-3.5-3.5\"><\/path><\/svg> <\/button> <a aria-label=\"Wishlist\" class=\"icon-btn\" href=\"/shop/wishlist\"> <svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" viewbox=\"0 0 24 24\"><path d=\"M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z\"><\/path><\/svg> <span class=\"badge-count\" data-count=\"0\" data-wish-count=\"\"><\/span> <\/a> <a aria-label=\"Cart\" class=\"icon-btn\" href=\"/shop/cart\"> <svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\" viewbox=\"0 0 24 24\"><path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z\"><\/path><path d=\"M3 6h18\"><\/path><path d=\"M16 10a4 4 0 0 1-8 0\"><\/path><\/svg> <span class=\"badge-count\" data-cart-count=\"\" data-count=\"0\"><\/span> <\/a> <a class=\"btn btn-ghost btn-signin\" data-signed-out=\"\" href=\"/web/login\">Login / Sign Up<\/a> <a class=\"profile-chip\" data-signed-in=\"\" hidden=\"\" href=\"/my\"> <span aria-hidden=\"true\" class=\"profile-initial\" data-profile-initial=\"\"><\/span> <span class=\"profile-name\" data-profile-name=\"\"><\/span> <\/a><a class=\"btn btn-ghost btn-signin\" data-signed-in=\"\" hidden=\"\" href=\"/my/orders\">My orders<\/a> <button aria-expanded=\"false\" aria-label=\"Open menu\" class=\"icon-btn nav-toggle\" data-open-drawer=\"\" type=\"button\"> <svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"2\" viewbox=\"0 0 24 24\"><path d=\"M3 6h18M3 12h18M3 18h18\"><\/path><\/svg> <\/button> <\/div> <\/div> <\/header><div class=\"drawer\" data-open=\"false\" id=\"drawer\"> <button aria-label=\"Close menu\" class=\"drawer-scrim\" data-close-drawer=\"\" tabindex=\"-1\" type=\"button\"><\/button> <div aria-label=\"Menu\" aria-modal=\"true\" class=\"drawer-panel\" role=\"dialog\"> <div class=\"drawer-head\"> <img alt=\"Urban Kalakari\" height=\"37\" src=\"https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/logo/wordmark-on-white-400.png\" width=\"110\"/> <button aria-label=\"Close menu\" class=\"icon-btn\" data-close-drawer=\"\" type=\"button\"> <svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"2\" viewbox=\"0 0 24 24\"><path d=\"M18 6 6 18M6 6l12 12\"><\/path><\/svg> <\/button> <\/div> <a data-nav-item=\"\" href=\"/\">Home<\/a> <a data-nav-item=\"\" href=\"/shop\">Shop<\/a> <a data-nav-item=\"\" href=\"/bulk-orders\">Bulk Orders<\/a> <a data-nav-item=\"\" href=\"/about-us\">About us<\/a> <a data-nav-item=\"\" href=\"/contact-us\">Contact us<\/a> <a data-nav-item=\"\" href=\"/faq\">FAQ<\/a> <a data-signed-out=\"\" href=\"/web/login\">Login / Sign Up<\/a> <a data-signed-in=\"\" hidden=\"\" href=\"/my\"><span data-profile-named=\"\" hidden=\"\"><span data-profile-fullname=\"\"><\/span><\/span><span data-profile-unnamed=\"\" hidden=\"\">My account<\/span><\/a><a data-signed-in=\"\" hidden=\"\" href=\"/my/orders\">My orders<\/a> <a class=\"btn btn-accent\" href=\"https://wa.me/919601018223\" rel=\"noopener\" style=\"margin-top:18px\" target=\"_blank\">WhatsApp us<\/a> <\/div> <\/div><dialog aria-label=\"Search products\" class=\"search-dialog\" id=\"search-dialog\"> <form class=\"search-form\" id=\"search-form\" method=\"dialog\" role=\"search\"> <button aria-label=\"Search\" class=\"icon-btn search-go\" type=\"submit\"> <svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"2\" viewbox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"7\"><\/circle><path d=\"m20 20-3.5-3.5\"><\/path><\/svg> <\/button> <input aria-label=\"Search products\" autocomplete=\"off\" enterkeyhint=\"search\" id=\"search-input\" placeholder=\"Search bottles, jars, zodiac signs…\" type=\"search\"/> <button aria-label=\"Close search\" class=\"icon-btn\" data-close-search=\"\" type=\"button\"> <svg aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-width=\"2\" viewbox=\"0 0 24 24\"><path d=\"M18 6 6 18M6 6l12 12\"><\/path><\/svg> <\/button> <\/form> <div class=\"search-results\" data-filler=\"a all an and band bedroom best buy copper coppers drink for in india jewellery jewelry kalakari me minimal my new of online price prices shop show the urban water with\" data-jump='[{\"terms\": [\"bottel\", \"bottle\", \"bottles\", \"flask\", \"flasks\", \"hydration\", \"lota\", \"lotas\", \"sipper\", \"sippers\"], \"url\": \"/shop?ukp=shop/copper-bottles\"}, {\"terms\": [\"personalised\"], \"under\": [\"bottel\", \"bottle\", \"bottles\", \"flask\", \"flasks\", \"hydration\", \"lota\", \"lotas\", \"sipper\", \"sippers\"], \"url\": \"/shop?ukp=shop/copper-bottles\"}, {\"terms\": [\"zodiac\"], \"under\": [\"bottel\", \"bottle\", \"bottles\", \"flask\", \"flasks\", \"hydration\", \"lota\", \"lotas\", \"sipper\", \"sippers\"], \"url\": \"/shop?ukp=shop/copper-bottles\"}, {\"terms\": [\"personality\"], \"under\": [\"bottel\", \"bottle\", \"bottles\", \"flask\", \"flasks\", \"hydration\", \"lota\", \"lotas\", \"sipper\", \"sippers\"], \"url\": \"/shop?ukp=shop/copper-bottles\"}, {\"terms\": [\"bedside\", \"carafe\", \"carafes\", \"decanter\", \"decanters\", \"jar\", \"jars\", \"jug\", \"jugs\", \"kalash\", \"pitcher\", \"pitchers\"], \"url\": \"/shop?ukp=shop/copper-jars\"}, {\"terms\": [\"half\", \"hammered\", \"tulip\"], \"under\": [\"bedside\", \"carafe\", \"carafes\", \"decanter\", \"decanters\", \"jar\", \"jars\", \"jug\", \"jugs\", \"kalash\", \"pitcher\", \"pitchers\"], \"url\": \"/shop?ukp=shop/copper-jars\"}, {\"terms\": [\"printed\"], \"under\": [\"bedside\", \"carafe\", \"carafes\", \"decanter\", \"decanters\", \"jar\", \"jars\", \"jug\", \"jugs\", \"kalash\", \"pitcher\", \"pitchers\"], \"url\": \"/shop?ukp=shop/copper-jars\"}, {\"terms\": [\"shaded\"], \"under\": [\"bedside\", \"carafe\", \"carafes\", \"decanter\", \"decanters\", \"jar\", \"jars\", \"jug\", \"jugs\", \"kalash\", \"pitcher\", \"pitchers\"], \"url\": \"/shop?ukp=shop/copper-jars\"}, {\"terms\": [\"cup\", \"cups\", \"glass\", \"glasses\", \"mug\", \"mugs\", \"straw\", \"tumbler\", \"tumblers\", \"tumblr\"], \"url\": \"/shop?ukp=shop/copper-tumblers\"}, {\"terms\": [\"bangle\", \"bangles\", \"bracelet\", \"bracelets\", \"cuff\", \"cuffs\", \"kada\", \"kadas\", \"wrist\", \"wristband\", \"wristbands\"], \"url\": \"/shop?ukp=shop/copper-bracelets\"}, {\"terms\": [\"engraved\"], \"under\": [\"bangle\", \"bangles\", \"bracelet\", \"bracelets\", \"cuff\", \"cuffs\", \"kada\", \"kadas\", \"wrist\", \"wristband\", \"wristbands\"], \"url\": \"/shop?ukp=shop/copper-bracelets\"}, {\"terms\": [\"engrave\"], \"under\": [\"bangle\", \"bangles\", \"bracelet\", \"bracelets\", \"cuff\", \"cuffs\", \"kada\", \"kadas\", \"wrist\", \"wristband\", \"wristbands\"], \"url\": \"/shop?ukp=shop/copper-bracelets\"}, {\"terms\": [\"finger\", \"ring\", \"rings\"], \"url\": \"/shop?ukp=shop/copper-rings\"}, {\"terms\": [\"bundle\", \"bundles\", \"combo\", \"combos\", \"gift\", \"gifting\", \"gifts\", \"hamper\", \"hampers\", \"pair\", \"pairs\", \"present\", \"set\", \"sets\"], \"url\": \"/shop?ukp=shop/combo-sets\"}]' id=\"search-results\"><\/div> <\/dialog><a aria-label=\"Chat with us on WhatsApp\" class=\"fab-whatsapp\" href=\"https://wa.me/919601018223?text=Hi%20Urban%20Kalakari%21%20I%20have%20a%20question%20about%20your%20products\" rel=\"noopener\" target=\"_blank\"> <svg aria-hidden=\"true\" fill=\"currentColor\" viewbox=\"0 0 24 24\"><path d=\"M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15s-.77.96-.94 1.16c-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.19 1.87.12.57-.08 1.75-.71 2-1.4.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.57-.35zM12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 5.82 2.42 8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.69 8.23-8.24 8.23z\"><\/path><\/svg> <\/a><div aria-live=\"polite\" class=\"toast\" id=\"toast\" role=\"status\"><\/div>", "cdn": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/", "live": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/", "fallback": {"aquarius": "/shop?ukp=aquarius", "aries": "/shop?ukp=aries", "blossom-hour-copper-bottle": "/shop?ukp=blossom-hour-copper-bottle", "cancer": "/shop?ukp=cancer", "capricorn": "/shop?ukp=capricorn", "certified-overthinker": "/shop?ukp=certified-overthinker", "day-dreamer": "/shop?ukp=day-dreamer", "green-floral-personalised-bottle-with-face-illustration": "/shop?ukp=green-floral-personalised-bottle-with-face-illustration", "multi-coloured-waves-personalised-bottle-with-face-illustration": "/shop?ukp=multi-coloured-waves-personalised-bottle-with-face-illustration", "baby-pink-personalised-bottle-with-face-illustration": "/shop?ukp=baby-pink-personalised-bottle-with-face-illustration", "heart-bow-personalised-bottle-with-face-illustration": "/shop?ukp=heart-bow-personalised-bottle-with-face-illustration", "spider-man-personalised-bottle-with-face-illustration": "/shop?ukp=spider-man-personalised-bottle-with-face-illustration", "green-beige-shaded-bottle": "/shop?ukp=green-beige-shaded-bottle", "maroon-shaded-bottle": "/shop?ukp=maroon-shaded-bottle", "maroon-black-shaded-bottle": "/shop?ukp=maroon-black-shaded-bottle", "gemini": "/shop?ukp=gemini", "god-s-favourite-child": "/shop?ukp=god-s-favourite-child", "golden-hour-copper-bottle": "/shop?ukp=golden-hour-copper-bottle", "red-half-hammered-bottle": "/shop?ukp=red-half-hammered-bottle", "green-half-hammered-bottle": "/shop?ukp=green-half-hammered-bottle", "leo": "/shop?ukp=leo", "libra": "/shop?ukp=libra", "midnight-hour-copper-bottle": "/shop?ukp=midnight-hour-copper-bottle", "official-thirst-trap": "/shop?ukp=official-thirst-trap", "pisces": "/shop?ukp=pisces", "sagittarius": "/shop?ukp=sagittarius", "scorpio": "/shop?ukp=scorpio", "lavender-sipper-bottle": "/shop?ukp=lavender-sipper-bottle", "orange-sipper-bottle": "/shop?ukp=orange-sipper-bottle", "beige-sipper-bottle": "/shop?ukp=beige-sipper-bottle", "yellow-sipper-bottle": "/shop?ukp=yellow-sipper-bottle", "taurus": "/shop?ukp=taurus", "virgo": "/shop?ukp=virgo", "half-hammered-tulip-jar-coffee-brown": "/shop?ukp=half-hammered-tulip-jar-coffee-brown", "half-hammered-tulip-jar-orange-rust": "/shop?ukp=half-hammered-tulip-jar-orange-rust", "half-hammered-tulip-jar-sage-green": "/shop?ukp=half-hammered-tulip-jar-sage-green", "minimal-printed-bedroom-jar-cards-print": "/shop?ukp=minimal-printed-bedroom-jar-cards-print", "minimal-printed-bedroom-jar-copper-wavy": "/shop?ukp=minimal-printed-bedroom-jar-copper-wavy", "minimal-printed-bedroom-jar-pastel-floral": "/shop?ukp=minimal-printed-bedroom-jar-pastel-floral", "shaded-bedroom-jar-coffee-brown": "/shop?ukp=shaded-bedroom-jar-coffee-brown", "shaded-bedroom-jar-pastel-ivory-sage-green": "/shop?ukp=shaded-bedroom-jar-pastel-ivory-sage-green", "shaded-bedroom-jar-pastel-yellow-blue": "/shop?ukp=shaded-bedroom-jar-pastel-yellow-blue", "charcoal-gray-tumbler-with-copper-straw": "/shop?ukp=charcoal-gray-tumbler-with-copper-straw", "ivory-lavender-multi-shaded-tumbler-with-copper-straw": "/shop?ukp=ivory-lavender-multi-shaded-tumbler-with-copper-straw", "pink-beige-striped-tumbler-with-copper-straw": "/shop?ukp=pink-beige-striped-tumbler-with-copper-straw", "blue-shiny-copper-tumbler": "/shop?ukp=blue-shiny-copper-tumbler", "braided-copper-bracelet": "/shop?ukp=braided-copper-bracelet", "chain-style-copper-bracelet": "/shop?ukp=chain-style-copper-bracelet", "designer-personalized-name-engraved-copper-bracelet": "/shop?ukp=designer-personalized-name-engraved-copper-bracelet", "leaf-style-copper-bracelet": "/shop?ukp=leaf-style-copper-bracelet", "plain-personalized-name-engraved-copper-bracelet": "/shop?ukp=plain-personalized-name-engraved-copper-bracelet", "watch-style-copper-bracelet": "/shop?ukp=watch-style-copper-bracelet", "wavy-copper-ring": "/shop?ukp=wavy-copper-ring", "zig-zag-copper-ring": "/shop?ukp=zig-zag-copper-ring", "printed-bottle-jar-two-glasses": "/shop?ukp=printed-bottle-jar-two-glasses", "evil-eye-bottle-two-glasses": "/shop?ukp=evil-eye-bottle-two-glasses", "half-hammered-bottle-two-glasses": "/shop?ukp=half-hammered-bottle-two-glasses", "multi-shaded-blue-bottle-two-glasses": "/shop?ukp=multi-shaded-blue-bottle-two-glasses", "printed-bedroom-jar-two-glasses": "/shop?ukp=printed-bedroom-jar-two-glasses", "shaded-bedroom-jar-two-glasses": "/shop?ukp=shaded-bedroom-jar-two-glasses", "ring-bracelet-set": "/shop?ukp=ring-bracelet-set"}, "names": {}, "ids": {"certified-overthinker": 3, "god-s-favourite-child": 4, "day-dreamer": 5, "official-thirst-trap": 6, "aries": 14, "pisces": 15, "leo": 16, "gemini": 17, "scorpio": 18, "libra": 19, "virgo": 20, "sagittarius": 21, "aquarius": 22, "cancer": 23, "taurus": 24, "capricorn": 25, "blossom-hour-copper-bottle": 102, "golden-hour-copper-bottle": 105, "red-half-hammered-bottle": 106, "green-half-hammered-bottle": 107, "midnight-hour-copper-bottle": 108, "orange-sipper-bottle": 110, "yellow-sipper-bottle": 111, "half-hammered-tulip-jar-coffee-brown": 112, "half-hammered-tulip-jar-orange-rust": 113, "half-hammered-tulip-jar-sage-green": 114, "minimal-printed-bedroom-jar-cards-print": 115, "minimal-printed-bedroom-jar-copper-wavy": 116, "minimal-printed-bedroom-jar-pastel-floral": 117, "shaded-bedroom-jar-coffee-brown": 118, "shaded-bedroom-jar-pastel-ivory-sage-green": 119, "shaded-bedroom-jar-pastel-yellow-blue": 120, "charcoal-gray-tumbler-with-copper-straw": 121, "ivory-lavender-multi-shaded-tumbler-with-copper-straw": 122, "pink-beige-striped-tumbler-with-copper-straw": 123, "braided-copper-bracelet": 124, "chain-style-copper-bracelet": 125, "leaf-style-copper-bracelet": 127, "watch-style-copper-bracelet": 129, "wavy-copper-ring": 130, "zig-zag-copper-ring": 131, "printed-bottle-jar-two-glasses": 132, "evil-eye-bottle-two-glasses": 133, "half-hammered-bottle-two-glasses": 134, "multi-shaded-blue-bottle-two-glasses": 135, "printed-bedroom-jar-two-glasses": 136, "shaded-bedroom-jar-two-glasses": 137, "ring-bracelet-set": 138, "green-beige-shaded-bottle": 141, "green-floral-personalised-bottle-with-face-illustration": 175, "multi-coloured-waves-personalised-bottle-with-face-illustration": 176, "baby-pink-personalised-bottle-with-face-illustration": 177, "heart-bow-personalised-bottle-with-face-illustration": 178, "spider-man-personalised-bottle-with-face-illustration": 179, "maroon-shaded-bottle": 180, "maroon-black-shaded-bottle": 181, "blue-shiny-copper-tumbler": 182}, "offers": {"on": true, "tiers": [{"code": "SANTA5", "min": 1000, "pct": 5, "reward": "Secret Santa 5% off"}, {"code": "SANTA10", "min": 1399, "pct": 10, "reward": "Secret Santa 10% off"}, {"code": "SANTA15", "min": 1750, "pct": 15, "reward": "Secret Santa 15% off"}], "name": {"code": "SANTANAME", "reward": "Secret Santa free name", "reward_odoo": "₹ 99 on specific products", "worth": 99}, "pair": {"code": "SANTA20", "min": 2000, "qty": 2, "pct": 20, "on": "whole order", "whole": true, "reward": "Secret Santa 20% off", "reward_odoo": "20% on your order"}}, "remap": {"/copper-bottles": "/shop?uk=copper-bottles", "/copper-jars": "/shop?uk=copper-jars", "/copper-tumblers": "/shop?uk=copper-tumblers", "/copper-bracelets": "/shop?uk=copper-bracelets", "/copper-rings": "/shop?uk=copper-rings", "/combo-sets": "/shop?uk=combo-sets", "/all-products": "/shop?uk=all", "/contactus": "/contact-us", "/corporate-orders": "/bulk-orders", "/wedding-orders": "/bulk-orders"}, "links": {"shop": "/shop", "wishlist": "/shop/wishlist", "contact": "/contact-us"}, "phone": "919601018223", "freeMin": 500, "deliveryFee": 99, "santa": {"on": true, "_design_note": "Muskan, 16 Dec (second list): the popup copies the white box in her Secret Santa creative (Downloads/unnamed.png): gift box, 'Santa has left a gift for you!', 'No two gifts are same.', red 'Log In to Unwrap' button.", "eyebrow": "Secret Santa Offer", "ask": "Santa has left a gift for you!", "ask_sub": "No two gifts are same.", "ask_button": "Log In to Unwrap", "won_title": "Congratulations!", "won": "Santa has given you an exclusive gift which will be delivered to your email in few minutes. Meanwhile, add your favorites in your cart", "won_button": "Start shopping"}, "outOfStock": ["Copper Bracelets", "Copper Rings", "Aquarius Copper Bottle", "Capricorn Copper Bottle", "Gemini Copper Bottle", "Taurus Copper Bottle", "Libra Copper Bottle", "Lavender Sipper Bottle", "Yellow Sipper Bottle", "Ring and Bracelet Set"], "hidden": ["Blue Shaded Dual Tone Copper Bottle", "Pink Shaded Dual Tone Copper Bottle"], "covers": {"Copper Bottles": {"src": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/shop-page/copper-bottles/personalised-edition/face-illustration/image-2-1088.webp", "srcset": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/shop-page/copper-bottles/personalised-edition/face-illustration/image-2-400.webp 400w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/shop-page/copper-bottles/personalised-edition/face-illustration/image-2-800.webp 800w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/shop-page/copper-bottles/personalised-edition/face-illustration/image-2-1088.webp 1088w", "width": "1088", "height": "1446"}, "Copper Jars": {"src": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/home-page/category-covers/copper-jars-1122.webp", "srcset": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/home-page/category-covers/copper-jars-400.webp 400w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/home-page/category-covers/copper-jars-800.webp 800w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/home-page/category-covers/copper-jars-1122.webp 1122w", "width": "1122", "height": "1402"}, "Copper Tumblers": {"src": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/shop-page/copper-tumblers/blue-shiny/image-1-1087.webp", "srcset": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/shop-page/copper-tumblers/blue-shiny/image-1-400.webp 400w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/shop-page/copper-tumblers/blue-shiny/image-1-800.webp 800w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-live@main/static/img/shop-page/copper-tumblers/blue-shiny/image-1-1087.webp 1087w", "width": "1087", "height": "1447"}, "Copper Bracelets": {"src": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/copper-bracelets/design-engraved/braided-copper-bracelet-1122.webp", "srcset": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/copper-bracelets/design-engraved/braided-copper-bracelet-400.webp 400w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/copper-bracelets/design-engraved/braided-copper-bracelet-800.webp 800w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/copper-bracelets/design-engraved/braided-copper-bracelet-1122.webp 1122w", "width": "1122", "height": "1402"}, "Copper Rings": {"src": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/copper-rings/design-1-928.webp", "srcset": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/copper-rings/design-1-400.webp 400w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/copper-rings/design-1-800.webp 800w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/copper-rings/design-1-928.webp 928w", "width": "928", "height": "1152"}, "Combo Sets": {"src": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/combo-sets/printed-bottle-jar-2-glass/shaded-copper-bottle-glass-and-two-glass-set-1200.webp", "srcset": "https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/combo-sets/printed-bottle-jar-2-glass/shaded-copper-bottle-glass-and-two-glass-set-400.webp 400w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/combo-sets/printed-bottle-jar-2-glass/shaded-copper-bottle-glass-and-two-glass-set-800.webp 800w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/combo-sets/printed-bottle-jar-2-glass/shaded-copper-bottle-glass-and-two-glass-set-1200.webp 1200w, https://cdn.jsdelivr.net/gh/nishitpandya1234-byte/urban-kalakari-media@v2/static/img/shop-page/combo-sets/printed-bottle-jar-2-glass/shaded-copper-bottle-glass-and-two-glass-set-1361.webp 1361w", "width": "1361", "height": "1701"}}, "otherPics": {"Logo": "wordmark-transparent", "Home: our story": "about-us-page/our-story", "Home: last picture": "home-page/still-using-that-boring-image/image", "About: products": "about-us-page/about-urban-kalakari", "Bulk: top picture (computer)": "bulk-order-page/hero-image-desktop/image-1", "Bulk: top picture (phone)": "bulk-order-page/hero-image-mobile/image-2"}, "fresh": {"/": "h/index.html", "/about-us": "h/about.html", "/bulk-orders": "h/bulk-orders.html", "/faq": "h/faq.html", "/contact-us": "h/contact.html", "/privacy": "h/privacy-policy.html", "/terms-conditions": "h/terms-and-conditions.html", "/shipping-policy": "h/shipping-policy.html", "/returns-refunds": "h/returns-and-refunds.html"}, "footer": "f/footer.html", "contentUrl": "/website-content", "oldMenu": "/ /shop /bulk-orders /about-us /faq"};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ROOT = "";          // the lifted search code prefixes this to every URL
  var catalog = [];       // ours, with Odoo's URL and price laid over each entry
  var oById = {};         // our product id -> the Odoo product it is sold as
  var oLoaded = false;    // true once Odoo's catalogue has actually been read
  var oList = [];         // Odoo's catalogue as read off its shop grid
  // the loader's cache-buster, so a fix shows within ten minutes, not a week
  var V = (window.UK && window.UK.v) || "";
  function live(path) { return CFG.live + path + (V ? "?v=" + V : ""); }

  // A page drawn fresh (home, bulk, corporate ...) hides the old pasted copy
  // until ours is in, so the old one never flashes; never longer than 8 s.
  (function () {
    var here = location.pathname.replace(/\/+$/, "") || "/";
    if (!CFG.fresh || !CFG.fresh[here]) return;
    var h = document.documentElement;
    h.classList.add("uk-fresh-wait");
    setTimeout(function () { h.classList.remove("uk-fresh-wait"); }, 8000);
  })();

  function initCarousel() {
    var root = $("[data-carousel]");
    if (!root) return;
    var track = $("[data-track]", root);
    var slides = $$(".hero-slide", track);
    if (slides.length < 2) return;
    // Round 6 item 11: dots under the hero instead of arrows, and the images
    // turn every 2 seconds once the film has played.
    var dots = $$("[data-dot]", root);
    var index = 0;
    var timer;
    var paused = false;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var IMAGE_MS = 2000;

    // Round 5 item 1: slide 1 is the hero film. Only the cut that suits the
    // screen is loaded, and it is swapped if the window crosses the breakpoint.
    var film = $(".hero-video", root);
    var phone = window.matchMedia("(max-width: 760px)");
    function pickFilm() {
      if (!film) return;
      var which = phone.matches ? "mobile" : "desktop";
      var src = film.getAttribute("data-src-" + which);
      if (film.getAttribute("data-which") === which) return;
      film.setAttribute("data-which", which);
      film.poster = film.getAttribute("data-poster-" + which);
      film.src = src;
      film.preload = "auto";
      if (index === 0) playFilm();
    }
    function playFilm() {
      if (!film || reduced) return;
      var kick = film.play();
      if (kick && kick.catch) kick.catch(function () {});
    }
    if (film) {
      pickFilm();
      if (phone.addEventListener) phone.addEventListener("change", pickFilm);
    }

    function isFilm(i) { return film && slides[i].hasAttribute("data-video-slide"); }

    function go(next) {
      index = (next + slides.length) % slides.length;
      // Transition first: a drag leaves it at "none", and setting the transform
      // before restoring it would jump straight to the new slide.
      track.style.transition = "transform .6s cubic-bezier(.5,0,.2,1)";
      track.style.transform = "translateX(" + (-index * 100) + "%)";
      dots.forEach(function (d, i) { d.setAttribute("aria-selected", i === index ? "true" : "false"); });
      slides.forEach(function (s, i) {
        if (i === index) s.removeAttribute("aria-hidden");
        else s.setAttribute("aria-hidden", "true");
      });
      if (film) {
        if (isFilm(index)) { film.currentTime = 0; playFilm(); }
        else { film.pause(); }
      }
      schedule();
    }
    // The film holds its slide for one full play, then the images take their
    // usual turn; the loop attribute covers anyone who pauses on it.
    function schedule() {
      clearTimeout(timer);
      if (reduced || paused) return;
      var ms = IMAGE_MS;
      if (isFilm(index)) {
        ms = film.duration && isFinite(film.duration) ? film.duration * 1000 + 300 : 10500;
      }
      timer = setTimeout(function () { go(index + 1); }, ms);
    }
    function start() { paused = false; schedule(); }
    function stop() { paused = true; clearTimeout(timer); }
    if (film) {
      film.addEventListener("loadedmetadata", function () { if (isFilm(index)) schedule(); });
    }

    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });

    // Round 8 item 2: the hero can be dragged. It used to accept a flick on a
    // touch screen only, and ignored the mouse entirely. Now a press and drag
    // moves the pictures with the pointer on any device, and letting go either
    // completes the change or snaps back, so it is obvious the hero responds to
    // being pulled. Vertical movement is still left to the page (touch-action:
    // pan-y in the CSS), and a drag swallows the click that follows it so the
    // slide's link is not opened by accident.
    var viewport = $(".hero-viewport", root);
    var sx = null, sy = 0, dragging = false, swiped = false, width = 0;

    function setOffset(dx) {
      track.style.transition = "none";
      track.style.transform = "translateX(calc(" + (-index * 100) + "% + " + dx + "px))";
    }
    function settle() {
      track.style.transition = "transform .45s cubic-bezier(.5,0,.2,1)";
      track.style.transform = "translateX(" + (-index * 100) + "%)";
    }

    viewport.addEventListener("pointerdown", function (e) {
      // Only a primary press, and never on the dots or a button inside a slide.
      if (e.button) return;
      sx = e.clientX; sy = e.clientY;
      dragging = false; swiped = false;
      width = viewport.clientWidth || 1;
      stop();
    });
    viewport.addEventListener("pointermove", function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!dragging) {
        // Wait until the gesture has declared itself horizontal, so a vertical
        // scroll that starts on the hero still scrolls the page.
        if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy)) return;
        dragging = true;
        if (viewport.setPointerCapture) {
          try { viewport.setPointerCapture(e.pointerId); } catch (err) { /* older browsers */ }
        }
      }
      e.preventDefault();
      // Resist at the two ends, so the carousel feels bounded rather than broken.
      var atEnd = (index === 0 && dx > 0) || (index === slides.length - 1 && dx < 0);
      setOffset(atEnd ? dx * 0.35 : dx);
    });
    function release(e) {
      if (sx === null) return;
      var dx = e.clientX - sx;
      var moved = dragging;
      sx = null; dragging = false;
      if (moved) {
        swiped = true;
        // A short flick counts as much as a long drag: a fifth of the hero, or
        // 40px, whichever is smaller.
        var need = Math.min(width * 0.2, 40);
        if (Math.abs(dx) > need) go(index + (dx < 0 ? 1 : -1));
        else settle();
      }
      start();
    }
    viewport.addEventListener("pointerup", release);
    viewport.addEventListener("pointercancel", function () {
      if (sx === null) return;
      sx = null;
      if (dragging) { dragging = false; settle(); }
      start();
    });
    // A mouse drag on a picture otherwise starts the browser's own image drag.
    viewport.addEventListener("dragstart", function (e) { e.preventDefault(); });
    viewport.addEventListener("click", function (e) {
      if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; }
    }, true);

    // At 2 seconds a slide, pausing on hover would stop the hero whenever the
    // mouse rests on it, so only keyboard focus pauses it.
    root.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) stop(); });
    root.addEventListener("focusout", start);
    playFilm();
    start();
  }

  function initOffer() {
    var strip = $("[data-offer]");
    if (!strip) return;
    var hours = parseFloat(strip.getAttribute("data-hours")) || 11;
    var period = hours * 3600 * 1000;
    var KEY = "uk:offer-end";
    var end = 0;
    try { end = parseInt(localStorage.getItem(KEY), 10) || 0; } catch (e) { /* private mode */ }
    function save() { try { localStorage.setItem(KEY, String(end)); } catch (e) { /* private mode */ } }
    var now = Date.now();
    // first visit, a tampered value, or a window that has run out: a fresh 11 h
    if (!end || end <= now || end - now > period) end = now + period;
    save();

    var clocks = $$("[data-offer-time]", strip);
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function tick() {
      var left = end - Date.now();
      if (left <= 0) {
        end = Date.now() + period;
        save();
        left = period;
      }
      var t = Math.ceil(left / 1000);
      var text = pad(Math.floor(t / 3600)) + "h " + pad(Math.floor(t / 60) % 60) + "m " + pad(t % 60) + "s";
      clocks.forEach(function (el) { el.textContent = text; });
    }
    tick();
    setInterval(tick, 1000);
  }

  function initSwipe() {
    var sec = $("[data-swipe]");
    if (!sec) return;
    var card = $(".swipe-card-red", sec);
    var hintText = $("[data-swipe-hint-text]", sec);
    var pop = $("[data-swipe-pop]", sec);
    var again = $("[data-swipe-reset]", sec);
    if (!card) return;
    var HINT = hintText ? hintText.textContent : "";
    var REJECTED = sec.getAttribute("data-rejected") || "You rejected the red flag";
    var popTimer;

    function done() { return sec.hasAttribute("data-swiped"); }

    function reject() {
      card.classList.remove("is-dragging");
      card.style.transform = "";
      sec.setAttribute("data-swiped", "-1");
      if (hintText) hintText.textContent = "Green flag";
      if (pop) {
        pop.textContent = REJECTED + " 🎉";
        pop.classList.remove("is-on");
        void pop.offsetWidth;            // restart the pop animation
        pop.classList.add("is-on");
        // Round 8 item 3: it says its piece and gets out of the way. The
        // founders asked for a second and a half; round 7 had it at half a
        // second, which was gone before it had been read.
        clearTimeout(popTimer);
        popTimer = setTimeout(function () { pop.classList.remove("is-on"); }, 1500);
      }
      if (again) again.hidden = false;
    }
    function reset() {
      sec.removeAttribute("data-swiped");
      if (hintText) hintText.textContent = HINT;
      if (pop) { clearTimeout(popTimer); pop.classList.remove("is-on"); pop.textContent = ""; }
      if (again) again.hidden = true;
    }

    $$("[data-swipe-go]", sec).forEach(function (b) {
      b.addEventListener("click", function () {
        if (done()) reset(); else reject();
      });
    });
    if (again) again.addEventListener("click", reset);

    // drag with mouse or finger; vertical movement still scrolls the page
    var x0 = null, dx = 0;
    card.addEventListener("pointerdown", function (e) {
      if (done()) return;
      x0 = e.clientX; dx = 0;
      card.classList.add("is-dragging");
      if (card.setPointerCapture) card.setPointerCapture(e.pointerId);
    });
    card.addEventListener("pointermove", function (e) {
      if (x0 === null) return;
      dx = e.clientX - x0;
      // only left is the way out; to the right it drags stiffly
      var shown = dx < 0 ? dx : dx * 0.25;
      card.style.transform = "translateX(" + shown + "px) rotate(" + (shown / 18) + "deg)";
    });
    function release() {
      if (x0 === null) return;
      x0 = null;
      card.classList.remove("is-dragging");
      if (dx < -70) reject();
      else card.style.transform = "";
    }
    card.addEventListener("pointerup", release);
    card.addEventListener("pointercancel", release);
    card.addEventListener("dragstart", function (e) { e.preventDefault(); });

    // Round 8 item 3: no self-swiping. The founders asked for the auto swipe
    // on scroll to go, for the second time (round 7 item 3 removed it and it was
    // put back the same day). The IntersectionObserver that swiped the card for
    // anyone who only scrolled, the scroll listener that swiped it partway
    // through the sticky hold, and the hold itself are all gone. The card moves
    // when it is dragged or when the button is pressed, and at no other time.
  }

  function initInviewPlay() {
    $$("video[data-inview-play]").forEach(function (v) {
      v.muted = true;
      if (!window.IntersectionObserver) { v.play(); return; }
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            var kick = v.play();
            if (kick && kick.catch) kick.catch(function () {});
          } else { v.pause(); }
        });
      }, { threshold: 0.3 }).observe(v);
    });
  }

  function initRails() {
    $$("[data-rail]").forEach(function (wrap) {
      var track = $("[data-rail-track]", wrap);
      var prev = $("[data-rail-prev]", wrap);
      var next = $("[data-rail-next]", wrap);
      if (!track) return;

      function step() {
        var card = track.firstElementChild;
        // One card plus the gap, so a click lands the next card at the edge
        // rather than half of one.
        return card ? card.getBoundingClientRect().width + 24 : 300;
      }

      function sync() {
        var max = track.scrollWidth - track.clientWidth;
        // 2px of slack: sub-pixel layout means scrollLeft rarely hits max exactly.
        if (prev) prev.hidden = track.scrollLeft <= 2;
        if (next) next.hidden = track.scrollLeft >= max - 2;
      }

      function go(dir) {
        track.scrollBy({ left: dir * step(), behavior: "smooth" });
      }

      if (prev) prev.addEventListener("click", function () { go(-1); });
      if (next) next.addEventListener("click", function () { go(1); });
      track.addEventListener("scroll", sync, { passive: true });
      window.addEventListener("resize", sync);
      sync();
    });
  }

  function initVideos() {
    var cards = $$(".video-card");

    function silence(except) {
      cards.forEach(function (c) {
        if (c === except) return;
        var v = $("video", c);
        if (v) { v.muted = true; }
        c.classList.remove("is-loud");
      });
    }

    cards.forEach(function (card) {
      var video = $("video", card);
      var btn = $(".video-sound", card);
      if (!video) return;

      // The clips are muted so browsers will start them without a gesture --
      // an autoplaying clip with sound is blocked everywhere. Sound is opt-in.
      video.muted = true;

      function play() {
        var kick = video.play();
        if (kick && kick.catch) { kick.catch(function () {}); }
      }

      // The About-page clips are 50 seconds each and carry preload="none", so
      // they cost nothing until they are actually on screen. Everything else
      // starts straight away, as it did before.
      if (video.hasAttribute("data-autoplay-in-view") && window.IntersectionObserver) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { play(); }
            else { video.pause(); video.muted = true; card.classList.remove("is-loud"); }
          });
        }, { threshold: 0.35 }).observe(card);
      } else {
        play();
      }

      function toggle() {
        var loud = video.muted;
        if (loud) { silence(card); }
        video.muted = !loud;
        card.classList.toggle("is-loud", loud);
        if (loud) {
          video.play();
          btn.setAttribute("aria-label", "Mute this testimonial");
        } else {
          btn.setAttribute("aria-label", "Unmute this testimonial");
        }
      }

      if (btn) { btn.addEventListener("click", toggle); }
      // On an Instagram card the picture is a link out (item 17), so only the
      // speaker button toggles sound there -- clicking the clip follows the link.
      if (!card.classList.contains("journey-card")) {
        video.addEventListener("click", toggle);
      }
    });
  }

  function initDrawer() {
    var drawer = $("#drawer");
    if (!drawer) return;
    var toggle = $("[data-open-drawer]");

    function open() {
      drawer.setAttribute("data-open", "true");
      if (toggle) toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      var first = drawer.querySelector("a");
      if (first) first.focus();
    }
    function close() {
      drawer.setAttribute("data-open", "false");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (toggle) toggle.focus();
    }
    if (toggle) toggle.addEventListener("click", open);
    $$("[data-close-drawer]").forEach(function (b) { b.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.getAttribute("data-open") === "true") close();
    });
  }

  function initSearch() {
    var dialog = $("#search-dialog");
    var openBtn = $("[data-open-search]");
    if (!dialog || !openBtn || !dialog.showModal) return;
    var input = $("#search-input");
    var results = $("#search-results");
    var form = $("#search-form");

    /* Round 10 item 1: Enter, and the magnifier beside the box, resolve the
       whole query to a page instead of leaving the shopper on the grid. A query
       that names one of the six categories -- "bottle", "bottles", "sipper",
       "kada", "gift set" -- opens that category's page; one that names an
       edition opens the category scrolled to it. Before this, the only submit
       in the form was the close cross, so Enter shut the search.

       The table is rendered into the page by build_site.py (jump_table), so it
       is there whether or not catalog.json has arrived, and a word that could
       mean two categories was struck from it at build time: those keep showing
       the results grid, which is where a shopper picks between them. */
    var jump = [];
    var filler = {};
    try { jump = JSON.parse(results.getAttribute("data-jump") || "[]"); } catch (e) { jump = []; }
    (results.getAttribute("data-filler") || "").split(" ").forEach(function (w) {
      if (w) filler[w] = 1;
    });

    // One edit apart, counting a swap of two neighbours as one: that covers
    // "bottel" for "bottle" and "tumblr" for "tumbler", the misspellings people
    // actually type. Both words under five letters is left alone -- at that
    // length one edit reaches a different word ("jugs" is not "mugs"), and the
    // short category words are all spelled out in the table anyway.
    function near(a, b) {
      if (a === b) return true;
      var la = a.length, lb = b.length;
      if (la - lb > 1 || lb - la > 1) return false;
      if (la < 5 && lb < 5) return false;
      var i = 0;
      while (i < la && i < lb && a.charAt(i) === b.charAt(i)) i++;
      if (i === la || i === lb) return true;          // one is the other plus a letter
      if (la === lb) {
        if (a.slice(i + 1) === b.slice(i + 1)) return true;             // one letter differs
        return a.charAt(i) === b.charAt(i + 1) && a.charAt(i + 1) === b.charAt(i) &&
          a.slice(i + 2) === b.slice(i + 2);                            // two swapped
      }
      return la > lb ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
    }

    function matches(terms, word) {
      for (var i = 0; i < terms.length; i++) {
        if (terms[i] === word || near(terms[i], word)) return true;
      }
      return false;
    }

    // The query must be nothing but words belonging to one page, once the words
    // that name no category are dropped ("copper", "buy", "online"). "copper
    // bottles" and "shop jars online" are a page; "leo bottle" is not, because
    // "leo" is left over, and that is a product search, not a category.
    //
    // An edition row is allowed its category's words too, so "zodiac bottles"
    // counts as one query; the row that matched the most words of its own then
    // wins, which is what keeps plain "bottles" on the category page rather than
    // splitting four ways between its editions.
    function destination(q) {
      var words = q.toLowerCase().replace(/[^a-z0-9\s]+/g, " ").split(/\s+/).filter(Boolean);
      if (!words.length) return "";
      var best = null, bestScore = 0, tied = false;
      for (var i = 0; i < jump.length; i++) {
        var row = jump[i], own = 0, left = 0;
        for (var w = 0; w < words.length; w++) {
          if (matches(row.terms, words[w])) own++;
          else if (!(row.under && matches(row.under, words[w])) && !filler[words[w]]) left++;
        }
        if (!own || left) continue;
        if (own > bestScore) { best = row.url; bestScore = own; tied = false; }
        else if (own === bestScore && row.url !== best) tied = true;
      }
      return tied ? "" : (best || "");     // two pages fit it equally: show the grid
    }

    function submit() {
      var q = input.value.trim();
      var url = destination(q);
      if (!url) {
        // Not a category. One product and one only: open it. Anything else
        // stays put with the grid showing, which is what was typed for.
        var hits = ranked(q);
        if (hits.length === 1) url = hits[0].url;
      }
      if (!url) { render(input.value); input.focus(); return; }
      dialog.close();
      window.location.href = ROOT + url;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      submit();
    });
    $("[data-close-search]").addEventListener("click", function () { dialog.close(); });

    openBtn.addEventListener("click", function () {
      dialog.showModal();
      input.focus();
      // Round 9 item 10: opening the search with nothing typed offers a few
      // products to start from, and a different few each time it is opened.
      render(input.value);
    });

    // Round 8 item 12: each word of the query is matched on its own against
    // everything the product says about itself (build_site.py search_text), so
    // "blue jar" finds a jar whose colourway is blue even though those two
    // words are nowhere adjacent, and "gift" or "water" find something at all.
    // Matching the query as one substring of name + category + edition, which
    // is what it did before, found only what was already named on the tile.
    // Words are matched at the start of a word, not anywhere inside one. Plain
    // substring matching made "ring" hit every product whose copy says "bring",
    // which is most of them. A prefix still catches the plurals and the tenses
    // that matter -- "jar" finds "jars", "engrav" finds "engraved".
    function has(haystack, word) { return (" " + haystack).indexOf(" " + word) > -1; }

    function score(p, words) {
      var text = p.t || (p.name + " " + p.category + " " + p.edition).toLowerCase();
      var name = p.name.toLowerCase();
      var keys = p.k || "";
      var points = 0;
      for (var i = 0; i < words.length; i++) {
        if (!has(text, words[i])) return -1;            // every word must appear
        // a word in the name counts for more than one buried in a description,
        // so "leo" leads with the Leo bottle rather than whatever mentions Leo,
        // and a word this category is known by ("gift") beats a passing mention
        if (name.indexOf(words[i]) === 0) points += 4;
        else if (has(name, words[i])) points += 3;
        else if (has(keys, words[i])) points += 2;
        else points += 1;
      }
      return points;
    }

    // Round 9 item 10: what to offer before anything has been typed. One
    // product from each category first, so the suggestions show the range
    // rather than nine bottles, then filled out at random from the rest.
    var GRID = 9;
    function shuffled(list) {
      var a = list.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    function recommended() {
      var pool = shuffled(catalog), seen = {}, first = [], rest = [];
      pool.forEach(function (p) {
        var c = p.category || "";
        if (!seen[c]) { seen[c] = 1; first.push(p); } else { rest.push(p); }
      });
      return first.concat(rest).slice(0, GRID);
    }

    // Every product the query matches, best first. Shared, so what Enter opens
    // when there is exactly one match is the same product the grid is showing.
    function ranked(q) {
      q = (q || "").trim().toLowerCase();
      if (!q) return [];
      var words = q.split(/\s+/).filter(Boolean);
      return catalog.map(function (p) { return { p: p, s: score(p, words) }; })
        .filter(function (h) { return h.s >= 0; })
        .sort(function (a, b) { return b.s - a.s; })
        .map(function (h) { return h.p; });
    }

    function render(q) {
      q = q.trim().toLowerCase();
      var hits = q ? ranked(q) : recommended();
      var total = hits.length;
      hits = hits.slice(0, GRID);
      if (!hits.length) {
        results.innerHTML = '<p class="search-empty">Nothing matches “' + esc(q) + '”. Try “zodiac”, “jar” or “engrave”.</p>';
        return;
      }
      // Round 9 item 9: the hits are product tiles in a three-across grid --
      // picture, name, price -- rather than a list of rows.
      var head = q
        ? (total > hits.length
            ? '<p class="search-head">Closest ' + hits.length + ' of ' + total + ' matches</p>' : "")
        : '<p class="search-head">Popular right now</p>';
      results.innerHTML = head + '<div class="search-grid">' + hits.map(function (p) {
        return '<a class="search-tile" href="' + esc(ROOT + p.url) + '">' +
          '<span class="search-tile-media"><img src="' + esc(ROOT + p.img) + '" alt="" loading="lazy"></span>' +
          '<span class="search-tile-name">' + esc(p.name) + '</span>' +
          '<span class="search-tile-meta">' + esc(p.edition || p.category) + '</span>' +
          '<span class="search-tile-price">' + rupees(p.price) + '</span></a>';
      }).join("") + '</div>';
    }

    var debounce;
    input.addEventListener("input", function () {
      clearTimeout(debounce);
      debounce = setTimeout(function () { render(input.value); }, 120);
    });
  }

  function initShop() {
    var toolbar = $("[data-filter]");
    if (!toolbar) return;
    var count = $("[data-shop-count]");

    $$("[data-filter]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var want = chip.getAttribute("data-filter");
        $$("[data-filter]").forEach(function (c) { c.classList.toggle("is-active", c === chip); });
        // S11 split the jar colourways into their own pages, so a card is one
        // buyable thing again; data-sellable still covers the combo sets, which
        // kept their variant picker
        var shown = 0;
        $$("[data-category]").forEach(function (section) {
          var on = want === "all" || section.getAttribute("data-category") === want;
          section.hidden = !on;
          if (on) {
            $$(".card", section).forEach(function (card) {
              shown += parseInt(card.getAttribute("data-sellable"), 10) || 1;
            });
          }
        });
        if (count) count.textContent = shown + (shown === 1 ? " item" : " items");
        if (want !== "all") {
          var target = document.getElementById(want);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function addonAmount() {
    var addon = $("[data-addon]");
    return addon && addon.checked
      ? Number(addon.getAttribute("data-addon-price")) || 0 : 0;
  }

  function initZoom() {
    if (!$("[data-zoom-open]")) return null;
    var dlg = document.createElement("dialog");
    if (!dlg.showModal) return null;
    var svg = function (d) {
      return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
    };
    dlg.className = "zoom-dialog";
    dlg.setAttribute("aria-label", "Product image viewer");
    dlg.innerHTML =
      '<div class="zoom-stage"><img alt="" draggable="false"></div>' +
      '<button class="zoom-btn zoom-close" type="button" aria-label="Close viewer">' + svg('<path d="M6 6l12 12M18 6 6 18"/>') + "</button>" +
      '<button class="zoom-btn zoom-prev" type="button" aria-label="Previous image">' + svg('<path d="m15 5-7 7 7 7"/>') + "</button>" +
      '<button class="zoom-btn zoom-next" type="button" aria-label="Next image">' + svg('<path d="m9 5 7 7-7 7"/>') + "</button>" +
      '<div class="zoom-bar">' +
        '<button class="zoom-btn zoom-out" type="button" aria-label="Zoom out">' + svg('<path d="M5 12h14"/>') + "</button>" +
        '<span class="zoom-count" aria-live="polite"></span>' +
        '<button class="zoom-btn zoom-in" type="button" aria-label="Zoom in">' + svg('<path d="M12 5v14M5 12h14"/>') + "</button>" +
      "</div>";
    document.body.appendChild(dlg);

    var stage = $(".zoom-stage", dlg), im = $("img", stage);
    var prevBtn = $(".zoom-prev", dlg), nextBtn = $(".zoom-next", dlg), count = $(".zoom-count", dlg);
    var urls = [], idx = 0, s = 1, tx = 0, ty = 0, MAX = 5, TAP_ZOOM = 2.5;

    function apply(ease) {
      stage.classList.toggle("is-easing", !!ease);
      stage.classList.toggle("is-zoomed", s > 1.01);
      im.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + s + ")";
    }
    // Never let the picture be dragged off: an edge stops at the screen's edge.
    function clamp() {
      var mx = Math.max(0, (im.offsetWidth * s - stage.clientWidth) / 2);
      var my = Math.max(0, (im.offsetHeight * s - stage.clientHeight) / 2);
      tx = Math.min(mx, Math.max(-mx, tx));
      ty = Math.min(my, Math.max(-my, ty));
    }
    // Zoom to scale n while the point under (px, py) stays where it is.
    function zoomAt(n, px, py, ease) {
      n = Math.min(MAX, Math.max(1, n));
      var r = stage.getBoundingClientRect();
      var cx = px - r.left - r.width / 2, cy = py - r.top - r.height / 2;
      tx = cx - (cx - tx) * (n / s);
      ty = cy - (cy - ty) * (n / s);
      s = n;
      if (s === 1) { tx = 0; ty = 0; }
      clamp(); apply(ease);
    }
    function zoomCentre(factor) {
      var r = stage.getBoundingClientRect();
      zoomAt(s * factor, r.left + r.width / 2, r.top + r.height / 2, true);
    }
    function show(i) {
      idx = (i + urls.length) % urls.length;
      s = 1; tx = 0; ty = 0; apply(false);
      im.src = urls[idx];
      var many = urls.length > 1;
      prevBtn.hidden = nextBtn.hidden = !many;
      count.textContent = many ? (idx + 1) + " / " + urls.length : "";
    }

    var pts = {}, drag = null, pinch = null, moved = false, downOnImg = false;
    var dist = function (a, b) { return Math.hypot(a.x - b.x, a.y - b.y); };

    stage.addEventListener("pointerdown", function (e) {
      stage.setPointerCapture(e.pointerId);
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 1) {
        moved = false; downOnImg = e.target === im;
        drag = { x: e.clientX, y: e.clientY, tx: tx, ty: ty };
      } else if (ids.length === 2) {
        pinch = { d: dist(pts[ids[0]], pts[ids[1]]) || 1, s: s };
        drag = null; moved = true;
      }
    });
    stage.addEventListener("pointermove", function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (pinch && ids.length === 2) {
        var a = pts[ids[0]], b = pts[ids[1]];
        zoomAt(pinch.s * dist(a, b) / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2, false);
      } else if (drag) {
        var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
        if (s > 1 && moved) {
          stage.classList.add("is-dragging");
          tx = drag.tx + dx; ty = drag.ty + dy;
          clamp(); apply(false);
        }
      }
    });
    function release(e) {
      if (!pts[e.pointerId]) return;
      delete pts[e.pointerId];
      stage.classList.remove("is-dragging");
      if (pinch) {
        // Lifting one finger of a pinch must not turn into a drag or a tap.
        if (Object.keys(pts).length < 2) pinch = null;
        drag = null;
        return;
      }
      if (!drag || e.type !== "pointerup") { drag = null; return; }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag = null;
      if (!moved) {
        if (s > 1.01) zoomAt(1, e.clientX, e.clientY, true);
        else if (downOnImg) zoomAt(TAP_ZOOM, e.clientX, e.clientY, true);
        else dlg.close();
      } else if (s <= 1.01 && urls.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        show(idx + (dx < 0 ? 1 : -1));
      }
    }
    stage.addEventListener("pointerup", release);
    stage.addEventListener("pointercancel", release);
    stage.addEventListener("wheel", function (e) {
      e.preventDefault();
      zoomAt(s * Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY, false);
    }, { passive: false });

    $(".zoom-close", dlg).addEventListener("click", function () { dlg.close(); });
    prevBtn.addEventListener("click", function () { show(idx - 1); });
    nextBtn.addEventListener("click", function () { show(idx + 1); });
    $(".zoom-in", dlg).addEventListener("click", function () { zoomCentre(1.6); });
    $(".zoom-out", dlg).addEventListener("click", function () { zoomCentre(1 / 1.6); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" && urls.length > 1) show(idx + 1);
      else if (e.key === "ArrowLeft" && urls.length > 1) show(idx - 1);
      else if (e.key === "+" || e.key === "=") zoomCentre(1.6);
      else if (e.key === "-") zoomCentre(1 / 1.6);
      else return;
      e.preventDefault();
    });
    dlg.addEventListener("close", function () { document.documentElement.style.overflow = ""; });
    window.addEventListener("resize", function () { if (dlg.open) { clamp(); apply(false); } });

    return {
      open: function (list, i) {
        urls = list.filter(Boolean);
        if (!urls.length) return;
        show(i > 0 ? i : 0);
        document.documentElement.style.overflow = "hidden";
        dlg.showModal();
      }
    };
  }

  function initProduct() {
    var main = $(".gallery-main img");

    // S10: the swap used to snap, because the new file was assigned straight
    // onto the visible element. Fade out, decode the next one off-screen, then
    // fade back in -- so there is never a blank frame mid-transition.
    function setMain(url) {
      if (!main || !url) return;
      var wrap = main.parentElement;
      var next = new Image();
      next.src = url;
      if (wrap) wrap.classList.add("is-swapping");
      var show = function () {
        main.removeAttribute("srcset");
        main.removeAttribute("sizes");
        main.src = url;
        if (wrap) requestAnimationFrame(function () { wrap.classList.remove("is-swapping"); });
      };
      if (next.decode) { next.decode().then(show, show); }
      else { next.onload = show; next.onerror = show; }
    }

    var zoomBtn = $("[data-zoom-open]");
    var zoom = initZoom();
    // Round 4 item 6: whatever the main image is showing is what the viewer opens.
    function setZoom(url) { if (zoomBtn && url) zoomBtn.setAttribute("data-zoom", url); }

    $$(".gallery-thumb").forEach(function (btn) {
      btn.addEventListener("click", function () {
        $$(".gallery-thumb").forEach(function (b) { b.setAttribute("aria-current", "false"); });
        btn.setAttribute("aria-current", "true");
        setMain(btn.getAttribute("data-full"));
        setZoom(btn.getAttribute("data-zoom"));
      });
    });

    function group(selector, onPick) {
      $$(selector).forEach(function (btn) {
        btn.addEventListener("click", function () {
          $$(selector).forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
          btn.setAttribute("aria-pressed", "true");
          setMain(btn.getAttribute("data-img"));
          setZoom(btn.getAttribute("data-zoom"));
          onPick(btn);
        });
      });
    }

    if (zoom && zoomBtn) {
      var openZoom = function () {
        // The gallery's own images, in order, so the viewer can step through
        // them; a variant photo that is not among them is shown on its own.
        var urls = $$(".gallery-thumb").map(function (b) { return b.getAttribute("data-zoom"); });
        var cur = zoomBtn.getAttribute("data-zoom");
        if (urls.indexOf(cur) < 0) urls = [cur];
        zoom.open(urls, urls.indexOf(cur));
      };
      zoomBtn.addEventListener("click", openZoom);
      if (main) main.addEventListener("click", openZoom);
    }

    // Round 8 item 32: the copper straw add-on. The figure on show is the base
    // price plus whatever is ticked, so a colourway change and the checkbox both
    // go through refreshPrice() rather than writing the text themselves.
    var priceEl = $("[data-price]");
    var addonBox = $("[data-addon]");

    function refreshPrice() {
      if (!priceEl) return;
      var base = Number(priceEl.getAttribute("data-base")) || 0;
      priceEl.textContent = rupees(base + addonAmount());
    }

    group("[data-variant]", function (btn) {
      var name = $("[data-variant-name]");
      if (name) name.textContent = btn.getAttribute("data-name");
      var p = btn.getAttribute("data-price");
      if (priceEl && p) {
        priceEl.setAttribute("data-base", p);
        refreshPrice();
      }
    });

    if (addonBox) addonBox.addEventListener("change", refreshPrice);

    group("[data-print]", function (btn) {
      var name = $("[data-print-name]");
      if (name) name.textContent = btn.getAttribute("data-print");
    });

    var eng = $("[data-engrave]");
    var preview = $("[data-engrave-preview]");
    if (eng && preview) {
      eng.addEventListener("input", function () {
        preview.textContent = eng.value.trim() || "Your name here";
      });
    }

    // the photo field names the file once one is picked, or says why it will not do
    var photo = $("[data-face-photo]");
    if (photo) photo.addEventListener("change", function () { faceCheck(document, true); });

    // a face-illustration card opens the page on the picture it showed
    var look = /^#look-(\d+)$/.exec(location.hash || "");
    var thumb = look && $$(".gallery-thumb")[parseInt(look[1], 10) - 1];
    if (thumb) thumb.click();
  }

  function faceCheck(scope, fileOnly) {
    var FACE_MAX_MB = 10;   // inside, so make_odoo_pack.py lifts it with the function
    var box = $("[data-face]", scope);
    if (!box) return null;
    var input = $("[data-face-photo]", box);
    var label = $("[data-face-file]", box);
    var msg = $("[data-face-msg]", box);
    var file = input && input.files && input.files[0];
    var nameBox = $("[data-face-name]", box);
    var name = nameBox ? nameBox.value.trim() : "";
    var problem = "";
    if (file && !/\.(pdf|jpe?g)$/i.test(file.name) && !/^(application\/pdf|image\/jpe?g)$/i.test(file.type)) {
      problem = "Please upload a PDF or JPG.";
    } else if (file && file.size > FACE_MAX_MB * 1024 * 1024) {
      problem = "That file is over " + FACE_MAX_MB + " MB. Please upload a smaller one.";
    } else if (!fileOnly && !name) {
      problem = "Please write the name to print on the bottle.";
    } else if (!fileOnly && !file) {
      problem = "Please upload your photo.";
    }
    if (label) label.textContent = file ? file.name : "Choose a photo (PDF or JPG)";
    var badFile = !!problem && (fileOnly || !!name);
    box.toggleAttribute("data-invalid", badFile);
    box.toggleAttribute("data-ready", !!file && !problem);
    if (nameBox && !fileOnly) nameBox.setAttribute("aria-invalid", name ? "false" : "true");
    if (problem && file && fileOnly) input.value = "";
    if (msg) { msg.textContent = problem; msg.hidden = !problem; }
    if (problem) {
      if (!fileOnly) box.scrollIntoView({ block: "center", behavior: "smooth" });
      return null;
    }
    return fileOnly ? null : { file: file, name: name };
  }

  // 18 Dec: the Corporate and Wedding pages are gone; old links go to Bulk
  if (/^\/(corporate|wedding)-orders\/?$/.test(location.pathname)) { location.replace("/bulk-orders"); return; }

  function store(kind) {
    try { return window[kind]; } catch (e) { return null; }
  }
  function sget(key) { var s = store("sessionStorage"); try { return s ? s.getItem(key) : null; } catch (e) { return null; } }
  function sset(key, v) { var s = store("sessionStorage"); try { if (s) s.setItem(key, v); } catch (e) { /* private mode */ } }

  var toastTimer;
  function toast(message) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.setAttribute("data-show", "true");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.removeAttribute("data-show"); }, 2600);
  }

  function editing() {
    return document.body.classList.contains("editor_enable");
  }

  /* ---------- header, moving strip, WhatsApp button (every page) ---------- */

  function sessionInfo() {
    try { return (window.odoo && window.odoo.__session_info__) || {}; } catch (e) { return {}; }
  }

  // Odoo's header stays in the page, hidden, because Odoo keeps its cart and
  // wishlist counts up to date in it. Ours reads them from there.
  function odooCount(sel) {
    var el = $("#top " + sel);
    var n = el ? parseInt(el.textContent, 10) : NaN;
    return isNaN(n) ? 0 : n;
  }

  function setCount(attr, n) {
    $$("[" + attr + "]").forEach(function (el) { el.setAttribute("data-count", n); el.textContent = n; });
  }

  function syncCounts() {
    var cart = parseInt(sget("website_sale_cart_quantity"), 10);
    setCount("data-cart-count", isNaN(cart) ? odooCount(".my_cart_quantity") : cart);
    setCount("data-wish-count", odooCount(".my_wish_quantity"));
  }

  function setCartCount(n) {
    sset("website_sale_cart_quantity", n);
    $$("#top .my_cart_quantity").forEach(function (el) { el.textContent = n; el.classList.toggle("d-none", !n); });
    setCount("data-cart-count", n);
  }

  function wishIds() {
    try { return JSON.parse(sget("wishlist_product_ids") || "[]") || []; } catch (e) { return []; }
  }

  // Odoo 19 deletes odoo.__session_info__ once its own code has read it, and
  // its log-out is a form, not a link (founders, 11 Oct: still "Login / Sign
  // Up" after logging in). The user menu in Odoo's hidden header and the
  // session script's own text are what is still there when we look.
  function logoutEl() {
    return $('#top #o_logout, #top form[action*="/web/session/logout"], #top a[href*="/web/session/logout"]');
  }

  function signedIn() {
    var info = sessionInfo();
    if (typeof info.is_public === "boolean") return !info.is_public;
    if (logoutEl()) return true;
    return $$("script:not([src])").some(function (s) {
      return /__session_info__/.test(s.textContent) && /"is_public":\s*false/.test(s.textContent);
    });
  }

  function signedInName() {
    // the logged-in customer's dropdown is the one holding the log-out
    var out = logoutEl();
    var dd = out && out.closest(".dropdown, .o_header_user_menu, li");
    var t = dd && $(".dropdown-toggle", dd);
    var name = t ? t.textContent.replace(/\s+/g, " ").trim() : "";
    var info = sessionInfo();
    return name || info.partner_display_name || info.name || "";
  }

  function showSignedIn() {
    var inside = signedIn();
    $$(".uk-chrome [data-signed-out]").forEach(function (el) { el.hidden = inside; });
    $$(".uk-chrome [data-signed-in]").forEach(function (el) { el.hidden = !inside; });
    if (!inside) return;
    var name = signedInName() || "My account";
    $$(".uk-chrome [data-profile-name]").forEach(function (el) { el.textContent = name.split(" ")[0]; });
    $$(".uk-chrome [data-profile-fullname]").forEach(function (el) { el.textContent = name; });
    $$(".uk-chrome [data-profile-named]").forEach(function (el) { el.hidden = false; });
    $$(".uk-chrome [data-profile-initial]").forEach(function (el) { el.textContent = name.charAt(0).toUpperCase(); });
  }

  function markCurrent() {
    var here = location.pathname.replace(/\/+$/, "") || "/";
    $$(".uk-chrome .nav a, .uk-chrome .drawer-panel > a").forEach(function (a) {
      var to = (a.getAttribute("href") || "").split("#")[0].split("?")[0].replace(/\/+$/, "") || "/";
      var on = to === here || (to === "/shop" && /^\/(shop|copper-|combo-sets|all-products)/.test(here));
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function injectChrome() {
    var wrap = $("#wrapwrap");
    if (!wrap || $(".uk-chrome")) return;
    var box = document.createElement("div");
    box.className = "uk uk-chrome";
    box.innerHTML = CFG.chrome;
    wrap.insertBefore(box, wrap.firstChild);
    document.documentElement.classList.add("uk-has-chrome");
    markCurrent();
    showSignedIn();
    syncCounts();
    // Odoo's own buttons (product page, cart page) update its hidden header;
    // ours follows them
    if (window.MutationObserver) {
      var mo = new MutationObserver(syncCounts);
      $$("#top .my_cart_quantity, #top .my_wish_quantity").forEach(function (el) {
        mo.observe(el, { childList: true, characterData: true, subtree: true });
      });
    }
  }

  /* ---------- sign-up popup ----------
     The preview site's member-coupon popup never came across to Odoo
     (founders, 11 Oct: "Pop up not visible"). On Odoo it offers what the
     founders set up there: free delivery on the first order. Signed-out
     visitors only, once per browser, a few seconds into the visit, never on
     the account, cart or checkout pages. */
  var POP_KEY = "uk:delivery-pop";
  var POP_DELAY_MS = 10 * 1000;

  function initPopup() {
    var chrome = $(".uk-chrome");
    if (!chrome || signedIn()) return;
    if (/^\/(web\/|my(\/|$)|shop\/(cart|checkout|address|payment|confirmation|extra_info))/.test(location.pathname)) return;
    var ls = store("localStorage");
    try { if (ls && ls.getItem(POP_KEY)) return; } catch (e) { /* private mode */ }
    function seen() { try { if (ls) ls.setItem(POP_KEY, "seen"); } catch (e) { /* private mode */ } }

    var back = "?redirect=" + encodeURIComponent(location.pathname + location.search);
    var pop = document.createElement("div");
    pop.className = "signup-pop";
    pop.hidden = true;
    pop.innerHTML =
      '<button class="signup-pop-scrim" type="button" data-close-pop tabindex="-1" aria-label="Close"></button>' +
      '<div class="signup-pop-card" role="dialog" aria-modal="true" aria-labelledby="uk-pop-title">' +
      '<button class="icon-btn signup-pop-x" type="button" data-close-pop aria-label="Close">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
      '<p class="eyebrow">Your first order is on us</p>' +
      '<h2 id="uk-pop-title">Log in &amp; get <span class="signup-pop-off">FREE delivery</span> on your first order</h2>' +
      "<p>Save " + esc(rupees(CFG.deliveryFee || 99)) + " on delivery. Sign up or log in, and your 1st order ships free.</p>" +
      '<div class="signup-pop-actions">' +
      '<a class="btn btn-accent btn-lg" href="/web/signup' + back + '" data-pop-done>Sign up &amp; save ' + esc(rupees(CFG.deliveryFee || 99)) + "</a>" +
      '<a class="btn btn-ghost" href="/web/login' + back + '" data-pop-done>I already have an account</a>' +
      "</div></div>";
    chrome.appendChild(pop);

    var timer = setTimeout(function () {
      pop.hidden = false;
      seen();
      var first = $("a.btn", pop);
      if (first) first.focus({ preventScroll: true });
    }, POP_DELAY_MS);
    function close() { clearTimeout(timer); pop.hidden = true; seen(); }
    $$("[data-close-pop], [data-pop-done]", pop).forEach(function (el) { el.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !pop.hidden) close(); });
  }

  /* ---------- Secret Santa (Muskan, 16 Dec) ----------
     For everyone, signed in or not. Signed out: "Santa left something for
     you. Login to unwrap", once per visit, a few seconds in. Signed in, which
     is where the login button brings them back to: the congratulations, once
     per browser. While it is on, the free-delivery popup above stands down.
     The gift email is the founders' to send from Odoo; the site only says so.
     Off when site.json santa.on is false (CFG.santa is then null). */
  var SANTA_WON = "uk:santa-won";      // localStorage: congratulated already
  var SANTA_ASKED = "uk:santa-asked";  // sessionStorage: asked on this visit

  // the gift box in Muskan's creative: gold box, red ribbon and bow, a burst
  // of little lines either side
  var SANTA_GIFT =
    '<svg class="santa-gift" viewBox="0 0 160 110" width="150" height="104" aria-hidden="true">' +
    '<defs><linearGradient id="ukgb" x1="0" x2="1"><stop offset="0" stop-color="#F9B544"/><stop offset=".55" stop-color="#F29A2E"/><stop offset="1" stop-color="#D9761C"/></linearGradient>' +
    '<linearGradient id="ukgl" x1="0" x2="1"><stop offset="0" stop-color="#FBC35A"/><stop offset="1" stop-color="#E4862A"/></linearGradient></defs>' +
    '<g class="santa-burst" stroke="#E03A2F" stroke-width="3.2" stroke-linecap="round">' +
    '<path d="M30 40 20 34M27 55H14M30 70 20 76M130 40l10-6M133 55h13M130 70l10 6"/></g>' +
    '<g class="santa-box">' +
    '<rect x="50" y="52" width="60" height="50" rx="3" fill="url(#ukgb)"/>' +
    '<rect x="45" y="40" width="70" height="15" rx="3" fill="url(#ukgl)"/>' +
    '<rect x="74" y="40" width="12" height="62" fill="#D7262B"/>' +
    '<rect x="50" y="55" width="60" height="4" fill="#000" opacity=".12"/>' +
    '<path d="M80 40c-6-14-24-20-26-10-2 8 14 11 26 10Z" fill="#E0322F"/>' +
    '<path d="M80 40c6-14 24-20 26-10 2 8-14 11-26 10Z" fill="#C81E25"/>' +
    '<path d="M80 40c-5 6-10 14-14 20M80 40c5 6 10 14 14 20" stroke="#D7262B" stroke-width="5" stroke-linecap="round" fill="none"/>' +
    '<circle cx="80" cy="39" r="5.5" fill="#B3171E"/></g></svg>';

  function initSanta() {
    var S = CFG.santa;
    var chrome = $(".uk-chrome");
    if (!S || !chrome) return false;
    if (/^\/(web\/|shop\/(checkout|address|payment|confirmation|extra_info))/.test(location.pathname)) return true;
    var ls = store("localStorage");
    var lget = function (k) { try { return ls ? ls.getItem(k) : null; } catch (e) { return null; } };
    var lset = function (k) { try { if (ls) ls.setItem(k, "1"); } catch (e) { /* private mode */ } };
    var inside = signedIn();
    // the strip says "Login to know your offer"; signed in, it opens the shop
    if (inside) $$(".uk [data-santa-strip]").forEach(function (a) { a.setAttribute("href", CFG.links.shop); });
    if (inside ? lget(SANTA_WON) : sget(SANTA_ASKED)) return true;

    var back = "?redirect=" + encodeURIComponent(location.pathname + location.search);
    var onShop = /^\/shop/.test(location.pathname);
    var flakes = "";
    for (var f = 0; f < 26; f++) {
      flakes += '<i style="--x:' + Math.round(Math.random() * 100) + "%;--d:" + (6 + Math.random() * 7).toFixed(1) +
        "s;--w:" + (-Math.random() * 12).toFixed(1) + "s;--s:" + (3 + Math.round(Math.random() * 5)) + 'px"></i>';
    }
    var user = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
    var pop = document.createElement("div");
    pop.className = "signup-pop santa-pop" + (inside ? " santa-won" : "");
    pop.hidden = true;
    pop.innerHTML =
      '<button class="signup-pop-scrim" type="button" data-close-pop tabindex="-1" aria-label="Close"></button>' +
      '<div class="santa-snow" aria-hidden="true">' + flakes + "</div>" +
      '<div class="signup-pop-card" role="dialog" aria-modal="true" aria-labelledby="uk-santa-title">' +
      '<button class="santa-x" type="button" data-close-pop aria-label="Close">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
      SANTA_GIFT +
      (inside
        ? '<h2 id="uk-santa-title">' + esc(S.won_title) + '</h2><p class="santa-sub">' + esc(S.won) + "</p>" +
          '<a class="santa-btn" href="' + CFG.links.shop + '"' +
          (onShop ? " data-close-pop" : " data-pop-done") + ">" + esc(S.won_button) + "</a>"
        : '<h2 id="uk-santa-title">' + esc(S.ask) + "</h2>" +
          (S.ask_sub ? '<p class="santa-sub">' + esc(S.ask_sub) + "</p>" : "") +
          '<a class="santa-btn" href="/web/login' + back + '" data-pop-done>' + user + "<span>" +
          esc(S.ask_button) + "</span></a>") +
      "</div>";
    chrome.appendChild(pop);

    var timer = setTimeout(function () {
      pop.hidden = false;
      if (inside) lset(SANTA_WON); else sset(SANTA_ASKED, "1");
      // focus the card, not the button, so no focus ring shows until a key is used
      var card = $(".signup-pop-card", pop);
      if (card) { card.setAttribute("tabindex", "-1"); card.focus({ preventScroll: true }); }
    }, inside ? 700 : 4000);
    function close(e) {
      if (e && e.currentTarget.tagName === "A" && e.currentTarget.hasAttribute("data-close-pop")) e.preventDefault();
      clearTimeout(timer); pop.hidden = true;
    }
    $$("[data-close-pop], [data-pop-done]", pop).forEach(function (el) { el.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !pop.hidden) close(); });
    return true;
  }

  /* ---------- the home page's hero and offer strip ----------
     The home page is pasted into Odoo, so changing its hero used to mean
     pasting again. Its hero carousel and the offer strip under it are now
     drawn fresh from the live repo over the pasted copies (Muskan, 16 Dec:
     the face-illustration slide in, the zodiac slide out, the Secret Santa
     strip in). If the fetch fails the pasted ones simply stay. */
  function freshHome() {
    var hero = $(".uk section.hero[data-carousel]");
    if (!hero) return Promise.resolve();
    return fragment("h/home-top.html").then(function (h) {
      var tmp = document.createElement("div");
      tmp.innerHTML = h;
      var newHero = $("section.hero", tmp);
      var newOffer = $("a.offer", tmp);
      var oldOffer = $(".uk a.offer[data-offer]");
      if (newHero) hero.replaceWith(newHero);
      if (newOffer && oldOffer) oldOffer.replaceWith(newOffer);
      fixLinks((newHero || hero).parentNode);
      if (CFG.santa && signedIn()) $$(".uk [data-santa-strip]").forEach(function (el) { el.setAttribute("href", CFG.links.shop); });
    }).catch(function () { /* the pasted hero stays */ });
  }

  /* ---------- Odoo's catalogue ---------- */

  // Read off Odoo's shop grid: name, address, ids, price, sold out. One page of
  // the grid per request, so a large catalogue is a few requests, then kept
  // for ten minutes so moving between pages does not repeat it.
  var CACHE = "uk:odoo-products";
  var CACHE_MS = 10 * 60 * 1000;

  function money(el) {
    if (!el) return 0;
    return parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0;
  }

  function readGrid(doc) {
    return $$("article.oe_product_cart", doc).map(function (card) {
      var a = $(".o_wsale_products_item_title a", card) || $("a.oe_product_image_link", card);
      var href = a ? a.getAttribute("href") : "";
      var wish = $("[data-product-template-id]", card);
      var tmpl = wish ? parseInt(wish.getAttribute("data-product-template-id"), 10) : NaN;
      if (isNaN(tmpl)) { var m = /-(\d+)(?:[?#].*)?$/.exec(href); tmpl = m ? parseInt(m[1], 10) : 0; }
      var pidEl = $("[data-product-id]", card) || $('input[name="product_id"]', card);
      var pid = pidEl ? parseInt(pidEl.getAttribute("data-product-id") || pidEl.value, 10) : 0;
      var priceBox = $(".product_price", card);
      var sale = priceBox && ($('[data-oe-expression*="price_reduce"] .oe_currency_value', priceBox) ||
                              $(".oe_currency_value", priceBox));
      var base = priceBox && $("del .oe_currency_value", priceBox);
      var ribbon = $(".o_ribbons, .o_wsale_ribbon", card);
      var pic = $("img", card);
      return {
        img: pic ? (pic.getAttribute("src") || "").split("?")[0] : "",
        name: (card.getAttribute("aria-label") || (a ? a.textContent : "")).replace(/\s+/g, " ").trim(),
        url: href.split("?")[0],
        tmpl: tmpl, pid: pid || 0,
        price: money(sale), mrp: money(base),
        label: ribbon ? ribbon.textContent.replace(/\s+/g, " ").trim() : "",
        soldOut: !!(ribbon && /sold\s*out|out\s*of\s*stock/i.test(ribbon.textContent))
      };
    }).filter(function (p) { return p.url && p.name; });
  }

  function fetchGrid() {
    var seen = {}, all = [];
    function page(url, left) {
      return fetch(url, { credentials: "same-origin" })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (html) {
          var doc = new DOMParser().parseFromString(html, "text/html");
          readGrid(doc).forEach(function (p) { if (!seen[p.url]) { seen[p.url] = 1; all.push(p); } });
          if (!all.cats) {
            var cs = {};
            all.cats = $$('a[href*="/shop/category/"]', doc).map(function (a) {
              return { name: a.textContent.replace(/\s+/g, " ").trim(), url: a.getAttribute("href").split("?")[0] };
            }).filter(function (c) { if (!c.name || cs[c.url]) return false; cs[c.url] = 1; return true; });
          }
          var next = $('.products_pager a.page-link[rel="next"], .products_pager li.page-item:not(.disabled) a[rel="next"]', doc);
          if (!next) {
            // pagers without rel="next": the link after the active page
            var act = $(".products_pager li.page-item.active", doc);
            var sib = act && act.nextElementSibling;
            next = sib && !sib.classList.contains("disabled") ? $("a", sib) : null;
          }
          var to = next && next.getAttribute("href");
          if (to && left > 0 && to !== url) return page(to, left - 1);
          return all;
        });
    }
    return page("/shop?ppg=120", 12);
  }

  // A product she has just added may have no photo in Odoo yet. Odoo then serves
  // a grey "placeholder" file from the same kind of address, so ask for the file
  // name; ours stays up until she uploads one. Only products added since 19 Dec.
  function markNoPhoto(list) {
    return Promise.all(list.filter(function (o) { return o.img && o.tmpl > 141; }).map(function (o) {
      return fetch(o.img, { method: "HEAD", credentials: "same-origin" }).then(function (r) {
        if (/placeholder/i.test(r.headers.get("content-disposition") || "")) { o.img = ""; o.noPhoto = true; }
      }).catch(function () { /* treat it as a real photo */ });
    })).then(function () { return list; });
  }

  function odooProducts() {
    try {
      var c = JSON.parse(sget(CACHE) || "null");
      if (c && Date.now() - c.t < CACHE_MS && c.list && c.list.length) { odooCats = c.cats || []; return Promise.resolve(c.list); }
    } catch (e) { /* stale or broken cache: read again */ }
    return fetchGrid().then(markNoPhoto).then(function (list) {
      if (!list.length) return list;     // don't keep "nothing" for ten minutes
      sset(CACHE, JSON.stringify({ t: Date.now(), list: list, cats: list.cats || [] }));
      odooCats = list.cats || [];
      return list;
    });
  }

  // Our names and Odoo's need not be the same: "Leo Copper Bottle" here is
  // "Leo" in Odoo, "God's Favourite Child Copper Bottle" is "God's Favourite".
  // Exact first, then with the words every bottle shares taken off, then one
  // name's words all inside the other's, but only when that picks exactly one.
  function norm(s) {
    return String(s || "").toLowerCase().replace(/&/g, " and ").replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, " ").trim();
  }
  function core(s) {
    return norm(s).replace(/\b(copper|bottles?|and)\b/g, " ").replace(/\s+/g, " ").trim();
  }
  function within(small, big) {
    var b = " " + big + " ";
    return small.split(" ").every(function (w) { return b.indexOf(" " + w + " ") > -1; });
  }

  function matchProducts(ours, odoo) {
    var map = {}, taken = {};
    var byNorm = {}, byCore = {};
    // the copper straw is an add-on, sold with a tumbler, never a card of ours
    odoo = odoo.filter(function (o) { return !/\bstraw\b/i.test(o.name); });
    odoo.forEach(function (o) {
      (byNorm[norm(o.name)] = byNorm[norm(o.name)] || []).push(o);
      (byCore[core(o.name)] = byCore[core(o.name)] || []).push(o);
    });
    function claim(id, o) { map[id] = o; taken[o.url] = 1; }
    // pass 0: Odoo's own product number, which a rename does not change
    ours.forEach(function (p) {
      var n = CFG.ids && CFG.ids[p.id];
      var hit = n && odoo.filter(function (o) { return o.tmpl === n; })[0];
      if (hit) claim(p.id, hit);
    });
    // pass 1: a name the founders pinned, or an exact match
    ours.forEach(function (p) {
      if (map[p.id]) return;
      var pinned = CFG.names[p.id];
      var hit = (pinned && byNorm[norm(pinned)]) || byNorm[norm(p.name)] || byCore[core(p.name)];
      if (hit && hit.length === 1 && !taken[hit[0].url]) claim(p.id, hit[0]);
    });
    // pass 2: one name contained in the other, unambiguous both ways
    ours.forEach(function (p) {
      if (map[p.id]) return;
      var mine = core(p.name);
      if (!mine) return;
      var hits = odoo.filter(function (o) {
        var theirs = core(o.name);
        return !taken[o.url] && theirs && (within(theirs, mine) || within(mine, theirs));
      });
      if (hits.length !== 1) return;
      var rivals = ours.filter(function (q) {
        if (map[q.id] || q.id === p.id) return false;
        var c = core(q.name), t = core(hits[0].name);
        return within(t, c) || within(c, t);
      });
      if (!rivals.length) claim(p.id, hits[0]);
    });
    return map;
  }

  function rupees(n) {
    return "₹" + Number(n || 0).toLocaleString("en-IN");
  }
  // site.js has its own; its regex holds both quote marks, which the brace
  // matcher in make_odoo_pack.py would read as the start of a string
  function esc(s) {
    var map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return map[c]; });
  }

  /* ---------- our product cards, wired to Odoo ---------- */

  function cardOf(el) { return el.closest("article.card[data-product]"); }

  function wireCards() {
    var wished = wishIds();
    // product links outside the cards: hero slides, gifting picks
    $$(".uk a[data-uk-pid]").forEach(function (a) {
      var o = oById[a.getAttribute("data-uk-pid")];
      a.setAttribute("href", o ? o.url : soonUrl(a.getAttribute("data-uk-pid")));
    });
    $$(".uk article.card[data-product]").forEach(function (card) {
      var id = card.getAttribute("data-product");
      var o = oById[id];
      // a face-illustration card opens the page on its own picture
      var look = card.getAttribute("data-look");
      var tail = look ? "#look-" + look : "";
      var add = $("[data-add]", card);
      var wish = $("[data-wish]", card);
      if (!o) {
        if (!oLoaded) return;        // Odoo not read: leave the card as it is
        // 17 Dec: unpublished in Odoo (or deleted) = gone from the site.
        // Only a product we list as new and not on sale yet stays, as
        // "Coming soon".
        var entry = entryOf(id);
        if (entry && isOos(entry)) {
          $$("a.card-media, .card-name a", card).forEach(function (a) { a.setAttribute("href", soonUrl(id) + tail); });
          if (wish) wish.hidden = true;
          markOosCard(card);
          return;
        }
        if (entry && !entry.soon) {
          var cell = card.parentNode && card.parentNode.tagName === "LI" ? card.parentNode : card;
          cell.hidden = true;
          return;
        }
        // not on sale in Odoo yet: the card still opens our page for it
        card.classList.add("uk-not-in-odoo");
        $$("a.card-media, .card-name a", card).forEach(function (a) { a.setAttribute("href", soonUrl(id) + tail); });
        if (add) { add.disabled = true; add.textContent = "Coming soon"; }
        if (wish) wish.hidden = true;
        return;
      }
      $$("a.card-media, .card-name a", card).forEach(function (a) { a.setAttribute("href", o.url + tail); });
      if (isOos(entryOf(id))) markOosCard(card);
      tagCard(card, o);
      if (COMING.test(o.label || "") && add) { add.disabled = true; add.textContent = "Coming soon"; }
      // her photo and her name from Odoo, except on cards drawn with a photo
      // shot for that spot (bestsellers, the face bottle's five looks)
      if (o.img && !card.hasAttribute("data-keep-img") && !look && !keepsOurPhoto(id, o)) {
        var pic = $("a.card-media img", card);
        if (pic && pic.getAttribute("data-odoo") !== o.img) {
          pic.setAttribute("data-odoo", o.img);
          pic.src = odooImg(o, 512); pic.removeAttribute("srcset"); pic.removeAttribute("sizes");
        }
      }
      var nm = $(".card-name a", card);
      if (nm && o.name) {
        // compare with our full name (the link's title); a short shelf name
        // ("Leo" under the Zodiac heading) stays while Odoo agrees with it
        var mine = nm.getAttribute("data-name") || nm.textContent.trim();
        nm.setAttribute("data-name", mine);
        var full = nm.getAttribute("title") || mine;
        var show = shownName(full, o.name) === full ? mine : o.name;
        if (nm.textContent.trim() !== show) nm.textContent = show;
      }
      var price = $("[data-card-price]", card);
      if (price && o.price) price.textContent = rupees(o.price);
      var box = $(".card-price", card);
      var mrp = box && $("s.mrp", box);
      if (box && o.price) {
        if (o.mrp > o.price) {
          if (!mrp) { mrp = document.createElement("s"); mrp.className = "mrp"; box.insertBefore(mrp, box.firstChild); box.insertBefore(document.createTextNode(" "), mrp.nextSibling); }
          mrp.textContent = rupees(o.mrp);
        } else if (mrp) { mrp.remove(); }
      }
      if (add && o.soldOut) { add.disabled = true; add.textContent = "Out of stock"; }
      if (wish) wish.setAttribute("aria-pressed", wished.indexOf(o.pid) > -1 ? "true" : "false");
    });
  }

  function rpc(url, params) {
    return fetch(url, {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", method: "call", id: Date.now(), params: params })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d.error) throw d.error;
      return d.result;
    });
  }

  function onAdd(btn) {
    var card = cardOf(btn);
    var o = card && oById[card.getAttribute("data-product")];
    if (!o) {   // Odoo not read yet, or not sold there: the product search
      var a = card && $(".card-name a", card);
      if (a) location.href = a.getAttribute("href");
      return;
    }
    // engraving or a colour to pick: that happens on Odoo's product page
    if (btn.hasAttribute("data-needs-options") || !o.pid) { location.href = o.url; return; }
    btn.disabled = true;
    rpc("/shop/cart/add", { product_template_id: o.tmpl, product_id: o.pid, quantity: 1 })
      .then(function (res) {
        btn.disabled = false;
        if (res && typeof res.cart_quantity === "number") setCartCount(res.cart_quantity);
        if (res && res.quantity === 0) { toast("That one is sold out."); return; }
        toast("Added to cart.");
      })
      .catch(function () { location.href = o.url; });   // let Odoo's page do it
  }

  function onWish(btn) {
    var card = cardOf(btn);
    var o = card ? oById[card.getAttribute("data-product")] : null;
    var pdp = !card && btn.closest("[data-uk-odoo]");
    if (pdp) o = oById[ourIdFor(parseInt(pdp.getAttribute("data-uk-odoo"), 10))];
    if (!o || !o.pid) { if (o) location.href = o.url; return; }
    var ids = wishIds();
    if (ids.indexOf(o.pid) > -1) { location.href = CFG.links.wishlist; return; }
    rpc("/shop/wishlist/add", { product_id: o.pid })
      .then(function () {
        ids.push(o.pid);
        sset("wishlist_product_ids", JSON.stringify(ids));
        btn.setAttribute("aria-pressed", "true");
        var n = odooCount(".my_wish_quantity") + 1;
        $$("#top .my_wish_quantity").forEach(function (el) { el.textContent = n; el.classList.remove("d-none"); });
        setCount("data-wish-count", n);
        toast("Saved to your wishlist.");
      })
      .catch(function () { location.href = o.url; });
  }

  function initCardClicks() {
    document.addEventListener("click", function (e) {
      $$(".uk details.brochures[open]").forEach(function (d) { if (!d.contains(e.target)) d.open = false; });
      var add = e.target.closest && e.target.closest(".uk [data-add]");
      if (add) { e.preventDefault(); onAdd(add); return; }
      var wish = e.target.closest && e.target.closest(".uk [data-wish]");
      if (wish) { e.preventDefault(); onWish(wish); }
    });
  }

  /* ---------- search ---------- */

  // Our catalogue drives the search (it carries every product's words), with
  // each hit pointed at Odoo's page for it. Once Odoo's catalogue is read, a
  // product Odoo does not sell yet drops out of the results.
  function loadCatalog() {
    return fetch(live("catalog.json")).then(function (r) { return r.json(); }).then(function (list) {
      list.forEach(function (p) {
        if (!/^https?:/.test(p.img)) p.img = CFG.cdn + p.img;
        p.url = CFG.fallback[p.id] || "/shop";
      });
      return list;
    });
  }

  function overlayOdoo(list) {
    list.forEach(function (p) {
      var o = oById[p.id];
      if (!o) return;              // stays on its "Coming soon" page
      p.url = o.url;
      if (o.price) p.price = o.price;
      // her name and her photo in the search too, and her words find it
      p.ours = p.name;
      p.name = shownName(p.name, o.name);
      if (o.img && !keepsOurPhoto(p.id, o)) p.img = odooImg(o, 512);
      p.t = (p.t || "") + " " + norm(o.name);
    });
    return list;
  }

  /* The two name-engraved bracelets: in Odoo the "Designer" one (126) carries
     the plain bracelet's photo and the "Plain" one (128) the designer's
     (Muskan, 18 Dec item 11). While that is so, ours stay. Swapping the two
     NAMES in Odoo puts it right there, and Odoo's photos take over again. */
  var CROSSED = { "designer-personalized-name-engraved-copper-bracelet": 126,
                  "plain-personalized-name-engraved-copper-bracelet": 128 };
  function keepsOurPhoto(id, o) { return !!o && CROSSED[id] === o.tmpl; }

  function soonUrl(id) { return "/shop?ukp=" + encodeURIComponent(id); }

  /* ---------- forms: bulk inquiry and contact, into Odoo CRM ---------- */

  function validate(form) {
    var ok = true;
    $$(".field", form).forEach(function (field) {
      var control = $("input, select, textarea", field);
      if (!control) return;
      var valid = control.checkValidity();
      field.toggleAttribute("data-invalid", !valid);
      if (!valid && ok) { control.focus(); ok = false; }
    });
    return ok;
  }

  function lead(kind, f) {
    var g = function (k) { return (f.get(k) || "").toString().trim(); };
    if (kind === "bulk" || kind === "corporate" || kind === "wedding") {
      var label = { bulk: "Bulk", corporate: "Corporate", wedding: "Wedding" }[kind];
      var page = { bulk: "Bulk Orders", corporate: "Corporate Orders", wedding: "Wedding Orders" }[kind];
      return {
        name: label + " order inquiry: " + (g("company") || g("name")) + (g("purpose") ? " (" + g("purpose") + ")" : ""),
        contact_name: g("name"), phone: g("phone"), email_from: g("email"), partner_name: g("company"),
        description: g("requirement") + "\n\nCompany: " + g("company") + "\nCity: " + g("city") +
                     "\nPurpose: " + g("purpose") + "\n(From the " + page + " page)"
      };
    }
    return {
      name: "Website message from " + g("name"),
      contact_name: g("name"), phone: g("phone"), email_from: g("email"),
      description: g("message") + "\n\n(From the Contact us page)"
    };
  }

  function whatsappText(kind, f) {
    var g = function (k) { return (f.get(k) || "").toString().trim(); };
    return kind !== "contact"
      ? "Hi Urban Kalakari, a " + kind + " order inquiry.\nName: " + g("name") + "\nCompany: " + g("company") +
        "\nCity: " + g("city") + "\nPurpose: " + g("purpose") + "\n" + g("requirement")
      : "Hi Urban Kalakari, I'm " + g("name") + ".\n" + g("message");
  }

  function thanks(form, kind, failed, f) {
    var card = document.createElement("div");
    card.className = "form-card uk-form-done";
    card.setAttribute("role", "status");
    var wa = "https://wa.me/" + CFG.phone + "?text=" + encodeURIComponent(whatsappText(kind, f));
    card.innerHTML = failed
      ? '<h2>That did not go through.</h2><p>Nothing was lost: send the same message on WhatsApp and we will pick it up from there.</p>' +
        '<p><a class="btn btn-accent" target="_blank" rel="noopener" href="' + wa + '">Send it on WhatsApp</a></p>'
      : '<h2>Thank you! Our team will contact you soon.</h2><p>We have your ' + (kind !== "contact" ? "inquiry" : "message") +
        '. Someone from Urban Kalakari will get back to you, usually on WhatsApp, sometimes by email.</p>' +
        '<p><a class="btn btn-accent" href="' + CFG.links.shop + '">Keep browsing</a> ' +
        '<a class="btn btn-ghost" target="_blank" rel="noopener" href="https://wa.me/' + CFG.phone + '">Message us now</a></p>';
    form.replaceWith(card);
    card.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function initOdooForms() {
    $$(".uk form[data-form]").forEach(function (form) {
      var kind = form.getAttribute("data-form");
      $$(".field input, .field select, .field textarea", form).forEach(function (control) {
        control.addEventListener("input", function () {
          if (control.checkValidity()) control.closest(".field").removeAttribute("data-invalid");
        });
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!validate(form)) return;
        var f = new FormData(form);
        var body = new FormData();
        var values = lead(kind, f);
        Object.keys(values).forEach(function (k) { if (values[k]) body.append(k, values[k]); });
        try { if (window.odoo && window.odoo.csrf_token) body.append("csrf_token", window.odoo.csrf_token); } catch (err) { /* none */ }
        var btn = $('button[type="submit"]', form);
        if (btn) btn.disabled = true;
        fetch("/website/form/crm.lead", { method: "POST", body: body, credentials: "same-origin" })
          .then(function (r) { return r.json(); })
          .then(function (d) { thanks(form, kind, !(d && d.id), f); })
          .catch(function () { thanks(form, kind, true, f); });
      });
    });
  }

  /* ---------- shop landing ---------- */

  // Our six category tiles sit in the drop zone above Odoo's product grid on
  // /shop. On /shop itself they replace the grid, as on the preview site; on a
  // search or a category the grid shows and the tiles step aside.
  function markShop() {
    var bare = location.pathname.replace(/\/+$/, "") === "/shop" && !location.search;
    if (!$(".uk-shop-top")) return;
    document.documentElement.classList.toggle("uk-shop-landing", bare);
    document.documentElement.classList.toggle("uk-shop-listing", !bare);
  }

  /* ---------- links that moved since the pages were pasted ----------
     The pasted pages keep the addresses they were pasted with. CFG.remap moves
     them on (a category page is /shop?uk=... now, not a page of its own), and
     until the founders give Contact us an address, links to it are hidden. */

  function fixLinks(scope) {
    $$(".uk a[href]", scope).forEach(function (a) {
      var h = a.getAttribute("href");
      var path = h.split("#")[0];
      if (CFG.remap[path]) { a.setAttribute("href", CFG.remap[path]); return; }
      if (!CFG.links.contact && /^\/contact-?us(?:[#?\/]|$)/.test(h)) {
        var li = a.parentElement && a.parentElement.tagName === "LI" ? a.parentElement : null;
        (li || a).hidden = true;
      }
    });
  }

  /* ---------- pages drawn here: category, product, coming soon ---------- */

  function unwait() { document.documentElement.classList.remove("uk-wait"); }

  function fragment(path) {
    return fetch(live(path)).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    });
  }

  // Our markup goes at the top of Odoo's #wrap; the founders' own blocks stay
  function mount(html, before) {
    var wrap = $("#wrap") || $("main");
    var box = document.createElement("div");
    box.className = "uk uk-drawn";
    box.innerHTML = html;
    wrap.insertBefore(box, before || wrap.firstChild);
    fixLinks(box);
    $$("[data-year]", box).forEach(function (el) { el.textContent = new Date().getFullYear(); });
    return box;
  }

  function ownPage() {
    if (location.pathname.replace(/\/+$/, "") !== "/shop") return null;
    var q = new URLSearchParams(location.search);
    if (q.get("uk")) return { kind: "c", id: q.get("uk") };
    if (q.get("ukp")) return { kind: "p", id: q.get("ukp") };
    return null;
  }

  // Odoo's product page: /shop/<slug>-<template id>
  function odooProductPage() {
    var m = /^\/shop\/[^\/]+-(\d+)\/?$/.exec(location.pathname);
    return m && $("#product_detail") ? parseInt(m[1], 10) : 0;
  }

  function ourIdFor(tmpl) {
    for (var id in oById) if (oById[id].tmpl === tmpl) return id;
    return null;
  }

  function title(name) {
    document.title = name + " | Urban Kalakari";
  }

  /* Our product page, standing in for Odoo's. Odoo's own page is still in the
     document, hidden: its price is the one shown, and when the product has an
     engraving field or a choice to make, our button fills Odoo's form and
     presses Odoo's own Add to cart, so the order carries exactly what Odoo's
     page would have sent. */
  function odooNum(el) { return el ? parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0 : 0; }

  function pdpFromOdoo(box, o) {
    var odoo = $("#product_details") || document;
    var price = odooNum($(".product_price .oe_price .oe_currency_value", odoo));
    var mrp = odooNum($(".product_price del .oe_currency_value", odoo)) ||
              odooNum($(".product_price .oe_default_price:not(.d-none) .oe_currency_value", odoo));
    var amount = $("[data-price]", box);
    if (amount && price) {
      amount.setAttribute("data-base", price);
      amount.textContent = rupees(price);
      var s = $(".pdp-price s.mrp", box);
      if (mrp > price) {
        if (!s) { s = document.createElement("s"); s.className = "mrp"; amount.parentNode.insertBefore(s, amount); amount.parentNode.insertBefore(document.createTextNode(" "), amount); }
        s.textContent = rupees(mrp);
      } else if (s) { s.remove(); }
    }
    var odooAdd = $('[name="add_to_cart"]', odoo);
    var wrapHidden = odooAdd && odooAdd.closest(".d-none");
    var ribbon = $(".o_wsale_ribbon", $("#product_detail") || document);
    var soldOut = !odooAdd || odooAdd.disabled || !!wrapHidden ||
                  !!(ribbon && /sold\s*out|out\s*of\s*stock/i.test(ribbon.textContent));
    // engraving: only where Odoo has the attribute, and at Odoo's charge
    var engrave = $(".engrave-box", box);
    if (engrave) {
      if (!engraveAttr(odoo)) engrave.hidden = true;
      else initEngraveCharge(box, o, odoo, price);
    }
    // the straw is its own Odoo product; no product, no tick box
    var straw = $("[data-addon]", box);
    if (straw && !strawProduct()) straw.closest(".addon-box").hidden = true;
    if (soldOut) {
      $$(".buy-row [data-add]", box).forEach(function (b) { b.disabled = true; });
      var first = $(".buy-row .btn-add", box);
      if (first) first.textContent = "Sold out";
      var buy = $(".buy-row [data-buy-now]", box);
      if (buy) buy.hidden = true;
    }
    var wish = $(".buy-row [data-wish]", box);
    if (wish) wish.setAttribute("aria-pressed", wishIds().indexOf(o.pid) > -1 ? "true" : "false");
    box.setAttribute("data-uk-odoo", o.tmpl);
    // 17 Dec: her photos, her name, her description, her options
    var mineId = ourIdFor(o.tmpl);
    if (!keepsOurPhoto(mineId, o)) useOdooGallery(box, odooGallery(odoo).slice(o.noPhoto ? 1 : 0));
    var h1 = $("h1", box);
    if (h1 && o.name) { var show = shownName(h1.textContent.trim(), o.name); if (show !== h1.textContent.trim()) { h1.textContent = show; title(show); } }
    useOdooDescription(box);
    initOdooOptions(box, odoo, engraveAttr(odoo));
  }

  /* Engraving on Odoo is a never-a-variant attribute: a free "No engraving"
     value and a free-text "Name" value that carries the charge. Odoo draws the
     text field only after "Name" is ticked, so it is the radios we read. */
  function engraveAttr(odoo) {
    var custom = $(".js_add_cart_variants input.no_variant[data-is-custom]", odoo);
    if (!custom) return null;
    var plain = $$('.js_add_cart_variants input[name="' + custom.name + '"]', odoo)
      .filter(function (r) { return r !== custom; })[0] || null;
    return { custom: custom, plain: plain };
  }

  // the attribute values Odoo would send, with the engraving one set by `named`
  function chosenValues(odoo, eng, named, noVariantOnly) {
    var ids = [];
    $$(".js_add_cart_variants input.js_variant_change:checked, .js_add_cart_variants select.js_variant_change", odoo)
      .forEach(function (el) {
        if (eng && el.name === eng.custom.name) return;
        if (noVariantOnly && !el.classList.contains("no_variant")) return;
        var v = parseInt(el.value, 10);
        if (v) ids.push(v);
      });
    if (eng) {
      var pick = named ? eng.custom : eng.plain;
      if (pick) ids.push(parseInt(pick.value, 10));
    }
    return ids;
  }

  function initEngraveCharge(box, o, odoo, base) {
    var eng = engraveAttr(odoo);
    var input = $("[data-engrave]", box);
    var hint = $(".engrave-box label .hint", box);
    var amount = $("[data-price]", box);
    var extra = 0;
    var ask = function (named) {
      return rpc("/website_sale/get_combination_info", {
        product_template_id: o.tmpl, product_id: false, add_qty: 1, parent_combination: [],
        combination: chosenValues(odoo, eng, named, false)
      }).then(function (r) { return r && r.price; });
    };
    var show = function () {
      if (!amount || !base) return;
      var named = input && input.value.trim();
      amount.setAttribute("data-base", base + (named ? extra : 0));
      var addon = $("[data-addon]", box);
      if (addon) addon.dispatchEvent(new Event("change", { bubbles: true }));
      else amount.textContent = rupees(base + (named ? extra : 0));
    };
    Promise.all([ask(true), ask(false)]).then(function (p) {
      extra = p[0] && p[1] ? Math.max(0, p[0] - p[1]) : 0;
      if (hint) hint.textContent = extra ? "(+ " + rupees(extra) + ", up to 12 characters)" : "(free, up to 12 characters)";
      show();
    }).catch(function () {});
    if (input) input.addEventListener("input", show);
  }

  function strawProduct() {
    for (var i = 0; i < oList.length; i++) if (/\bstraw\b/i.test(oList[i].name)) return oList[i];
    return null;
  }

  // A product Odoo does not sell yet: our page, but nothing to buy
  function pdpComingSoon(box, id) {
    var row = $(".buy-row", box);
    if (row) {
      var p = null;
      for (var i = 0; i < catalog.length; i++) if (catalog[i].id === id) p = catalog[i];
      var text = "Hi Urban Kalakari, when will the " + (p ? p.name : id) + " be available?";
      row.innerHTML = '<button class="btn btn-ghost" type="button" disabled>Coming soon</button>' +
        '<a class="btn btn-accent" target="_blank" rel="noopener" href="https://wa.me/' + CFG.phone +
        "?text=" + encodeURIComponent(text) + '">Ask on WhatsApp</a>';
    }
    $$(".engrave-box, .addon-box, .face-box", box).forEach(function (el) { el.hidden = true; });
  }

  function qty(box) {
    var input = $("[data-qty-input]", box);
    return Math.max(1, Math.min(99, parseInt(input && input.value, 10) || 1));
  }

  function initPdpButtons(box) {
    box.addEventListener("click", function (e) {
      var q = e.target.closest("[data-qty]");
      if (q) {
        var input = $("[data-qty-input]", box);
        input.value = Math.max(1, Math.min(99, (parseInt(input.value, 10) || 1) + parseInt(q.getAttribute("data-qty"), 10)));
        return;
      }
      var add = e.target.closest(".buy-row [data-add]");
      if (!add) return;
      e.preventDefault();
      e.stopPropagation();
      pdpAdd(box, add, add.hasAttribute("data-buy-now"));
    }, true);
  }

  /* The face-illustration photo goes into Odoo CRM as a lead with the file
     attached, through the same endpoint the bulk and contact forms use. The
     lead's number is the photo's reference, and it is written on the order
     line (in the product's free-text attribute, when the founders have made
     one), so the photo can be matched to the order. null if it failed. */
  function sendPhoto(face, product) {
    var who = signedIn() ? signedInName() : "";
    var body = new FormData();
    body.append("name", "Face illustration photo: " + face.name + " (" + product + ")");
    if (who) body.append("contact_name", who);
    body.append("description", "Photo for a face illustration bottle, uploaded on the product page." +
      "\nBottle: " + product + "\nName to print: " + face.name + (who ? "\nCustomer: " + who : "") + "\nFile: " + face.file.name +
      "\nThe order line carries \"photo ref #\" and this lead's number.");
    body.append("photo", face.file, face.file.name);
    try { if (window.odoo && window.odoo.csrf_token) body.append("csrf_token", window.odoo.csrf_token); } catch (err) { /* none */ }
    return fetch("/website/form/crm.lead", { method: "POST", body: body, credentials: "same-origin" })
      .then(function (r) { return r.json(); })
      .then(function (d) { return d && d.id ? d.id : null; })
      .catch(function () { return null; });
  }

  // the photo did not save: the order still goes in, and WhatsApp takes the photo
  function photoByWhatsApp(box, face) {
    var msg = $("[data-face-msg]", box);
    if (!msg) return;
    var text = "Hi Urban Kalakari, here is my photo for the " + (($("h1", box) || {}).textContent || "face illustration bottle").trim() + ". Name to print: " + face.name;
    msg.innerHTML = "Your bottle is in the cart, but the photo did not upload. " +
      '<a target="_blank" rel="noopener" href="https://wa.me/' + CFG.phone + "?text=" + encodeURIComponent(text) +
      '">Send it to us on WhatsApp</a>.';
    msg.hidden = false;
  }

  function pdpAdd(box, btn, buyNow) {
    var tmpl = parseInt(box.getAttribute("data-uk-odoo"), 10);
    var o = null;
    for (var id in oById) if (oById[id].tmpl === tmpl) o = oById[id];
    if (!o) return;
    var face = null;
    if ($("[data-face]", box)) {
      face = faceCheck(box);
      if (!face) return;
    }
    var odoo = $("#product_details");
    var n = qty(box);
    var name = (($("[data-engrave]", box) || {}).value || "").trim();
    var eng = odoo && engraveAttr(odoo);
    var strawBox = $("[data-addon]", box);
    var withStraw = strawBox && strawBox.checked && strawProduct();
    var done = function () {
      if (withStraw) {
        var s = strawProduct();
        return rpc("/shop/cart/add", { product_template_id: s.tmpl, product_id: s.pid, quantity: n })
          .then(function (res) { if (res && typeof res.cart_quantity === "number") setCartCount(res.cart_quantity); });
      }
    };
    var photoRef = null;
    var after = function () {
      if (face && !photoRef) { btn.disabled = false; photoByWhatsApp(box, face); toast("Added to cart."); return; }
      if (buyNow) { location.href = "/shop/cart"; return; }
      btn.disabled = false;
      toast("Added to cart.");
    };
    btn.disabled = true;
    (face ? sendPhoto(face, o.name) : Promise.resolve(null)).then(function (ref) {
    photoRef = ref;
    if (face) name = face.name + (ref ? ", photo ref #" + ref : ", photo to follow on WhatsApp");
    var pidEl = odoo && $('input.product_id, input[name="product_id"]', odoo);
    var pid = (pidEl && parseInt(pidEl.value, 10)) || o.pid;
    var params = { product_template_id: o.tmpl, product_id: pid, quantity: n };
    if (odoo && !eng) {
      var nv = chosenValues(odoo, null, false, true);
      if (nv.length) params.no_variant_attribute_value_ids = nv;
    }
    if (eng) {
      // the name goes on the order line as Odoo's own free-text value
      params.no_variant_attribute_value_ids = chosenValues(odoo, eng, !!name, true);
      params.product_custom_attribute_values = name
        ? [{ custom_product_template_attribute_value_id: parseInt(eng.custom.value, 10), custom_value: name }]
        : [];
    }
    return rpc("/shop/cart/add", params)
      .then(function (res) {
        if (res && typeof res.cart_quantity === "number") setCartCount(res.cart_quantity);
        if (res && res.quantity === 0) { btn.disabled = false; toast("That one is sold out."); return; }
        return Promise.resolve(done()).then(after, after);
      });
    }).catch(function () { btn.disabled = false; toast("That did not go through. Please try again."); });
  }

  /* ---------- Odoo's own pages, under our page head ----------
     Login, sign-up, cart, wishlist, checkout and the customer's account stay
     Odoo's: that is where accounts, orders and payments are. They get our
     crumbs + big title above them, and uk.css restyles what Odoo draws. */
  var ODOO_PAGES = [
    [/^\/web\/login\/?$/, "Account", "Login or sign up", "An account is required to place an order, it is how you track it afterwards."],
    [/^\/web\/signup\/?$/, "Account", "Create your account", "It takes a minute. Your orders and your wishlist stay with it."],
    [/^\/web\/reset_password\/?$/, "Account", "Reset your password", ""],
    [/^\/shop\/cart\/?$/, "Cart", "Your cart", ""],
    [/^\/shop\/wishlist\/?$/, "Wishlist", "Your wishlist", ""],
    [/^\/shop\/(checkout|address)\/?$/, "Checkout", "Checkout", ""],
    [/^\/shop\/(payment|extra_info)\/?$/, "Checkout", "Payment", ""],
    // founders, 11 Oct: said in so many words
    [/^\/shop\/confirmation\/?$/, "Order", "Thank you, your order has been confirmed.", "We will keep you tracked via WhatsApp."],
    [/^\/my\/?$/, "Account", "My account", ""],
    [/^\/my\/orders\/?$/, "Account", "My orders", "Every order you have placed, and where each one is."],
    [/^\/my\/(orders|invoices|account|security)/, "Account", "My account", ""]
  ];

  function odooHead() {
    var path = location.pathname;
    for (var i = 0; i < ODOO_PAGES.length; i++) {
      var row = ODOO_PAGES[i];
      if (!row[0].test(path)) continue;
      var box = document.createElement("div");
      box.className = "uk uk-odoo-head";
      box.innerHTML = '<div class="wrap page-head"><p class="crumbs"><a href="/">Home</a> / ' + esc(row[1]) +
        "</p><h1>" + esc(row[2]) + "</h1>" + (row[3] ? '<p class="lede">' + esc(row[3]) + "</p>" : "") + "</div>";
      var wrap = $("#wrap") || $("main");
      if (!wrap) return;
      wrap.insertBefore(box, wrap.firstChild);
      document.documentElement.classList.add("uk-odoo-page");
      return;
    }
  }

  /* ---------- cart and checkout totals ----------
     Odoo shows "-" for delivery until a method is picked, and no tax line when
     prices already include GST. The founders want "Free" and a GST line, and
     (9 Oct) the MRP struck through on every line, then MRP / festive discount /
     subtotal / delivery / total, with Rs 99 delivery under Rs 500. The MRP is
     Odoo's own "Compare to" price, read off the /shop grid. Odoo redraws the
     summary on every quantity change, so this re-runs on change. */
  var mrpByUrl = null;
  function loadMrp() {
    if (mrpByUrl) return;
    mrpByUrl = {};
    odooProducts().then(function (list) {
      list.forEach(function (o) { if (o.mrp > o.price) mrpByUrl[o.url] = o.mrp; });
      cartTotals();
    }).catch(function () { /* no MRP: Odoo's own lines stay as they are */ });
  }

  // each cart line: its price (Odoo prints the line total), its quantity and
  // what the same quantity costs at MRP; striking the MRP beside every price
  function cartLines() {
    var mrp = 0, paid = 0;
    $$(".o_cart_product").forEach(function (line) {
      var link = $('[name="o_cart_line_product_link"], a[href^="/shop/"]', line);
      var url = link ? link.getAttribute("href").split("?")[0] : "";
      var qtyEl = $("input.js_quantity", line);
      var qty = qtyEl ? parseFloat(qtyEl.value) || 1 : 1;
      var prices = $$('[name="website_sale_cart_line_price"]', line);
      var price = odooNum(prices[0] && $(".oe_currency_value", prices[0]));
      if (!url || price <= 0 || isGiftLine(line)) return;
      var unit = (mrpByUrl && mrpByUrl[url]) || 0;
      var full = Math.max(unit * qty, price);
      mrp += full; paid += price;
      prices.forEach(function (box) {
        var s = $("s.uk-line-mrp", box);
        if (full > price) {
          if (!s) { s = document.createElement("s"); s.className = "uk-line-mrp"; box.insertBefore(s, box.firstChild); }
          var t = rupees(full);
          if (s.textContent !== t) s.textContent = t;
        } else if (s) { s.remove(); }
      });
    });
    return { mrp: mrp, paid: paid };
  }

  function ukRow(table, name, before) {
    var tr = $('tr[data-uk="' + name + '"]', table);
    if (!tr) {
      tr = document.createElement("tr");
      tr.setAttribute("data-uk", name);
      tr.innerHTML = '<td class="ps-0 pt-0 pb-2 border-0 text-muted" colspan="2"></td><td class="text-end pe-0 pt-0 pb-2 border-0"></td>';
      before.parentNode.insertBefore(tr, before);
    }
    return tr;
  }
  function setRow(tr, label, value, hide) {
    var c = tr.children;
    if (c[0].innerHTML !== label) c[0].innerHTML = label;
    if (c[1].textContent !== value) c[1].textContent = value;
    if (tr.hidden !== !!hide) tr.hidden = !!hide;
  }

  function cartTotals() {
    var free = CFG.freeMin || 0, fee = CFG.deliveryFee || 0;
    var lines = cartLines();
    $$('table[name="cart_total_table"]').forEach(function (table) {
      var totalRow = $('tr[name="o_order_total"]', table);
      var subRow = $('tr[name="o_order_total_untaxed"]', table);
      var row = $('tr[name="o_order_delivery"]', table);
      var odooTotal = $(".monetary_field", totalRow || table);
      var total = odooNum(odooTotal && $(".oe_currency_value", odooTotal));
      var extra = 0;

      // MRP and the festive discount above Odoo's subtotal
      if (subRow) {
        var off = Math.max(0, lines.mrp - lines.paid);
        var pct = lines.mrp ? Math.round(off / lines.mrp * 100) : 0;
        setRow(ukRow(table, "mrp", subRow), "MRP", rupees(lines.mrp), !off);
        setRow(ukRow(table, "festive", subRow), 'Christmas Sale <b>(' + pct + '%)</b>', "-" + rupees(off), !off);
      }

      // the Secret Santa money off, read from Odoo's own total: what the lines
      // add up to, less what Odoo is asking for before delivery
      if (subRow) {
        var ship = row ? odooNum($(".monetary_field .oe_currency_value", row)) : 0;
        var gift = lines.paid ? Math.round((lines.paid - (total - ship)) * 100) / 100 : offersNow ? offersNow.off : 0;
        setRow(ukRow(table, "santa", subRow), "Secret Santa Offer", "-" + (gift % 1 ? "₹" + gift.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : rupees(gift)), !(gift >= 1));
      }

      if (row) {
        // Odoo prints delivery above the subtotal; ours reads down to the total
        if (subRow && subRow.nextElementSibling !== row && subRow.parentNode === row.parentNode) {
          subRow.parentNode.insertBefore(row, subRow.nextSibling);
        }
        var dash = $('[name="o_message_no_dm_set"]', row);
        var money = $(".monetary_field", row);
        var picked = !dash || dash.classList.contains("d-none");
        var charge = odooNum(money && $(".oe_currency_value", money));
        var label = $(".uk-delivery", row);
        if (!label) {
          label = document.createElement("span");
          label.className = "uk-delivery";
          (money || dash).parentNode.appendChild(label);
        }
        // before a method is picked Odoo's total has no delivery in it, so the
        // charge the founders' method will add is shown and counted here --
        // unless it is the customer's first order, which ships free (11 Oct)
        var under = !picked && total < free && !firstOrder;
        if (under && fee) extra = fee;
        var text = picked ? (charge ? "" : "Free") : (!under ? "Free" : fee ? rupees(fee) : "Added at checkout");
        if (label.textContent !== text) label.textContent = text;
        row.classList.toggle("uk-delivery-on", !!text);
        row.classList.toggle("uk-delivery-fee", !!(under && fee));
        var note = $('tr[data-uk="free-note"]', table);
        if (!note) {
          note = document.createElement("tr");
          note.setAttribute("data-uk", "free-note");
          note.innerHTML = '<td colspan="3" class="border-0 ps-0 pe-0 pt-0 pb-2 small"></td>';
        }
        if (note.previousElementSibling !== row) row.parentNode.insertBefore(note, row.nextSibling);
        var gap = free - (picked ? total - charge : total);
        // under the free-delivery line but not charged: the first order.
        // Odoo's own charge wins once a method is picked.
        var firstFree = gap > 0 && (picked ? !charge : firstOrder);
        var say = firstFree ? "<b>Hurrayyy! Free Delivery on your 1st order!</b>"
          : gap > 0 ? esc("Add " + rupees(gap) + " more for free delivery.") +
            (signedIn() ? "" : ' Or <a href="/web/login?redirect=' + encodeURIComponent(location.pathname) +
              '">log in</a>: your 1st order ships free.')
          : "";
        if (note.firstChild.innerHTML !== say) note.firstChild.innerHTML = say;
        if (note.hidden !== !say) note.hidden = !say;
      }

      // the total with that charge in it, Odoo's own figure kept underneath
      if (odooTotal) {
        var mine = $(".uk-total", totalRow);
        if (extra) {
          if (!mine) { mine = document.createElement("strong"); mine.className = "uk-total"; odooTotal.parentNode.appendChild(mine); }
          var t = rupees(total + extra);
          if (mine.textContent !== t) mine.textContent = t;
        } else if (mine) { mine.remove(); }
        odooTotal.classList.toggle("uk-hide", !!extra);
      }

      var last = totalRow;
      if (last && !$(".uk-gst", table)) {
        var tr = document.createElement("tr");
        tr.className = "uk-gst";
        tr.innerHTML = '<td colspan="3" class="border-0 ps-0 pe-0 pt-0 pb-2 text-muted small text-end">All prices include GST</td>';
        last.parentNode.insertBefore(tr, last.nextSibling);
      }
    });
  }

  /* ---------- Secret Santa offers (Muskan, 18 Dec) ----------
     The money off is Odoo's: each offer is a promo-code program there. For a
     signed-in customer this enters the code of every offer the cart qualifies
     for, and a box under the totals says what is on and what is within reach.
     An offer reads "Applied" only when Odoo has put its discount line in the
     cart. Tested against a real Odoo, 19 Dec. Off until site.json santa_offers.on; /shop/cart?offers=1 switches it
     on for one tab, to test the programs before customers see anything. */
  function offersOn() {
    if (!CFG.offers) return false;
    if (/[?&]offers=1/.test(location.search)) sset("uk:offers-test", "1");
    return CFG.offers.on || sget("uk:offers-test") === "1";
  }

  // what is in the cart, as the offers see it. root is the cart page itself,
  // or a copy of it fetched from checkout, where the lines are not printed
  function isGiftLine(line) {
    if ($("[data-reward-type]", line)) return true;
    var box = $('[name="website_sale_cart_line_price"]', line);
    return !!box && /[-\u2212]\s*(₹|\$|\d)/.test(box.textContent);
  }
  function offerCart(root) {
    var c = { sum: 0, qty: 0, named: false, gifts: [] };
    $$(".o_cart_product", root).forEach(function (line) {
      var price = odooNum($('[name="website_sale_cart_line_price"] .oe_currency_value', line));
      if (isGiftLine(line)) {
        var q0 = $("input.js_quantity", line);
        c.gifts.push({ text: nkey(line.textContent), off: price,
          line: parseInt((q0 && q0.getAttribute("data-line-id")) || line.getAttribute("data-line-id"), 10) || null,
          product: parseInt(line.getAttribute("data-product-id") || (q0 && q0.getAttribute("data-product-id")), 10) || null });
        return;
      }
      var q = $("input.js_quantity", line);
      if (!q || price <= 0) return;
      c.sum += price; c.qty += parseFloat(q.value) || 1;
      if (/engraved name:?\s*name\b/i.test(line.textContent.replace(/\s+/g, " "))) c.named = true;
    });
    // Odoo measures an offer's minimum after the free name is taken off
    c.worth = c.sum - (c.named ? CFG.offers.name.worth || 0 : 0);
    return c;
  }

  // codes already entered for this exact cart, so one Odoo refuses is never
  // asked for in a loop
  function offersTried(c) {
    var sig = [c.sum, c.qty, c.named].join("|"), t = {};
    try { t = JSON.parse(sget("uk:offers-tried") || "{}"); } catch (e) { /* start again */ }
    if (t.sig === sig) return t;
    t = { sig: sig };
    sset("uk:offers-tried", JSON.stringify(t));   // saved now, so a cart emptied and refilled starts again
    return t;
  }

  /* One main offer at a time (Muskan, 19 Dec): the 20% offer stands alone, and
     of 5 / 10 / 15 only the biggest. The free name goes with any of them. */
  function offerList(root) {
    var O = CFG.offers, c = offerCart(root), out = [], tried = offersTried(c);
    var gift = function (x) {
      // Odoo renames a reward when what it applies to is changed
      var ks = [x.reward, x.reward_odoo].filter(Boolean).map(nkey);
      return c.gifts.filter(function (g) { return ks.some(function (k) { return g.text.indexOf(k) > -1; }); })[0] || null;
    };
    // the name offer covers the products she listed in Odoo; refused on others
    var noName = c.named && tried[O.name.code] && !gift(O.name);
    if (noName) c.worth = c.sum;
    var P = O.pair, need = [], pairGift = P && gift(P), pairFits = false;
    if (P) {
      if (c.qty < P.qty) need.push((P.qty - c.qty) + " more product" + (P.qty - c.qty > 1 ? "s" : ""));
      if (c.worth < P.min) need.push(rupees(Math.ceil(P.min - c.worth)) + " more");
      pairFits = !need.length && !!(pairGift || !tried[P.code]);   // refused by Odoo: back to the steps
    }
    var top = null;
    O.tiers.forEach(function (t) { if (c.worth >= t.min) top = t; });
    out.push({ o: O.name, extra: true, title: "Free name personalisation", win: "free name personalisation", want: c.named && !noName, gift: gift(O.name),
               hint: noName ? "Not available on the product in your cart." : "Add a name to a name engraving product and the name is free." });
    O.tiers.forEach(function (t) {
      out.push({ o: t, title: t.pct + "% off on orders above " + rupees(t.min), win: t.pct + "% off",
                 want: !pairFits && t === top, gift: gift(t),
                 hint: c.worth < t.min ? "Add " + rupees(Math.ceil(t.min - c.worth)) + " more to get it."
                   : "You already have " + (pairFits ? P : top).pct + "% off. One offer applies at a time." });
    });
    if (P) {
      out.push({ o: P, title: P.pct + "% off " + (P.whole ? "your " : "the ") + P.on + " when you buy " + P.qty + " products worth " + rupees(P.min),
                 win: P.pct + "% off" + (P.whole ? "" : " the " + P.on), want: pairFits, gift: pairGift,
                 hint: need.length ? "Add " + need.join(" and ") + " to get it." : "One offer applies at a time." });
    }
    out.forEach(function (x) { x.on = !!x.gift; });
    out.cart = c; out.tried = tried;
    out.off = c.gifts.reduce(function (n, g) { return n + g.off; }, 0);
    return out;
  }

  // What Odoo's cart still needs: first a main offer that must not be there
  // taken out, then the right one entered, then the free name. Odoo checks the
  // 20% offer's minimum after other discounts, so the order matters.
  function nextStep(list) {
    var main = list.filter(function (x) { return !x.extra; });
    var want = main.filter(function (x) { return x.want; })[0];
    // even 5 -> 10: Odoo measures the bigger one's minimum with the smaller
    // one already taken off, and would refuse it just above the line
    var wrong = want && main.filter(function (x) { return x.on && x !== want; })[0];
    if (wrong && (wrong.gift.line || wrong.gift.product) && (list.tried.out || 0) < 8) return { remove: wrong };
    var todo = (want ? [want] : []).concat(list.filter(function (x) { return x.extra && x.want; }))
      .filter(function (x) { return !x.on && !list.tried[x.o.code]; })[0];
    return todo ? { enter: todo } : null;
  }

  function cartPage() {
    return fetch("/shop/cart", { credentials: "same-origin" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (h) { return new DOMParser().parseFromString(h, "text/html"); });
  }

  var offersBusy = false, offersNow = null;
  function settleOffers(list) {
    if (offersBusy || !nextStep(list)) return;
    offersBusy = true;
    var changed = false;
    var go = function (list, left) {
      var step = left && nextStep(list);
      if (!step) return;
      var t = list.tried, did;
      if (step.remove) {
        t.out = (t.out || 0) + 1;
        did = rpc("/shop/cart/update", { line_id: step.remove.gift.line, product_id: step.remove.gift.product, quantity: 0 })
          .then(function () { changed = true; });
      } else {
        t[step.enter.o.code] = 1;
        did = fetch("/coupon/" + encodeURIComponent(step.enter.o.code) + "?r=/shop/cart", { credentials: "same-origin" })
          .then(function (r) { if (r.ok && !/coupon_error/.test(r.url)) changed = true; });
      }
      sset("uk:offers-tried", JSON.stringify(t));
      return did.then(cartPage).then(function (doc) { return go(offerList(doc), left - 1); });
    };
    Promise.resolve(go(list, 12)).catch(function () { /* the cart stays as it is */ }).then(function () {
      offersBusy = false;
      if (changed) location.reload();
    });
  }

  function firstName() {
    var n = (signedInName() || "").trim().split(/\s+/)[0] || "";
    return /@/.test(n) ? "" : n;
  }
  function offerWins(list) {
    var on = list.filter(function (x) { return x.on; });
    on.sort(function (a, b) { return (a.extra ? 1 : 0) - (b.extra ? 1 : 0); });   // the money off first
    return on.map(function (x) { return x.win; }).join(" + ");
  }

  // "Congratulations Asha!" over snow, once per offer on the cart and once at
  // checkout. Never on the payment page, where nothing should cover the button.
  function cheer(list) {
    var page = /^\/shop\/cart/.test(location.pathname) ? "cart" : /^\/shop\/checkout/.test(location.pathname) ? "checkout" : "";
    var wins = offerWins(list), key = "uk:offers-cheered-" + page;
    if (!page || !wins || offersBusy || nextStep(list) || sget(key) === wins || $(".santa-pop:not([hidden])")) return;
    sset(key, wins);
    // straight into the page, not the header: the order summary would cover it
    var host = document.createElement("div"), flakes = "";
    host.className = "uk";
    document.body.appendChild(host);
    for (var i = 0; i < 26; i++) {
      flakes += '<i style="--x:' + (i * 3.9).toFixed(1) + "%;--s:" + (4 + i % 4 * 2) + "px;--d:" + (5 + i % 5) + "s;--w:-" + (i % 7) + 's"></i>';
    }
    var pop = document.createElement("div");
    pop.className = "signup-pop santa-pop santa-won uk-cheer";
    pop.innerHTML = '<div class="signup-pop-scrim" data-close-pop></div><div class="santa-snow" aria-hidden="true">' + flakes + "</div>" +
      '<div class="signup-pop-card" role="dialog" aria-modal="true" aria-labelledby="uk-cheer-title" tabindex="-1">' +
      '<button class="santa-x" type="button" data-close-pop aria-label="Close">&times;</button>' + SANTA_GIFT +
      '<h2 id="uk-cheer-title">Congratulations' + (firstName() ? " " + esc(firstName()) : "") + "!</h2>" +
      '<p class="uk-cheer-win">You have got ' + esc(wins) + "</p>" +
      '<p class="santa-sub">' + (list.off >= 1 ? "Santa just saved you " + rupees(Math.round(list.off)) + " on this order." : "It is already in your cart.") + "</p>" +
      '<button class="santa-btn" type="button" data-close-pop>Yay, continue</button></div>';
    host.appendChild(pop);
    var back = document.activeElement;
    $(".signup-pop-card", pop).focus({ preventScroll: true });
    var close = function () { host.remove(); document.removeEventListener("keydown", esck); if (back && back.focus) back.focus({ preventScroll: true }); };
    var esck = function (e) { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", esck);
    $$("[data-close-pop]", pop).forEach(function (el) { el.addEventListener("click", close); });
  }

  function drawOffers() {
    var tables = $$('table[name="cart_total_table"]');
    var table = tables.filter(function (t) { return t.offsetParent; })[0] || tables[0];
    if (!table) return;
    var box = $(".uk-offers");
    if (!box) {
      box = document.createElement("div");
      box.className = "uk-offers";
      table.parentNode.insertBefore(box, table.nextSibling);
    }
    var html = "";
    if (!signedIn()) {
      html = '<h4>Secret Santa offers</h4><p><a href="/web/login?redirect=' + encodeURIComponent("/shop/cart") +
        '">Log in</a> to unlock your extra offers.</p>';
    } else if (offersNow && offersNow.cart.sum) {
      var list = offersNow, wins = offerWins(list), name = firstName();
      html = (wins ? '<p class="uk-offers-won">Congratulations' + (name ? " " + esc(name) : "") + ", you have got " + esc(wins) + "!</p>" : "") +
        "<h4>" + (wins ? "More offers" : "Offers") + " for " + esc(name || "you") + "</h4><ul>" + list.map(function (x) {
        var st = x.on ? "on" : x.want ? "wait" : "off";
        return '<li class="uk-offer-' + st + '"><b>' + esc(x.title) + "</b><span>" +
          (x.on ? "<em>" + esc(x.o.code) + "</em> applied" : x.want ? "Your cart qualifies" : esc(x.hint)) + "</span></li>";
      }).join("") + "</ul>";
    }
    if (box.getAttribute("data-h") !== html) { box.setAttribute("data-h", html); box.innerHTML = html; }
  }

  // and the customer reads our name for it, not Odoo's
  function nameGifts() {
    [CFG.offers.name, CFG.offers.pair].forEach(function (x) {
      if (!x || !x.reward_odoo) return;
      $$(".o_cart_product h6, .o_cart_product .text-muted span").forEach(function (el) {
        if (!el.children.length && nkey(el.textContent) === nkey(x.reward_odoo)) el.textContent = x.reward;
      });
    });
  }

  function santaOffers() {
    if (!offersOn() || !/^\/shop\/(cart|checkout|payment)\/?$/.test(location.pathname)) return;
    nameGifts();
    if (signedIn() && /^\/shop\/cart/.test(location.pathname)) {
      if (offersBusy) return;
      offersNow = offerList(document);
      if (offersNow.cart.sum) settleOffers(offersNow);
      cheer(offersNow);
    }
    drawOffers();
  }
  // checkout and payment do not print the cart lines, so the cart is read once
  function loadOffers() {
    if (!offersOn() || !signedIn() || !/^\/shop\/(checkout|payment)\/?$/.test(location.pathname)) return;
    cartPage().then(function (doc) {
      offersNow = offerList(doc);
      if (!offersNow.cart.sum) return;
      settleOffers(offersNow);
      cheer(offersNow);
      cartTotals();
      drawOffers();
    }).catch(function () { /* no offers box this time */ });
  }

  // A signed-in customer with no orders in /my/orders yet: delivery on that
  // first order is free (founders, 11 Oct). null until known, and for anyone
  // signed out, who is offered the log-in instead.
  var firstOrder = null;
  function loadFirstOrder() {
    if (!signedIn()) return;
    fetch("/my/orders", { credentials: "same-origin" })
      .then(function (r) { if (!r.ok || /\/web\/login/.test(r.url)) throw new Error(r.status); return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        firstOrder = !$('a[href^="/my/orders/"]', doc);
        cartTotals();
      })
      .catch(function () { /* unknown: the usual delivery wording stays */ });
  }

  function initCartTotals() {
    if (!/^\/shop\/(cart|checkout|address|payment|confirmation|extra_info)\/?$/.test(location.pathname)) return;
    loadMrp();
    loadFirstOrder();
    cartTotals();
    santaOffers();
    loadOffers();
    var busy = false;
    new MutationObserver(function () {
      if (busy) return;
      busy = true;
      requestAnimationFrame(function () { cartTotals(); santaOffers(); busy = false; });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class"] });
  }

  /* ======================================================================
     Muskan, 15 Dec: "she shouldn't have to come to us for website changes".
     Everything below reads what the site shows from Odoo itself:
     * the menu         -> Odoo's own menu editor (odooMenu)
     * words and photos -> one Odoo page, /website-content, that she edits
                           like a document (loadContent / applyContent)
     * products         -> Odoo's product name, photos, description, options,
                           published or not (wireCards, pdpFromOdoo, extras)
     and every page is drawn fresh from the live repo, so nothing is pasted
     into Odoo ever again (freshPage).
     ====================================================================== */

  function nkey(s) {
    return String(s || "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
  }

  /* ---------- the Website content page ----------
     Plain Odoo blocks. Each section starts with a heading; under it, a list
     (one line per item), a table (first row is the heading row, then one row
     per item) or "Name: value" lines. A line starting with 👉 is help text for
     her and is skipped. Anything missing keeps what the site shows by default. */
  var CONTENT_CACHE = "uk:content";

  function cellOf(td) {
    var img = $("img", td);
    var a = $("a[href]", td);
    var frame = $("iframe[src]", td);
    var t = td.textContent.replace(/\s+/g, " ").trim();
    var src = img ? (img.getAttribute("src") || img.getAttribute("data-src") || "") : "";
    if (src && !/^(https?:|\/\/|\/)/.test(src)) src = "/" + src;
    var href = a ? a.getAttribute("href") : "";
    var vid = frame ? frame.getAttribute("src") : "";
    if (!vid && /(youtu\.?be|\.mp4|\.webm|\.mov)/i.test(href || t)) vid = href || t;
    return { t: t, img: src, href: href || "", v: vid || "" };
  }

  function parseContent(html) {
    var doc = new DOMParser().parseFromString(html, "text/html");
    var root = $("#wrap", doc) || doc.body;
    var out = {}, cur = null;
    $$("h1, h2, h3, h4, table, ul, ol, p, img, iframe", root).forEach(function (el) {
      var tag = el.tagName;
      if (/^H[1-4]$/.test(tag)) {
        if (el.closest("table")) return;
        var k = nkey(el.textContent);
        if (!k) return;
        cur = out[k] = { lines: [], rows: [], fields: {} };
        return;
      }
      if (!cur) return;
      if (tag === "TABLE") {
        if (el.parentNode.closest("table")) return;
        $$("tr", el).slice(1).forEach(function (tr) {
          var cells = $$("td, th", tr).map(cellOf);
          if (!cells.some(function (c) { return c.t || c.img || c.v; })) return;
          cur.rows.push(cells);
          if (cells.length >= 2 && cells[0].t && !cells[0].img) cur.fields[nkey(cells[0].t)] = cells[1].t;
        });
        return;
      }
      if (el.closest("table")) return;
      if (tag === "UL" || tag === "OL") {
        $$("li", el).forEach(function (li) {
          var t = li.textContent.replace(/\s+/g, " ").trim();
          if (t && t.indexOf("👉") !== 0) cur.lines.push(t);
        });
        return;
      }
      if (el.closest("li")) return;
      if (tag === "P") {
        var t = el.textContent.replace(/\s+/g, " ").trim();
        if (!t || t.indexOf("👉") === 0) return;
        var m = /^([^:]{1,40}):\s*(.+)$/.exec(t);
        if (m) cur.fields[nkey(m[1])] = m[2].trim();
        return;
      }
      if (tag === "IMG" || tag === "IFRAME") {
        if (el.closest("p") && /^👉/.test(el.closest("p").textContent.trim())) return;
        var box = document.createElement("td");
        box.appendChild(el.cloneNode(true));
        cur.rows.push([cellOf(box)]);
      }
    });
    return out;
  }

  function loadContent() {
    if (!CFG.contentUrl) return Promise.resolve({});
    try {
      var c = JSON.parse(sget(CONTENT_CACHE) || "null");
      if (c && Date.now() - c.t < CACHE_MS) return Promise.resolve(c.data);
    } catch (e) { /* read again */ }
    return fetch(CFG.contentUrl, { credentials: "same-origin" })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .then(function (h) {
        var data = h ? parseContent(h) : {};
        sset(CONTENT_CACHE, JSON.stringify({ t: Date.now(), data: data }));
        return data;
      })
      .catch(function () { return {}; });
  }

  function sect(C, name) { return C[nkey(name)] || null; }

  function youtubeId(u) {
    var m = /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(u || "");
    return m ? m[1] : "";
  }

  function setVideo(el, url) {
    var id = youtubeId(url);
    if (id) {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&mute=1&loop=1&playlist=" + id + "&playsinline=1&controls=1&rel=0";
      f.allow = "autoplay; encrypted-media; picture-in-picture";
      f.setAttribute("allowfullscreen", "");
      f.loading = "lazy";
      f.title = "Video";
      f.className = el.className;
      f.style.cssText = "width:100%;height:100%;border:0;display:block";
      el.replaceWith(f);
      var fig = f.closest("figure");
      var snd = fig && $(".video-sound", fig);
      if (snd) snd.hidden = true;
      return;
    }
    el.removeAttribute("poster");
    el.setAttribute("src", url);
  }

  function imgTarget(el) {
    if (el.tagName === "IMG" || el.tagName === "SOURCE") return el;
    var inner = $("img", el);
    if (inner) return inner;
    var n = el.nextElementSibling;
    return n && n.tagName === "IMG" ? n : null;
  }

  function fillRow(row, cells) {
    $$("[data-cms-img]", row).forEach(function (el) {
      var c = cells[parseInt(el.getAttribute("data-cms-img"), 10) - 1];
      var t = imgTarget(el);
      if (!t) return;
      if (t.tagName === "SOURCE") {
        if (c && c.img) t.setAttribute("srcset", c.img); else t.remove();
        return;
      }
      if (c && c.img) {
        t.setAttribute("src", c.img);
        t.removeAttribute("srcset"); t.removeAttribute("sizes");
        t.removeAttribute("width"); t.removeAttribute("height");
        t.hidden = false;
        if (c.t && !t.getAttribute("alt")) t.setAttribute("alt", c.t);
      } else {
        t.hidden = true;
        t.removeAttribute("srcset");
        t.setAttribute("src", "");
      }
    });
    // the backdrop of a "contain" slide is a blurred copy of its own picture
    var back = $(".hero-backdrop", row);
    if (back && cells[0] && cells[0].img) back.setAttribute("src", cells[0].img);
    $$("[data-cms-txt]", row).forEach(function (el) {
      var c = cells[parseInt(el.getAttribute("data-cms-txt"), 10) - 1];
      el.textContent = c ? c.t : "";
    });
    $$("[data-cms-link]", row).forEach(function (el) {
      var c = cells[parseInt(el.getAttribute("data-cms-link"), 10) - 1];
      var to = c && (c.href || (/^(\/|https?:)/.test(c.t) ? c.t : ""));
      el.setAttribute("href", to || CFG.links.shop);
    });
    $$("[data-cms-vid]", row).forEach(function (el) {
      var c = cells[parseInt(el.getAttribute("data-cms-vid"), 10) - 1];
      if (c && c.v) setVideo(el, c.v);
      else if (c && c.href) setVideo(el, c.href);
    });
  }

  function shuffleRails(scope) {
    $$("[data-shuffle]", scope).forEach(function (box) {
      var kids = Array.prototype.slice.call(box.children);
      for (var i = kids.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = kids[i]; kids[i] = kids[j]; kids[j] = t;
      }
      kids.forEach(function (k) { box.appendChild(k); });
    });
  }

  function applyContent(scope, C) {
    if (!C || !Object.keys(C).length) return;
    $$("[data-cms-text]", scope).forEach(function (el) {
      var parts = el.getAttribute("data-cms-text").split(".");
      var s = sect(C, parts[0]);
      var v = s && s.fields[nkey(parts[1])];
      if (v) el.textContent = v;
    });
    $$("[data-cms-lines]", scope).forEach(function (el) {
      var s = sect(C, el.getAttribute("data-cms-lines"));
      if (!s || !s.lines.length) return;
      var groups = $$("[data-cms-group]", el);
      if (!groups.length) groups = [el];
      groups.forEach(function (g) {
        var items = $$("[data-cms-item]", g);
        if (!items.length) return;
        var tpl = items[0];
        items.forEach(function (i) { i.remove(); });
        s.lines.forEach(function (line) {
          var c = tpl.cloneNode(true);
          ($("[data-cms-t]", c) || c).textContent = line;
          g.appendChild(c);
        });
      });
      var joined = $("[data-cms-joined]", el);
      if (joined) joined.textContent = s.lines.join(" ");
    });
    $$("[data-cms-rows]", scope).forEach(function (el) {
      var key = el.getAttribute("data-cms-rows");
      var s = sect(C, key);
      if (!s || !s.rows.length) return;
      var rows = $$("[data-cms-row]", el).filter(function (r) { return r.parentNode.closest("[data-cms-rows]") === el; });
      if (!rows.length) return;
      // a picture table whose pictures all went missing (a paste that lost
      // them) keeps today's pictures rather than showing empty boxes
      var wantsImg = $("[data-cms-img]", rows[0]) || rows[0].hasAttribute("data-cms-img");
      var hasImg = s.rows.some(function (cells) { return cells.some(function (c) { return c.img; }); });
      var wantsVid = $("[data-cms-vid]", rows[0]);
      var hasVid = s.rows.some(function (cells) { return cells.some(function (c) { return c.v || c.href; }); });
      if ((wantsImg && !hasImg && !wantsVid) || (wantsVid && !hasVid)) return;
      var tpl = rows[0];
      var anchor = rows[rows.length - 1].nextSibling;
      rows.forEach(function (r) { r.remove(); });
      s.rows.forEach(function (cells) {
        var c = tpl.cloneNode(true);
        c.hidden = false;
        fillRow(c, cells);
        el.insertBefore(c, anchor);
      });
      // things that come one per row, like the hero's dots
      $$('[data-cms-repeat="' + key + '"]', scope).forEach(function (box) {
        var want = s.rows.length + (parseInt(box.getAttribute("data-cms-extra"), 10) || 0);
        var kids = Array.prototype.slice.call(box.children);
        if (!kids.length) return;
        while (box.children.length > want && box.children.length > 1) box.lastElementChild.remove();
        while (box.children.length < want) {
          var k = kids[kids.length - 1].cloneNode(true);
          k.setAttribute("aria-selected", "false");
          box.appendChild(k);
        }
      });
    });
  }

  /* Muskan, 19 Dec: "change the images anywhere". Sections of her page:
     Category covers (category | picture), Other pictures (place | picture) and
     Bestsellers (product | picture, empty = the product's own). */
  var HERS = {};
  function setPic(img, src) {
    if (!img || !src) return;
    img.setAttribute("src", src);
    ["srcset", "sizes", "width", "height"].forEach(function (a) { img.removeAttribute(a); });
  }
  function swapPictures(scope, C) {
    var covers = sect(C, "category covers"), other = sect(C, "other pictures");
    // the Shop page is still the copy pasted into Odoo, with October's covers
    $$(".cat-tile", scope).forEach(function (a) {
      var n = $(".cat-tile-name", a), img = $(".cat-tile-media img", a);
      var now = n && img && (CFG.covers || {})[n.textContent.trim()];
      if (now && img.getAttribute("src") !== now.src) Object.keys(now).reverse().forEach(function (k) { img.setAttribute(k, now[k]); });
    });
    if (covers) covers.rows.forEach(function (cells) {
      if (cells.length < 2 || !cells[1].img) return;
      $$(".cat-tile", scope).forEach(function (a) {
        var n = $(".cat-tile-name", a);
        if (n && nkey(n.textContent) === nkey(cells[0].t)) setPic($(".cat-tile-media img", a), cells[1].img);
      });
    });
    if (other) other.rows.forEach(function (cells) {
      if (cells.length < 2 || !cells[1].img) return;
      Object.keys(CFG.otherPics || {}).forEach(function (place) {
        var key = CFG.otherPics[place];
        if (nkey(place) !== nkey(cells[0].t) || cells[1].img.indexOf(key) > -1) return;   // untouched
        $$(".uk img, .uk source", scope).forEach(function (el) {
          if (((el.getAttribute("src") || "") + (el.getAttribute("srcset") || "")).indexOf(key + "-") < 0) return;
          if (el.tagName === "SOURCE") el.setAttribute("srcset", cells[1].img); else setPic(el, cells[1].img);
        });
      });
    });
  }
  function bestsellers(scope, C) {
    var s = sect(C, "bestsellers");
    var track = $(".best-head", scope) && $(".best-head", scope).parentNode.querySelector("[data-rail-track]");
    if (!s || !track || !catalog.length) return;
    var tpl = $("article.card", track);
    if (!tpl) return;
    var cards = s.rows.map(function (cells) {
      var k = nkey(cells[0] && cells[0].t), k2 = core(cells[0] && cells[0].t);
      if (!k) return null;
      var p = catalog.filter(function (x) { return nkey(x.name) === k || nkey(x.ours) === k; })[0] ||
              catalog.filter(function (x) { return core(x.name) === k2 || core(x.ours) === k2; })[0];
      if (!p) return null;
      var mine = cells[1] && cells[1].img;
      var old = $$("article.card", track).filter(function (c) { return c.getAttribute("data-product") === p.id; })[0];
      var card = old ? old.cloneNode(true) : extraCard(tpl, { tmpl: "x", name: p.name, img: "" });
      if (!old) {
        card.setAttribute("data-product", p.id);
        $$("[data-add]", card).forEach(function (b) { b.setAttribute("data-add", p.id); });
        $$("[data-wish]", card).forEach(function (b) { b.setAttribute("data-wish", p.id); });
        var a = $(".card-name a", card);
        if (a) { a.textContent = p.name; a.setAttribute("title", p.name); a.removeAttribute("data-name"); }
        var cat = $(".card-cat", card);
        if (cat) cat.textContent = p.edition || p.category || "";
        var pr = $("[data-card-price]", card), was = $("s.mrp", card);
        if (was) was.remove();
        if (pr) pr.textContent = p.price ? rupees(p.price) : "";
        setPic($("a.card-media img", card), p.img);
      }
      if (mine) { setPic($("a.card-media img", card), mine); card.setAttribute("data-keep-img", ""); }
      return card;
    }).filter(Boolean);
    if (!cards.length) return;
    track.textContent = "";
    cards.forEach(function (c) { track.appendChild(c); });
    window.dispatchEvent(new Event("resize"));   // the arrows measure again
  }

  // Secret Santa words and on/off, from the "Santa popup" table
  function santaFrom(C) {
    var s = sect(C, "santa popup");
    if (!s) return;
    var f = s.fields;
    var on = f["show popup"];
    if (on && /^(no|off|false|0)$/i.test(on)) { CFG.santa = null; return; }
    if (!CFG.santa && on && /^(yes|on|true|1)$/i.test(on)) CFG.santa = {};
    if (!CFG.santa) return;
    var map = { ask: "title", ask_sub: "line under title", ask_button: "button",
                won_title: "after login title", won: "after login text", won_button: "after login button" };
    Object.keys(map).forEach(function (k) { if (f[map[k]]) CFG.santa[k] = f[map[k]]; });
  }

  /* ---------- the menu, from Odoo's own menu editor ----------
     Until she first edits Odoo's menu (it still reads Home, Shop, Bulk
     Orders, About Us, FAQ, the menu from October) ours stands; from then on
     Odoo's is the menu, in Odoo's order, with Odoo's names. */
  function odooMenu() {
    var links = $$("#top #top_menu > li.nav-item > a.nav-link, #top #top_menu > li > a.dropdown-toggle").map(function (a) {
      return { href: a.getAttribute("href") || "#", label: a.textContent.replace(/\s+/g, " ").trim() };
    }).filter(function (l) { return l.label && !/^\/web\/(login|signup)/.test(l.href) && l.href !== "#"; });
    if (!links.length) return;
    var sig = links.map(function (l) { return l.href.replace(/\/+$/, "") || "/"; }).join(" ");
    if (sig === CFG.oldMenu) return;
    var nav = $(".uk-chrome nav.nav");
    if (nav) nav.innerHTML = links.map(function (l) { return '<a href="' + esc(l.href) + '">' + esc(l.label) + "</a>"; }).join("");
    var panel = $(".uk-chrome .drawer-panel");
    if (panel) {
      var old = $$("a[data-nav-item]", panel);
      var at = old.length ? old[0] : null;
      links.forEach(function (l) {
        var a = document.createElement("a");
        a.setAttribute("href", l.href);
        a.setAttribute("data-nav-item", "");
        a.textContent = l.label;
        if (at) panel.insertBefore(a, at); else panel.appendChild(a);
      });
      old.forEach(function (a) { a.remove(); });
    }
    markCurrent();
  }

  /* ---------- every page drawn fresh from the live repo ----------
     The Embed Code blocks pasted into Odoo in October still hold old copies.
     Odoo keeps those in a <template> and paints them itself; we hide them and
     put the current page in their place. Pages that do not exist in Odoo yet
     (Corporate and Wedding Orders, until she makes them) are Odoo's "page not
     found", and get drawn the same way. Her own Odoo blocks on any of these
     pages stay, below ours. */
  function pathKey() { return location.pathname.replace(/\/+$/, "") || "/"; }

  function markPasted() {
    $$("#wrap .s_embed_code, footer .s_embed_code").forEach(function (sec) {
      var tpl = $("template.s_embed_code_saved", sec);
      var code = tpl ? tpl.innerHTML : sec.innerHTML;
      if (/class="uk(\s|")/.test(code)) sec.classList.add("uk-pasted");
    });
  }

  function notFound() {
    return /^(page not found|404)/i.test(document.title) || !!$(".o_not_found, #wrap .o_page_404");
  }

  function freshPage() {
    var frag = CFG.fresh[pathKey()];
    if (!frag) return null;
    return fragment(frag).then(function (h) {
      markPasted();
      var box = mount(h);
      document.documentElement.classList.add("uk-fresh");
      if (notFound()) document.documentElement.classList.add("uk-own");
      var h1 = $("h1", box);
      if (h1 && notFound()) title(h1.textContent.trim());
      return box;
    });
  }

  function freshFooter() {
    var foot = $("footer#bottom, #bottom, footer");
    if (!foot || !CFG.footer) return Promise.resolve();
    return fragment(CFG.footer).then(function (h) {
      markPasted();
      var box = document.createElement("div");
      box.className = "uk uk-footer-fresh";
      box.innerHTML = h;
      var host = $("#footer", foot) || foot;
      host.insertBefore(box, host.firstChild);
      fixLinks(box);
      $$("[data-year]", box).forEach(function (el) { el.textContent = new Date().getFullYear(); });
      document.documentElement.classList.add("uk-fresh-footer");
    }).catch(function () { /* the pasted footer stays */ });
  }

  /* ---------- products straight from Odoo ---------- */

  // the name she gives a product in Odoo wins, unless ours only adds words
  // around it ("Aries" in Odoo, "Aries Copper Bottle" here, asked for in
  // round 9)
  function shownName(ours, odoo) {
    if (!odoo) return ours;
    var a = core(odoo), b = core(ours);
    if (!a || a === b) return ours;
    // a full name of hers (it says bottle, jar, tumbler ...) wins even when it
    // is the shorter one; a bare "Aries" does not
    if (within(a, b) && !/\b(bottle|jar|tumbler|bracelet|ring|set|glasses)\b/.test(norm(odoo))) return ours;
    return odoo;
  }

  function odooImg(o, size) {
    if (!o || !o.img) return "";
    return o.img.replace(/\/image_\d+(\/|$)/, "/image_" + (size || 1024) + "$1");
  }

  // Odoo products she added that are not in our catalogue: they join search,
  // the All products page and the category page whose name matches theirs
  var extras = [];

  /* Muskan, 18 Dec item 8: "out of stock". The list is hers: the "Out of
     stock" section of the Website content page (one product, edition or
     category per line), or ours (CFG.outOfStock) until she has one. A line
     matches when all its words are in the product's name, edition and
     category, so "Copper Bracelets" is every bracelet and "Aquarius Zodiac
     Copper Bottle" is the one bottle. A section with no lines = nothing out. */
  var OOS = [];
  // Muskan, 19 Dec: labels whenever she likes. An Odoo ribbon (product, Sales
  // tab) reading "Out of stock" or "Sold out" stops the sale, "Coming soon"
  // too, "In stock" lifts our list's out of stock, anything else is a tag.
  var IN_STOCK = /^(back )?in stock!?$|^available$/i, COMING = /^coming soon!?$/i;
  function labelOf(o) {
    var t = (o && o.label) || "";
    return !t || o.soldOut || IN_STOCK.test(t) ? "" : t.slice(0, 30);
  }
  function tagCard(card, o) {
    var tags = $(".card-tags", card), t = labelOf(o), el = tags && $(".uk-label", tags);
    if (!tags || !t) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement("span"); el.className = "tag tag-blue uk-label"; tags.insertBefore(el, tags.firstChild); }
    if (el.textContent !== t) el.textContent = t;
  }
  function oosStem(w) { return w.length > 3 ? w.replace(/s$/, "") : w; }
  function oosWords(line) {
    return nkey(line).split(" ").filter(function (w) { return w && w !== "and" && w !== "all" && w !== "the"; }).map(oosStem);
  }
  function oosFrom(C) {
    var s = sect(C || {}, "out of stock");
    OOS = (s ? s.lines : (CFG.outOfStock || [])).map(oosWords).filter(function (ws) { return ws.length; });
  }
  function entryOf(id) {
    for (var i = 0; i < catalog.length; i++) if (catalog[i].id === id) return catalog[i];
    return null;
  }
  function isOos(p) {
    if (!p) return false;
    // the ribbon on the product in Odoo has the last word, either way
    var o = oById[p.id];
    if (o && o.soldOut) return true;
    if (o && IN_STOCK.test(o.label || "")) return false;
    if (!OOS.length) return false;
    var hay = " " + nkey([p.ours || "", p.name, p.category, p.edition].join(" ")).split(" ").map(oosStem).join(" ") + " ";
    return OOS.some(function (ws) { return ws.every(function (w) { return hay.indexOf(" " + w + " ") >= 0; }); });
  }
  function markOosCard(card) {
    if (card.classList.contains("uk-oos")) return;
    card.classList.add("uk-oos");
    var add = $("[data-add]", card);
    if (add) { add.disabled = true; add.textContent = "Out of stock"; }
  }
  // the product page: nothing to buy, a WhatsApp line to hear when it is back
  function pdpOutOfStock(box, id) {
    box.classList.add("uk-oos-pdp");
    var p = entryOf(id);
    var row = $(".buy-row", box);
    if (row) {
      var text = "Hi Urban Kalakari, please tell me when the " + (p ? p.name : id) + " is back in stock.";
      row.innerHTML = '<button class="btn btn-ghost" type="button" disabled>Out of stock</button>' +
        '<a class="btn btn-accent" target="_blank" rel="noopener" href="https://wa.me/' + CFG.phone +
        "?text=" + encodeURIComponent(text) + '">Tell me when it is back</a>';
    }
    var h1 = $("h1", box);
    if (h1 && !$(".tag-oos", box)) h1.insertAdjacentHTML("beforebegin", '<p class="tag tag-oos pdp-oos">Out of stock</p>');
    $$(".engrave-box, .addon-box, .face-box, [data-odoo-options]", box).forEach(function (el) { el.hidden = true; });
  }
  // and names she wants off the site entirely, even while Odoo still has them
  function hiddenName(name) {
    var k = nkey(name);
    return (CFG.hidden || []).some(function (h) { return nkey(h) === k; });
  }
  var pdpBox = null, pdpId = null;

  // which shelf a product she added belongs on, read off its name
  function catOf(name) {
    var n = " " + norm(name) + " ";
    if (/ (combo|set|hamper) | and (two|2|four|4|six|6) glass/.test(n)) return "combo-sets";
    if (/ (bottle|bottles|sipper|flask) /.test(n)) return "copper-bottles";
    if (/ (jar|jars|jug) /.test(n)) return "copper-jars";
    if (/ (tumbler|tumblers|glass|glasses|mug) /.test(n)) return "copper-tumblers";
    if (/ (bracelet|bracelets|kada|cuff) /.test(n)) return "copper-bracelets";
    if (/ (ring|rings) /.test(n)) return "copper-rings";
    return "";
  }

  // Our product page for something only Odoo knows: name, price, photos,
  // description and options all come from Odoo, over a blank page of ours.
  function blankPage(tmpl) {
    var o = oList.filter(function (x) { return x.tmpl === tmpl; })[0];
    var cat = o && catOf(o.name);
    if (!cat || hiddenName(o.name) || /\bstraw\b/i.test(o.name)) return Promise.reject(new Error("not one of ours"));
    return fragment("p/blank-" + cat + ".html").then(function (h) {
      var box = mount(h);
      document.documentElement.classList.add("uk-pdp-on");
      var h1 = $("h1", box);
      if (h1) h1.textContent = o.name;
      var crumbs = $(".crumbs", box);
      if (crumbs) crumbs.lastChild.textContent = " " + o.name;
      $$("[data-our-copy], .pdp-tagline", box).forEach(function (el) { el.remove(); });
      var odoo = $("#product_details") || document;
      var say = $(".o_wsale_product_description, [itemprop='description'], .oe_structure + p", odoo);
      var at = $("[data-our-details]", box);
      if (say && at && say.textContent.trim()) {
        var d = document.createElement("div");
        d.className = "prose";
        d.innerHTML = "<p></p>";
        d.firstChild.textContent = say.textContent.replace(/\s+/g, " ").trim();
        at.parentNode.insertBefore(d, at);
      }
      var pics = odooGallery(odoo);
      if (!pics.length && o.img) pics = [{ src: odooImg(o, 1024), full: odooImg(o, 1920), name: "" }];
      pdpFromOdoo(box, o);
      useOdooGallery(box, pics);
      initPdpButtons(box);
      initProduct();
      title(o.name);
    });
  }

  function findExtras() {
    var used = {};
    Object.keys(oById).forEach(function (k) { used[oById[k].url] = 1; });
    extras = oList.filter(function (o) { return !used[o.url] && !/\bstraw\b/i.test(o.name) && !hiddenName(o.name); });
    extras.forEach(function (o) {
      var id = "odoo-" + o.tmpl;
      oById[id] = o;
      o.cat = catOf(o.name);
      catalog.push({ id: id, name: o.name, price: o.price, mrp: o.mrp, img: odooImg(o, 512), url: o.url,
                     category: (o.cat || "").replace(/-/g, " "), edition: "", t: norm(o.name), k: "", variants: [] });
    });
  }

  function extraCard(tpl, o) {
    var card = tpl.cloneNode(true);
    var id = "odoo-" + o.tmpl;
    card.setAttribute("data-product", id);
    card.removeAttribute("data-look");
    card.removeAttribute("data-keep-img");
    card.classList.remove("uk-not-in-odoo");
    card.hidden = false;
    $$("[data-add], [data-wish]", card).forEach(function (b) {
      b.setAttribute(b.hasAttribute("data-add") ? "data-add" : "data-wish", id);
      b.removeAttribute("data-needs-options"); b.disabled = false;
    });
    var add = $("[data-add]", card);
    if (add) add.textContent = "Add to cart";
    $$(".card-name a, .card-name", card).forEach(function (n) { if (!$("a", n)) n.textContent = o.name; });
    var ed = $(".card-edition, .card-cat", card);
    if (ed) ed.textContent = "";
    var pic = $("a.card-media img", card) || $("img", card);
    if (pic) { pic.src = odooImg(o, 512); pic.removeAttribute("srcset"); pic.alt = o.name; }
    $$("a.card-media img + img, .card-hover", card).forEach(function (x) { x.remove(); });
    return card;
  }

  function placeExtras(grid, list) {
    var tpl = $("article.card[data-product]", grid);
    if (!tpl || !list.length) return;
    list.forEach(function (o) {
      var c = extraCard(tpl, o);
      var holder = tpl.parentNode.tagName === "LI" ? tpl.parentNode.cloneNode(false) : null;
      if (holder) { holder.appendChild(c); grid.appendChild(holder); } else grid.appendChild(c);
    });
  }

  var odooCats = null;   // [{name, url}] off the shop sidebar
  function showExtras() {
    var drawn = $(".uk-drawn");
    if (!drawn || !extras.length) return;
    var own = ownPage();
    if (!own || own.kind !== "c") return;
    var grid = $(".grid-products", drawn);
    if (!grid) return;
    var mine = own.id === "all" ? extras : extras.filter(function (o) { return o.cat === own.id; });
    placeExtras(grid, mine);
    wireCards();
  }

  /* On our product page: Odoo's photos, Odoo's description, Odoo's options. */
  function odooGallery(odoo) {
    var seen = {}, out = [];
    $$("#product_detail img", document).forEach(function (im) {
      var src = im.getAttribute("src") || "";
      var m = /\/web\/image\/(product\.(?:product|template|image))\/(\d+)\//.exec(src);
      if (!m || /image_(64|128|256)\//.test(src)) return;
      var key = m[1] + m[2];
      if (seen[key]) return;
      seen[key] = 1;
      out.push({ src: src.replace(/\/image_\d+\//, "/image_1024/"), full: src.replace(/\/image_\d+\//, "/image_1920/"),
                 name: (im.getAttribute("alt") || "").trim() });
    });
    return out;
  }

  function useOdooGallery(box, pics) {
    var spin = pics.filter(function (p) { return /^360/i.test(p.name); });
    var still = pics.filter(function (p) { return !/^360/i.test(p.name); });
    var gal = $("[data-gallery]", box);
    if (!gal) return;
    var main = $(".gallery-main img", gal);
    var zoom = $(".gallery-main [data-zoom-open]", gal);
    var thumbs = $(".gallery-thumbs", gal);
    // she added photos of her own (more than the one imported): hers replace
    // ours; with only the one, it replaces our first and ours follow
    if (still.length && main) {
      main.src = still[0].src; main.removeAttribute("srcset"); main.removeAttribute("sizes");
      if (zoom) zoom.setAttribute("data-zoom", still[0].full);
      if (still.length > 1 || !thumbs) {
        if (!thumbs) {
          thumbs = document.createElement("div");
          thumbs.className = "gallery-thumbs";
          thumbs.setAttribute("role", "group");
          thumbs.setAttribute("aria-label", "Product images");
          gal.appendChild(thumbs);
        }
        thumbs.innerHTML = still.map(function (p, i) {
          return '<button class="gallery-thumb" type="button" data-full="' + esc(p.src) + '" data-zoom="' + esc(p.full) +
            '" aria-current="' + (i ? "false" : "true") + '" aria-label="View image ' + (i + 1) + '"><img src="' +
            esc(p.src.replace("/image_1024/", "/image_256/")) + '" alt="" width="68" height="85" loading="lazy"></button>';
        }).join("");
        if (still.length < 2) thumbs.hidden = true;
      } else {
        var first = $(".gallery-thumb", thumbs);
        if (first) {
          first.setAttribute("data-full", still[0].src); first.setAttribute("data-zoom", still[0].full);
          var ti = $("img", first); if (ti) ti.src = still[0].src.replace("/image_1024/", "/image_256/");
        }
      }
    }
    if (spin.length > 1) initSpin(gal, spin);
  }

  /* Muskan item 9: a 360 degree view. Photos in Odoo named "360 ..." (one
     per angle, in order) turn as the shopper drags across, or moves the mouse
     over, the picture. Any number of photos; 24 or more turns smoothly. */
  function initSpin(gal, frames) {
    var holder = $(".gallery-main", gal);
    if (!holder) return;
    var main = $("img", holder);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-thumb gallery-thumb-360";
    btn.setAttribute("aria-label", "Turn the product around, 360 degrees");
    btn.innerHTML = '<span style="font:700 13px var(--display)">360°</span>';
    var thumbs = $(".gallery-thumbs", gal);
    if (thumbs) { thumbs.hidden = false; thumbs.insertBefore(btn, thumbs.firstChild); }
    frames.forEach(function (f) { var i = new Image(); i.src = f.src; });
    var on = false, i = 0, startX = 0, startI = 0;
    var hint = document.createElement("span");
    hint.className = "spin-hint";
    hint.textContent = "Drag to turn it around";
    function show(n) { i = (n % frames.length + frames.length) % frames.length; main.src = frames[i].src; main.removeAttribute("srcset"); }
    function start() {
      on = true; holder.classList.add("spin"); holder.appendChild(hint); show(0);
      if (thumbs) $$(".gallery-thumb", thumbs).forEach(function (t) { t.setAttribute("aria-current", t === btn ? "true" : "false"); });
    }
    btn.addEventListener("click", start);
    if (thumbs) thumbs.addEventListener("click", function (e) { if (!e.target.closest(".gallery-thumb-360")) { on = false; holder.classList.remove("spin"); hint.remove(); } });
    holder.addEventListener("pointerdown", function (e) { if (!on) return; startX = e.clientX; startI = i; holder.setPointerCapture(e.pointerId); });
    holder.addEventListener("pointermove", function (e) {
      if (!on) return;
      var w = holder.clientWidth || 1;
      if (e.buttons) show(startI + Math.round((e.clientX - startX) / w * frames.length));
      else if (e.pointerType === "mouse") show(Math.round(e.offsetX / w * frames.length));
    });
    holder.addEventListener("click", function (e) { if (on) { e.preventDefault(); e.stopPropagation(); } }, true);
    start();
  }

  // her own description (Odoo's "full description" blocks under the product)
  function useOdooDescription(box) {
    var d = $("#product_full_description");
    if (!d || d.textContent.replace(/\s+/g, "").length < 30) return;
    d.classList.add("uk-odoo-desc");
    // 18 Dec item 6: every bottle is 950 ml, whatever an older description says
    if (/bottle|sipper/i.test(($("h1", box) || d).textContent)) {
      var walk = document.createTreeWalker(d, NodeFilter.SHOW_TEXT);
      for (var nd = walk.nextNode(); nd; nd = walk.nextNode()) {
        if (/700\s?ml/i.test(nd.nodeValue)) nd.nodeValue = nd.nodeValue.replace(/700\s?ml/gi, "950 ml");
      }
    }
    // right under the product, not after the shelves at the foot of the page
    var ours = $("[data-our-copy]", box);
    var top = ours && ours.closest(".wrap");
    if (top && top.parentNode) top.parentNode.insertBefore(d, top.nextSibling);
    $$("[data-our-copy], [data-our-details]", box).forEach(function (el) { el.hidden = true; });
  }

  /* Item 14 (and any choice she adds in Odoo): every Odoo attribute on the
     product that is not the engraving becomes a row of round buttons. A click
     ticks Odoo's own hidden choice, so Odoo works out the price and the
     variant, and our price follows Odoo's. An attribute whose name mentions
     glasses gets the wording she asked for. */
  function initOdooOptions(box, odoo, eng) {
    var slot = $("[data-odoo-options]", box);
    if (!slot || !odoo) return;
    var groups = {};
    $$(".js_add_cart_variants input.js_variant_change, .js_add_cart_variants select.js_variant_change", odoo).forEach(function (el) {
      if (eng && el.name === eng.custom.name) return;
      (groups[el.name] = groups[el.name] || []).push(el);
    });
    var names = Object.keys(groups);
    if (!names.length) return;
    names.forEach(function (name) {
      var els = groups[name];
      var li = els[0].closest("li, .variant_attribute, [data-attribute_name]");
      var label = (li && (li.getAttribute("data-attribute_name") || li.getAttribute("data-attribute-name"))) ||
                  els[0].getAttribute("data-attribute-name") ||
                  (li && $(".attribute_name, strong, h6, legend", li) && $(".attribute_name, strong, h6, legend", li).textContent) || "Choose";
      label = label.replace(/\s+/g, " ").trim();
      if (/glass/i.test(label)) label = "Please select the number of glasses";
      var opts = [];
      if (els[0].tagName === "SELECT") {
        $$("option", els[0]).forEach(function (op) { opts.push({ el: els[0], value: op.value, name: op.textContent.trim(), extra: "", on: op.selected }); });
      } else {
        els.forEach(function (r) {
          var lab = r.closest("label") || (r.id && $('label[for="' + r.id + '"]', odoo)) || r.parentNode;
          var badge = lab && $(".badge", lab);
          var nm = r.getAttribute("data-value-name") || (lab ? lab.textContent.replace(badge ? badge.textContent : "", "") : r.value);
          opts.push({ el: r, value: r.value, name: nm.replace(/\s+/g, " ").trim(), extra: badge ? badge.textContent.replace(/\s+/g, " ").trim() : "", on: r.checked });
        });
      }
      var row = document.createElement("div");
      row.className = "option-group";
      row.innerHTML = '<p class="option-label">' + esc(label) + '</p><div class="opt-circles" role="group" aria-label="' + esc(label) + '"></div>';
      var wrap = $(".opt-circles", row);
      opts.forEach(function (op) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "opt-circle";
        b.setAttribute("aria-pressed", op.on ? "true" : "false");
        b.innerHTML = esc(op.name) + (op.extra ? "<small>" + esc(op.extra) + "</small>" : "");
        b.addEventListener("click", function () {
          $$(".opt-circle", wrap).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
          if (op.el.tagName === "SELECT") { op.el.value = op.value; op.el.dispatchEvent(new Event("change", { bubbles: true })); }
          else { op.el.checked = true; op.el.click(); op.el.dispatchEvent(new Event("change", { bubbles: true })); }
        });
        wrap.appendChild(b);
      });
      slot.appendChild(row);
    });
    slot.hidden = false;
    // our price follows Odoo's as the choice changes it
    var amount = $("[data-price]", box);
    var src = $(".product_price", odoo);
    if (amount && src && window.MutationObserver) {
      new MutationObserver(function () {
        var p = odooNum($(".oe_price .oe_currency_value", src));
        if (p) { amount.setAttribute("data-base", p); amount.textContent = rupees(p); var addon = $("[data-addon]", box); if (addon) addon.dispatchEvent(new Event("change", { bubbles: true })); }
      }).observe(src, { childList: true, subtree: true, characterData: true });
    }
  }

  /* ---------- boot ---------- */

  function boot() {
    if (window.__ukBooted) return;
    window.__ukBooted = true;
    var html = document.documentElement;
    if (pathKey() === CFG.contentUrl) html.classList.add("uk-content-page");
    var content = editing() ? Promise.resolve({}) : loadContent();
    if (!editing()) { injectChrome(); odooHead(); odooMenu(); }
    markShop();
    fixLinks();
    $$(".uk [data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    initCardClicks(); initCartTotals();
    // search reads `catalog` each time it renders, so it can open before the
    // catalogue lands; until then it offers nothing rather than failing
    if ($("#search-dialog")) initSearch();
    initDrawer();

    var ours = loadCatalog().catch(function () { return []; });
    var theirs = odooProducts().then(function (list) { oLoaded = list.length > 0; return list; })
                               .catch(function () { return []; });
    var matched = Promise.all([ours, theirs]).then(function (both) {
      oList = both[1];
      if (both[0].length && both[1].length) oById = matchProducts(both[0], both[1]);
      catalog = overlayOdoo(both[0]);
    });

    var own = editing() ? null : ownPage();
    var tmpl = editing() ? 0 : odooProductPage();
    var drawn;
    if (own && own.kind === "c") {
      drawn = fragment("c/" + own.id + ".html").then(function (h) {
        mount(h);
        html.classList.add("uk-own");
        var h1 = $(".uk-drawn h1");
        if (h1) title(h1.textContent.trim());
      });
    } else if (own && own.kind === "p") {
      var page = fragment("p/" + own.id + ".html");
      drawn = matched.then(function () {
        var o = oById[own.id];
        if (o) { location.replace(o.url); return new Promise(function () {}); }
        return page.then(function (h) {
          var box = mount(h);
          html.classList.add("uk-own");
          pdpComingSoon(box, own.id);
          pdpBox = box; pdpId = own.id;
          var h1 = $("h1", box);
          if (h1) title(h1.textContent.trim());
          initProduct();
        });
      });
    } else if (tmpl) {
      drawn = matched.then(function () {
        var id = ourIdFor(tmpl);
        if (!id) return blankPage(tmpl);
        return fragment("p/" + id + ".html").then(function (h) {
          var box = mount(h);
          html.classList.add("uk-pdp-on");
          pdpFromOdoo(box, oById[id]);
          initPdpButtons(box);
          pdpBox = box; pdpId = id;
          initProduct();
        });
      });
    } else {
      drawn = editing() ? Promise.resolve() : (freshPage() || Promise.resolve());
    }
    var foot = editing() ? Promise.resolve() : freshFooter();

    Promise.all([drawn.catch(function () { /* fall back to Odoo's own page */ }), content, foot]).then(function (r) {
      var C = r[1] || {};
      HERS = C;
      // her words and pictures over ours, then everything starts moving
      applyContent(document, C);
      oosFrom(C);
      swapPictures(document, C);
      if (pdpBox) {
        var mineO = oById[pdpId];
        if (isOos(entryOf(pdpId))) pdpOutOfStock(pdpBox, pdpId);
        else if (mineO && COMING.test(mineO.label || "")) pdpComingSoon(pdpBox, pdpId);
        if (labelOf(mineO) && $("h1", pdpBox)) $("h1", pdpBox).insertAdjacentHTML("beforebegin", '<p class="tag tag-blue uk-label">' + esc(labelOf(mineO)) + "</p>");
      }
      shuffleRails(document);
      santaFrom(C);
      if (!editing() && !initSanta()) initPopup();
      unwait();
      html.classList.remove("uk-fresh-wait");
      initOdooForms();
      initCarousel(); initOffer(); initSwipe(); initInviewPlay(); initRails(); initVideos();
      initShop();
      return matched;
    }).then(function () {
      if (oLoaded) findExtras();
      bestsellers(document, HERS);
      wireCards();
      showExtras();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
