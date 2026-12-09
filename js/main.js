/* Strawberry Faerie: shared site script (all pages). */
(function () {
  "use strict";

  var categories = window.SF_CATEGORIES || [];
  var products = window.SF_PRODUCTS || [];
  var disclosure = window.SF_COTTAGE_DISCLOSURE || "";

  function $(sel) { return document.querySelector(sel); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function price(p) { return typeof p === "number" ? "$" + p.toFixed(2).replace(/\.00$/, "") : "$—"; }
  function findCat(id) { return categories.find(function (c) { return c.id === id; }); }
  function findProduct(id) { return products.find(function (p) { return p.id === id; }); }

  /* ---------- Mobile nav ---------- */
  var toggle = $(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });
  }

  /* ---------- Toast ---------- */
  var toastEl = $("[data-toast]");
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 3200);
  }

  /* ---------- Cart (localStorage, shared by all pages) ----------
   * No payments yet. TODO: wire to Square or Stripe checkout (see README).
   */
  var CART_KEY = "sf-cart";
  function loadCart() {
    try { var c = JSON.parse(localStorage.getItem(CART_KEY)); return Array.isArray(c) ? c : []; }
    catch (e) { return []; }
  }
  var cart = loadCart();
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
    renderCount();
    renderCartPage();
  }
  function cartCount() { return cart.reduce(function (s, i) { return s + i.qty; }, 0); }
  function renderCount() {
    var n = cartCount();
    var countEl = $("[data-cart-count]");
    var btn = $("[data-cart-button]");
    if (countEl) { countEl.textContent = n; countEl.classList.toggle("has-items", n > 0); }
    if (btn) btn.setAttribute("aria-label", "Cart, " + n + (n === 1 ? " item" : " items"));
  }
  function addToCart(id, quantity) {
    var product = findProduct(id);
    if (!product || product.callToOrder) return;
    var amount = Math.max(1, Math.floor(Number(quantity) || 1));
    var line = cart.find(function (i) { return i.id === id; });
    if (line) line.qty += amount; else cart.push({ id: id, qty: amount });
    saveCart();
    toast("Added to your basket! Online checkout is coming soon.");
  }
  function setQty(id, qty) {
    cart = cart.map(function (i) { return i.id === id ? { id: i.id, qty: qty } : i; })
               .filter(function (i) { return i.qty > 0; });
    saveCart();
  }
  // keep other open tabs in sync
  window.addEventListener("storage", function (e) {
    if (e.key === CART_KEY) { cart = loadCart(); renderCount(); renderCartPage(); }
  });
  window.SFCart = { get: function () { return cart.slice(); }, add: addToCart, setQty: setQty, clear: function () { cart = []; saveCart(); } };

  /* ---------- Category link tiles (home + about) ---------- */
  document.querySelectorAll("[data-category-links]").forEach(function (list) {
    categories.forEach(function (c) {
      var li = el("li");
      var a = el("a", "category-link");
      a.href = "shop.html#" + c.id;
      a.appendChild((function () { var icon = el("span", "tab-icon", c.id === "jams" ? "" : c.icon); if (c.id === "jams") icon.innerHTML = '<img alt="" src="data:image/webp;base64,UklGRrIDAABXRUJQVlA4WAoAAAAQAAAALwAAKwAAQUxQSNMBAAABkEPbtqk95/9j27bNzrbtpLJVmVXS2bZt27Zt6519d/GQ+15YRsQEyL9qkphoZdt5b3mCSCUe5rB7pEQ6m3MJRCRXk7rJwkpSqUbOOCKykBUl+dR35OFk4VQ4T74/NSiZlDa9Y1bR3T6cdfz4huSJggk/jOhEOtv7PL6YOIzYY6ZO6tpLHN5q9GbvQ56ombzpx7tJw0j7ittbLjzugI6SuHf0Ljlcwoy3km4FDKAgv6/vm8BabH4RyT3+pgEUvubD5EpiPWbElilbn7z7iqAKQ85NbEsy3yFpTCC34dqUtiTbCQOb5K0JWexkX/mJtGAeLJlUMdZK9ovkl1M2nucUu3E38OnXHvv4c+AES6XwdfS02oSnAqoKQAEeirHTmK9LNpjlUkB9ASjvJLFT9M33fPEPuQBVVaiqowrlwxR2pMa3urIziKpCVQFeiGtJrreSeVQXoAoXVMFFYrnIxzLSiaoAFADUG2xgKcumxfElxVXCW90AlJvjWkqQXkSkifFQBeBh3hSRcGfTFZR9JOTk2+mlABQ8njAsSb2TgMKb78pL+Mk3EL781kyimPo0VdWjj0Sz8APCzWkS1RLXaEDuTBIZybLgK78tTC1RLlqtmPyfBQBWUDgguAEAAPAJAJ0BKjAALAA+nUacSyWjoqGjjPiwE4lsAMI3i56uLXdmue60wDeM/9BggBz4V8mBIkwpxTHRv4M3Lj32B5DF5UK3SzPVTEzD2t8kpMYljwXakJm+2RAA/vo6X39hSIgPm/3sCUHdF+bVxgGT9NCcjgAsklY6nU8sWF4jTYnaMNo6wsMsBSNMabWarw4OgXP3n+Vl++oX/rUd7feHX6SI2K9jUE8Sr9bzwizbI2cMaSlIHvXgxo8W8XyKNI/JaOMCGrJVyEqxl4cNRezudlyWDTqdO1tfzsrJYLrZqtRdbbYf8t+TpAjUZXGxe9i49BfeTrnWY1upuIk2jI/ce3ysENLAzr2Ss2C5XKd9z9hLpXnOD6tRnVgX7nFFeORrhMDSaShgOrwPDhIoPW/vNeAGJ81aY+N3nVMk/JaZqLjzzezEHnAapzXBql6VQJzA42zoYHfi6HHL0yQ10y0yVPkOG0uQBW5cmw1l6c5hhDHgw6GruvWjvzSxH2QI9zW6TP7CHP4U/Sj66C1HcOSGRnmfq0lTwB1qQSx3TlwKJGijhu5w5Fpui2e/PqpZpM/+2blMInlisOAA" style="width:1.35em;height:1.35em;object-fit:contain;vertical-align:middle">'; return icon; })()).setAttribute("aria-hidden", "true");
      a.appendChild(el("span", "cl-name", c.name));
      a.appendChild(el("span", "cl-blurb", c.blurb));
      a.appendChild(el("span", "tab-note " + (c.fulfillment === "local" ? "is-local" : "is-ship"), shortNote(c)));
      li.appendChild(a);
      list.appendChild(li);
    });
  });
  function shortNote(c) {
    if (c.fulfillment === "local") return "Texas pickup only";
    return c.fulfillmentNote === "Ships anywhere" ? "Ships anywhere" : "Details soon";
  }

  function chooseQuantity(p, trigger) {
    var dialog = el("dialog", "basket-quantity-dialog");
    dialog.setAttribute("aria-labelledby", "basket-dialog-title");
    var title = el("h3", "", p.name);
    title.id = "basket-dialog-title";
    dialog.appendChild(title);
    var dozen = /sold by the dozen/i.test(p.description || "");
    dialog.appendChild(el("p", "", dozen ? "Select number of dozens" : p.id === "christmas-scrunchies" ? "Select number of packs of five" : "Select quantity"));
    var count = 1;
    var controls = el("div", "qty basket-quantity-controls");
    var minus = el("button", "qty-btn", "−");
    var value = el("span", "qty-val", "1");
    value.setAttribute("aria-live", "polite");
    var plus = el("button", "qty-btn", "+");
    minus.type = plus.type = "button";
    minus.setAttribute("aria-label", "Decrease quantity");
    plus.setAttribute("aria-label", "Increase quantity");
    function refresh() { value.textContent = String(count); minus.disabled = count <= 1; }
    minus.addEventListener("click", function () { if (count > 1) count--; refresh(); });
    plus.addEventListener("click", function () { count++; refresh(); });
    controls.append(minus, value, plus);
    dialog.appendChild(controls);
    refresh();
    var confirm = el("button", "btn btn-primary btn-small btn-block", "Add to Basket");
    confirm.type = "button";
    confirm.addEventListener("click", function () { addToCart(p.id, count); dialog.close(); });
    dialog.appendChild(confirm);
    var cancel = el("button", "btn btn-ghost btn-small btn-block", "Cancel");
    cancel.type = "button";
    cancel.addEventListener("click", function () { dialog.close(); });
    dialog.appendChild(cancel);
    dialog.addEventListener("close", function () { dialog.remove(); trigger.focus(); });
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  /* ---------- Shop page ---------- */
  var tabsEl = $("[data-category-tabs]");
  if (tabsEl && categories.length) initShop();

  function initShop() {
    var infoEl = $("[data-category-info]");
    var gridEl = $("[data-product-grid]");
    var panelEl = $("[data-category-panel]");
    panelEl.id = "shop-panel";

    categories.forEach(function (c) {
      var b = el("button", "category-tab");
      b.type = "button";
      b.id = "tab-" + c.id;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-controls", "shop-panel");
      b.dataset.cat = c.id;
      b.appendChild((function () { var icon = el("span", "tab-icon", c.id === "jams" ? "" : c.icon); if (c.id === "jams") icon.innerHTML = '<img alt="" src="data:image/webp;base64,UklGRrIDAABXRUJQVlA4WAoAAAAQAAAALwAAKwAAQUxQSNMBAAABkEPbtqk95/9j27bNzrbtpLJVmVXS2bZt27Zt6519d/GQ+15YRsQEyL9qkphoZdt5b3mCSCUe5rB7pEQ6m3MJRCRXk7rJwkpSqUbOOCKykBUl+dR35OFk4VQ4T74/NSiZlDa9Y1bR3T6cdfz4huSJggk/jOhEOtv7PL6YOIzYY6ZO6tpLHN5q9GbvQ56ombzpx7tJw0j7ittbLjzugI6SuHf0Ljlcwoy3km4FDKAgv6/vm8BabH4RyT3+pgEUvubD5EpiPWbElilbn7z7iqAKQ85NbEsy3yFpTCC34dqUtiTbCQOb5K0JWexkX/mJtGAeLJlUMdZK9ovkl1M2nucUu3E38OnXHvv4c+AES6XwdfS02oSnAqoKQAEeirHTmK9LNpjlUkB9ASjvJLFT9M33fPEPuQBVVaiqowrlwxR2pMa3urIziKpCVQFeiGtJrreSeVQXoAoXVMFFYrnIxzLSiaoAFADUG2xgKcumxfElxVXCW90AlJvjWkqQXkSkifFQBeBh3hSRcGfTFZR9JOTk2+mlABQ8njAsSb2TgMKb78pL+Mk3EL781kyimPo0VdWjj0Sz8APCzWkS1RLXaEDuTBIZybLgK78tTC1RLlqtmPyfBQBWUDgguAEAAPAJAJ0BKjAALAA+nUacSyWjoqGjjPiwE4lsAMI3i56uLXdmue60wDeM/9BggBz4V8mBIkwpxTHRv4M3Lj32B5DF5UK3SzPVTEzD2t8kpMYljwXakJm+2RAA/vo6X39hSIgPm/3sCUHdF+bVxgGT9NCcjgAsklY6nU8sWF4jTYnaMNo6wsMsBSNMabWarw4OgXP3n+Vl++oX/rUd7feHX6SI2K9jUE8Sr9bzwizbI2cMaSlIHvXgxo8W8XyKNI/JaOMCGrJVyEqxl4cNRezudlyWDTqdO1tfzsrJYLrZqtRdbbYf8t+TpAjUZXGxe9i49BfeTrnWY1upuIk2jI/ce3ysENLAzr2Ss2C5XKd9z9hLpXnOD6tRnVgX7nFFeORrhMDSaShgOrwPDhIoPW/vNeAGJ81aY+N3nVMk/JaZqLjzzezEHnAapzXBql6VQJzA42zoYHfi6HHL0yQ10y0yVPkOG0uQBW5cmw1l6c5hhDHgw6GruvWjvzSxH2QI9zW6TP7CHP4U/Sj66C1HcOSGRnmfq0lTwB1qQSx3TlwKJGijhu5w5Fpui2e/PqpZpM/+2blMInlisOAA" style="width:1.35em;height:1.35em;object-fit:contain;vertical-align:middle">'; return icon; })()).setAttribute("aria-hidden", "true");
      b.appendChild(el("span", "tab-name", c.name));
      b.appendChild(el("span", "tab-note " + (c.fulfillment === "local" ? "is-local" : "is-ship"), shortNote(c)));
      b.addEventListener("click", function () { select(c.id, false, true); });
      tabsEl.appendChild(b);
    });

    tabsEl.addEventListener("keydown", function (e) {
      var tabs = Array.prototype.slice.call(tabsEl.querySelectorAll("[role=tab]"));
      var idx = tabs.indexOf(document.activeElement);
      if (idx < 0) return;
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % tabs.length;
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); select(tabs[next].dataset.cat, true, true); }
    });

    function select(catId, focus, updateHash) {
      var cat = findCat(catId) || categories[0];
      tabsEl.querySelectorAll("[role=tab]").forEach(function (t) {
        var on = t.dataset.cat === cat.id;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        if (on) {
          if (focus) t.focus();
          if (t.scrollIntoView && tabsEl.scrollWidth > tabsEl.clientWidth) {
            tabsEl.scrollLeft = t.offsetLeft - (tabsEl.clientWidth - t.offsetWidth) / 2;
          }
        }
      });
      panelEl.setAttribute("aria-labelledby", "tab-" + cat.id);
      if (updateHash && history.replaceState) history.replaceState(null, "", "#" + cat.id);

      infoEl.innerHTML = "";
      infoEl.appendChild(el("h2", "category-title", cat.name));
      infoEl.appendChild(el("p", "category-blurb", cat.blurb));
      var badge = el("p", "fulfillment " + (cat.fulfillment === "local" ? "is-local" : "is-ship"));
      badge.appendChild(el("span", "", cat.fulfillment === "local" ? "📍 " : "📦 ")).setAttribute("aria-hidden", "true");
      badge.appendChild(document.createTextNode(cat.fulfillmentNote));
      infoEl.appendChild(badge);
      if (cat.cottageFood) {
        var d = el("p", "disclosure");
        d.appendChild(el("strong", "", "Cottage food notice: "));
        d.appendChild(document.createTextNode(disclosure));
        infoEl.appendChild(d);
      }

      gridEl.innerHTML = "";
      products.filter(function (p) { return p.category === cat.id; }).forEach(function (p) {
        var card = el("article", "product-card" + (p.placeholder ? " is-placeholder" : ""));
        var media = el("div", "product-media");
        if (p.image) {
          var img = el("img");
          img.src = p.image; img.alt = p.imageAlt || p.name; img.loading = "lazy";
          media.appendChild(img);
        } else {
          media.innerHTML = '<svg aria-hidden="true" class="ph-berry"><use href="#berry"/></svg>';
          media.appendChild(el("span", "ph-text", "Photo coming soon"));
        }
        if (p.placeholder) media.appendChild(el("span", "ribbon", "Placeholder"));
        card.appendChild(media);

        var body = el("div", "product-body");
        var heading = el("div", "product-heading");
        heading.appendChild(el("h3", "product-name", p.name));
        body.appendChild(heading);
        var priceRow = el("div", "product-price-row");
        priceRow.appendChild(el("p", "product-price", p.priceLabel || price(p.price)));
        if (p.stockNotice) priceRow.appendChild(el("span", "stock-notice", p.stockNotice));
        body.appendChild(priceRow);
        if (p.description) body.appendChild(el("p", "product-desc", p.description));
        if (cat.cottageFood) {
          var lab = el("dl", "food-label");
          lab.appendChild(el("dt", "", "Ingredients"));
          lab.appendChild(el("dd", "", p.ingredients || "To be added"));
          lab.appendChild(el("dt", "", "Allergens"));
          lab.appendChild(el("dd", "", p.allergens || "To be added"));
          body.appendChild(lab);
        }
        if (p.badge) {
          var seal = el("div", "favorite-seal");
          seal.appendChild(el("span", "favorite-seal-heart", "♥")).setAttribute("aria-hidden", "true");
          seal.appendChild(el("span", "favorite-seal-text", p.badge));
          heading.appendChild(seal);
        }
        if (p.callToOrder) {
          var call = el("a", "btn btn-primary btn-small custom-order-call", "Call to Order");
          call.href = "tel:+19459850757";
          body.appendChild(call);
        } else {
          var add = el("button", "btn btn-primary btn-small custom-order-call", "Add to Basket");
          add.type = "button";
          add.addEventListener("click", function () { chooseQuantity(p, add); });
          body.appendChild(add);
        }
        card.appendChild(body);
        gridEl.appendChild(card);
      });
    }

    var fromHash = location.hash.replace("#", "");
    select(findCat(fromHash) ? fromHash : categories[0].id, false, false);
    window.addEventListener("hashchange", function () {
      var h = location.hash.replace("#", "");
      if (findCat(h)) select(h, false, false);
    });
  }

  /* ---------- Cart page ---------- */
  var orderCustomerName = '', orderPickup = '';
  function renderCartPage() {
    var root = $("[data-cart-page]");
    if (!root) return;
    root.innerHTML = "";
    var lines = cart.map(function (l) { return { line: l, p: findProduct(l.id) }; })
                    .filter(function (x) { return x.p; });

    if (!lines.length) {
      var empty = el("div", "cart-empty");
      empty.innerHTML = '<svg aria-hidden="true" class="ph-berry"><use href="#berry"/></svg>';
      empty.appendChild(el("p", "", "Your basket is empty."));
      var a = el("a", "btn btn-primary", "Visit the shop"); a.href = "shop.html";
      empty.appendChild(a);
      root.appendChild(empty);
      return;
    }

    var list = el("ul", "cart-list");
    var hasLocal = false, allPriced = true, total = 0;
    lines.forEach(function (x) {
      var p = x.p, cat = findCat(p.category) || {};
      if (cat.fulfillment === "local") hasLocal = true;
      if (typeof p.price === "number") total += p.price * x.line.qty; else allPriced = false;

      var li = el("li", "cart-line");
      var thumb = el("div", "cart-thumb");
      if (p.image) { var im = el("img"); im.src = p.image; im.alt = ""; thumb.appendChild(im); }
      else thumb.innerHTML = '<svg aria-hidden="true" class="ph-berry"><use href="#berry"/></svg>';
      li.appendChild(thumb);

      var info = el("div", "cart-info");
      var name = el("p", "cart-name", p.name);
      if (p.placeholder) name.appendChild(el("span", "ribbon ribbon-inline", "Placeholder"));
      info.appendChild(name);
      info.appendChild(el("p", "cart-meta", (cat.name || "") + " · " + (cat.fulfillmentNote || "")));
      info.appendChild(el("p", "cart-price", price(p.price)));
      li.appendChild(info);

      var qty = el("div", "qty");
      var minus = el("button", "qty-btn", "−"); minus.type = "button";
      minus.setAttribute("aria-label", "Decrease quantity of " + p.name);
      minus.addEventListener("click", function () { setQty(p.id, x.line.qty - 1); });
      var val = el("span", "qty-val", String(x.line.qty)); val.setAttribute("aria-label", "Quantity " + x.line.qty);
      var plus = el("button", "qty-btn", "+"); plus.type = "button";
      plus.setAttribute("aria-label", "Increase quantity of " + p.name);
      plus.addEventListener("click", function () { setQty(p.id, x.line.qty + 1); });
      qty.appendChild(minus); qty.appendChild(val); qty.appendChild(plus);
      li.appendChild(qty);

      var rm = el("button", "cart-remove", "Remove"); rm.type = "button";
      rm.setAttribute("aria-label", "Remove " + p.name + " from cart");
      rm.addEventListener("click", function () { setQty(p.id, 0); });
      li.appendChild(rm);
      list.appendChild(li);
    });
    root.appendChild(list);

    var summary = el("div", "cart-summary");
    var row = el("p", "cart-total");
    row.appendChild(el("span", "", "Subtotal (" + cartCount() + (cartCount() === 1 ? " item)" : " items)")));
    row.appendChild(el("strong", "", allPriced ? price(total) : "$—"));
    summary.appendChild(row);
    if (hasLocal) summary.appendChild(el("p", "cart-note", "📍 Jams, jellies, and baked goods are local pickup or hand delivery in Texas only."));
    var order = ["Hi Strawberry Faerie! I'd like to place an order:", ""];
    lines.forEach(function (x) {
      var p = x.p, q = x.line.qty;
      var unit = /sold by the dozen/i.test(p.description || "") ? " dozen" : p.id === "christmas-scrunchies" ? " pack(s) of 5" : " x";
      order.push(q + unit + " " + p.name + " — " + (typeof p.price === "number" ? price(p.price * q) : "Price to be confirmed"));
    });
    order.push("", "Subtotal: " + (allPriced ? price(total) : price(total) + " + unpriced items (please confirm)"));
    var details = el("div", "order-details");
    details.style.cssText = "display:grid;gap:.65rem;margin:1rem 0;text-align:left";
    details.appendChild(el("h3", "", "Order Details"));
    function requiredStar(label) {
      var star = el("span", "", " *");
      star.style.cssText = "color:#a8505d;font-weight:800;font-size:1.3em";
      star.setAttribute("aria-hidden", "true");
      label.appendChild(star);
    }
    var nameLabel = el("label", "", "Full Name");
    nameLabel.htmlFor = "order-full-name"; requiredStar(nameLabel);
    details.appendChild(nameLabel);
    var customer = el("input"); customer.id = "order-full-name"; customer.type = "text";
    customer.required = true; customer.autocomplete = "name"; customer.placeholder = "Enter your full name";
    customer.value = orderCustomerName;
    customer.style.cssText = "width:100%;box-sizing:border-box;padding:.7rem;border:1px solid #d7b9bd;border-radius:8px;font:inherit";
    details.appendChild(customer);
    var field = el("fieldset"); field.style.cssText = "border:0;padding:0;margin:0;min-width:0";
    var legend = el("legend", "", "Preferred Pickup Method"); requiredStar(legend); field.appendChild(legend);
    ["Pick up from Next Market", "Pick up from Port Neches", "Pick up from Cedar Hill"].forEach(function (option) {
      var label = el("label"); label.style.cssText = "display:flex;align-items:center;gap:.5rem;margin:.5rem 0";
      var radio = el("input"); radio.type = "radio"; radio.name = "order-pickup"; radio.value = option;
      radio.required = true; radio.checked = orderPickup === option; radio.style.accentColor = "#a8505d";
      radio.addEventListener("change", function () { orderPickup = option; updateOrderButtons(); });
      label.appendChild(radio); label.appendChild(document.createTextNode(option)); field.appendChild(label);
    });
    details.appendChild(field);
    var requiredNote = el("p", "", "* Required fields"); requiredNote.style.cssText = "color:#a8505d;font-size:.85rem;margin:0";
    details.appendChild(requiredNote); summary.appendChild(details);
    var co = el("button", "btn btn-primary btn-block", "Text Your Order"); co.type = "button";
    var email = el("button", "btn btn-ghost btn-block", "Email Your Order"); email.type = "button";
    function updateOrderButtons() {
      orderCustomerName = customer.value;
      var valid = !!orderCustomerName.trim() && !!orderPickup;
      [co,email].forEach(function (b) { b.disabled = !valid; b.style.opacity = valid ? "" : ".5"; b.style.cursor = valid ? "" : "not-allowed"; });
    }
    function orderMessage() {
      return order.concat(["", "Name: " + customer.value.trim(), "Pickup Method: " + orderPickup]).join("\n");
    }
    customer.addEventListener("input", updateOrderButtons);
    co.addEventListener("click", function () {
      if (!customer.value.trim() || !orderPickup) return;
      var ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      window.location.href = "sms:+19459850757" + (ios ? "&" : "?") + "body=" + encodeURIComponent(orderMessage());
    });
    email.addEventListener("click", function () {
      if (!customer.value.trim() || !orderPickup) return;
      window.location.href = "mailto:strawberryfaerieco@gmail.com?subject=" + encodeURIComponent("Strawberry Faerie Order") + "&body=" + encodeURIComponent(orderMessage());
    });
    summary.appendChild(co); summary.appendChild(email); updateOrderButtons();
    var hint = el("p", "cart-note", "Your messaging or email app will open with your order filled in. Please send it to request your order. Availability, fulfillment and final pricing will be confirmed before payment.");
    summary.appendChild(hint);
    var clear = el("button", "cart-remove", "Empty basket"); clear.type = "button";
    clear.addEventListener("click", function () { window.SFCart.clear(); });
    summary.appendChild(clear);
    root.appendChild(summary);
  }

  renderCount();
  renderCartPage();
})();
