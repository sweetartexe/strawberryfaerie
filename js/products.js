/*
 * Strawberry Faerie: shop data
 * ------------------------------------------------------------
 * Edit this file to add real products. No build step needed.
 *
 * CATEGORY fields:
 *   id, name, blurb, icon (emoji, decorative), fulfillment ("ship" | "local"),
 *   fulfillmentNote, cottageFood (true for food made under Texas cottage-food law)
 *
 * PRODUCT fields:
 *   id           unique slug, e.g. "lavender-oat-soap"
 *   category     one of the category ids below
 *   name         product name
 *   price        number in USD (e.g. 8.5) or null if not set yet
 *   description  short description
 *   image        path like "assets/products/lavender-oat-soap.jpg", or null
 *   imageAlt     alt text describing the photo
 *   ingredients  REQUIRED for cottage-food items (jams, jellies, baked goods)
 *   allergens    REQUIRED for cottage-food items, e.g. "Contains: wheat, milk, eggs"
 *   placeholder  true = shows the "placeholder" ribbon; delete for real items
 *
 * TODO (Arti): replace every placeholder item below with real products.
 */

window.SF_CATEGORIES = [
  {
    id: "jams",
    name: "Jams & Jellies",
    icon: "🍓",
    blurb: "Small-batch preserves, stirred slowly and sealed with love.",
    fulfillment: "local",
    fulfillmentNote: "Local pickup or hand delivery in Texas only",
    cottageFood: true
  },
  {
    id: "seasonal",
    name: "Seasonal Items",
    icon: "🍂",
    blurb: "Limited-run goodies that change with the seasons.",
    fulfillment: "ship",
    // TODO (Arti): confirm shipping for seasonal items (food items must be local only).
    fulfillmentNote: "Shipping details coming soon"
  },
  {
    id: "baked",
    name: "Baked Goods",
    icon: "🍞",
    blurb: "Fresh-baked bread and treats straight from the faerie's oven.",
    fulfillment: "local",
    fulfillmentNote: "Local pickup or hand delivery in Texas only",
    cottageFood: true
  }
];

// Required Texas cottage-food disclosure (shown on food categories and food cards).
// TODO (Arti): double-check current Texas DSHS cottage food labeling rules.
window.SF_COTTAGE_DISCLOSURE =
  "This food is made in a home kitchen and is not inspected by the Department of State Health Services or a local health department.";

function sfPlaceholder(category, n, food) {
  var item = {
    id: category + "-placeholder-" + n,
    category: category,
    name: "Product name",
    price: null,
    description: "Short description coming soon.",
    image: null,
    imageAlt: "",
    placeholder: true
  };
  if (food) {
    item.ingredients = "To be added";
    item.allergens = "To be added";
  }
  return item;
}

window.SF_PRODUCTS = [
  {
  "id": "fire-starters",
  "category": "seasonal",
  "name": "Fire Starters",
  "price": 10,
  "description": "Handmade seasonal fire starters made only with cotton, wax, and festive holiday add-ons. For starting wood fires only. Sold by the dozen.",
  "image": "fire starters.jpg",
  "imageAlt": "Seasonal fire starters"
}, {
  "id": "custom-cookie-cutters",
  "priceLabel": "Price Varies by Order",
  "callToOrder": true,
  "category": "seasonal",
  "name": "Custom Cookie Cutters",
  "price": null,
  "description": "Custom 3D-printed cookie cutters and stamps made to order. From holiday shapes and personalized designs to special occasions, bring your baking ideas to life.",
  "image": "custom cookie cutters.jpg",
  "imageAlt": "Custom cookie cutters"
}, {
  "id": "christmas-scrunchies",
  "category": "seasonal",
  "name": "Christmas Scrunchies",
  "price": 10,
  "description": "Handmade Christmas scrunchies that add a festive touch to your holiday outfits. Sold in packs of 5.",
  "image": "christms scrunchies.avif",
  "imageAlt": "Christmas scrunchies"
},
  {
  "id": "apple-butter",
  "name": "Apple Butter",
  "description": "Smooth, slow-cooked apple spread with cozy warming spices.",
  "category": "jams",
  "price": 8,
  "image": "Apple-Butter-7.jpg",
  "imageAlt": "Jar of apple butter",
  "ingredients": "Apples, Brown Sugar, Vanilla, Cinnamon, Nutmeg, Clove",
  "allergens": "No Major Allergens"
},
  {
  "id": "cranberry-pepper-jelly",
  "stockNotice": "Limited Stock",
  "name": "Cranberry Pepper Jelly",
  "description": "A sweet and tangy cranberry jelly with a touch of pepper heat.",
  "badge": "Fan Favorite",
  "category": "jams",
  "price": 12,
  "image": "easy-homemade-cranberry-sauce.jpg",
  "imageAlt": "Illustrative bowl of cranberry sauce",
  "ingredients": "Orange Juice, Sugar, Cranberries, Habanero, Cinnamon, Nutmeg, Clove",
  "allergens": "No Major Allergens"
},
  {
  "id": "sugar-plum-preserves",
  "stockNotice": "Limited Stock",
  "name": "Sugar Plum Preserves",
  "description": "Sweet, fruity plum preserves with a festive touch.",
  "category": "jams",
  "price": 10,
  "image": "images.jpg",
  "imageAlt": "Illustrative plate of sugar plums",
  "ingredients": "Sugar, Plums",
  "allergens": "No Major Allergens"
},
  {
  "id": "tx-roadhouse-bread",
  "category": "baked",
  "name": "TX Roadhouse Bread",
  "badge": "Fan Favorite",
  "price": null,
  "description": "Soft, fluffy, Texas Roadhouse-inspired bread.",
  "image": "TX Roadhouse Rolls.jpg",
  "imageAlt": "Texas Roadhouse-inspired bread rolls",
  "ingredients": "To be added",
  "allergens": "To be added"
},
  {
  "id": "gingerbread-cookies",
  "category": "baked",
  "name": "Ginger Bread Cookies",
  "price": null,
  "description": "Classic warmly spiced gingerbread cookies. Sold by the dozen.",
  "image": "gingerbread-cookies.avif",
  "imageAlt": "Gingerbread cookies",
  "ingredients": "To be added",
  "allergens": "To be added"
},
  {
  "id": "sugar-cookies",
  "category": "baked",
  "name": "Sugar Cookies",
  "price": null,
  "description": "Homemade sugar cookies. Sold by the dozen.",
  "image": "sugar-cookies.webp",
  "imageAlt": "Sugar cookies",
  "ingredients": "To be added",
  "allergens": "To be added"
},
  {
  "id": "cake-pops",
  "category": "baked",
  "name": "Cake Pops",
  "price": null,
  "description": "Bite-sized cake treats on a stick. Sold by the dozen.",
  "image": "Cake Pops.jpg",
  "imageAlt": "Cake pops",
  "ingredients": "To be added",
  "allergens": "To be added"
}

  /* Example of a real item (copy, edit, and remove `placeholder`):
  ,{
    id: "strawberry-jam",
    category: "jams",
    name: "Strawberry Jam (8 oz)",
    price: 8,
    description: "…",
    image: "assets/products/strawberry-jam.jpg",
    imageAlt: "A jar of strawberry jam tied with a pink ribbon",
    ingredients: "Ingredients: …",
    allergens: "Allergens: none known"
  }
  */
];
