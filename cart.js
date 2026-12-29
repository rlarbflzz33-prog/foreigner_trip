// Shopping cart. Loaded after common.js on every page except For Business.
Object.assign(UI.en, {
  cart:"Cart", cartTitle:"Your cart", cartEmpty:"Your cart is empty", cartAdded:"Added to cart",
  cartDate:"Date", cartPeople:"Number of people", cartPut:"Add", cartCancel:"Cancel", cartClose:"Close",
  cartRemove:"Remove", cartTotal:"Total", checkout:"Checkout", checkoutSoon:"Checkout is coming soon.",
  cartNeedDate:"Please select a date.", person:"person", people:"people"
});
Object.assign(UI.ko, {
  cart:"장바구니", cartTitle:"장바구니", cartEmpty:"장바구니가 비어 있습니다", cartAdded:"장바구니에 담았습니다",
  cartDate:"날짜", cartPeople:"인원", cartPut:"담기", cartCancel:"취소", cartClose:"닫기",
  cartRemove:"삭제", cartTotal:"총 금액", checkout:"결제하기", checkoutSoon:"결제 기능은 준비 중입니다",
  cartNeedDate:"날짜를 선택해 주세요.", person:"명", people:"명"
});

(() => {
  const PRODUCTS = new Map([...TOURS, ...KCULTURE, ...EXPERIENCES].map(t => [t.en[0], t]));
  const won = n => "₩" + n.toLocaleString("en-US");

  // ---------- saved cart ----------
  let memory = []; // used only when the browser blocks storage
  function load() {
    let items;
    try { items = JSON.parse(localStorage.getItem("cart") || "[]"); } catch { items = memory; }
    return (Array.isArray(items) ? items : []).filter(i =>
      i && PRODUCTS.has(i.id) && /^\d{4}-\d{2}-\d{2}$/.test(i.date) && Number.isInteger(i.people) && i.people >= 1 && i.people <= 10);
  }
  function save(items) {
    memory = items;
    try { localStorage.setItem("cart", JSON.stringify(items)); } catch { /* keep in memory */ }
    draw();
  }

  // ---------- markup ----------
  document.querySelector(".lang").insertAdjacentHTML("afterend", `<button type="button" class="cart-button" aria-haspopup="dialog">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2l2.2-8H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>
    <span class="cart-count" hidden></span>
  </button>`);

  document.body.insertAdjacentHTML("beforeend", `
  <dialog class="add-dialog" aria-labelledby="add-name">
    <form novalidate>
      <h3 id="add-name"></h3>
      <div class="date">
        <span data-i18n="cartDate"></span>
        <input name="date" type="hidden">
        <button type="button" class="date-toggle" aria-expanded="false"></button>
        <div class="calendar" hidden></div>
        <small class="cart-error" data-i18n="cartNeedDate" role="alert" hidden></small>
      </div>
      <label><span data-i18n="cartPeople"></span>
        <select name="people">${Array.from({ length:10 }, (_, i) => `<option>${i + 1}</option>`).join("")}</select>
      </label>
      <div class="add-actions">
        <button type="button" class="btn-cart" data-close data-i18n="cartCancel"></button>
        <button class="btn-navy" data-i18n="cartPut"></button>
      </div>
    </form>
  </dialog>
  <dialog class="drawer" aria-labelledby="drawer-title">
    <div class="drawer-head">
      <h3 id="drawer-title" data-i18n="cartTitle"></h3>
      <button type="button" class="text-button" data-close data-i18n="cartClose"></button>
    </div>
    <div class="drawer-body"></div>
    <div class="drawer-foot">
      <p><span data-i18n="cartTotal"></span><strong class="cart-total"></strong></p>
      <button type="button" class="btn checkout" data-i18n="checkout"></button>
    </div>
  </dialog>
  <div class="toast" role="status" aria-live="polite"></div>`);

  const addDialog = document.querySelector(".add-dialog"), form = addDialog.querySelector("form");
  const drawer = document.querySelector(".drawer"), toast = document.querySelector(".toast");
  const cartButton = document.querySelector(".cart-button");
  const picker = createPicker(addDialog.querySelector(".date"));
  const dateError = addDialog.querySelector(".cart-error");
  let adding = null, toastTimer;

  // ---------- drawing ----------
  function draw() {
    const ui = UI[lang], items = load();
    const count = cartButton.querySelector(".cart-count");
    count.textContent = items.length;
    count.hidden = !items.length;
    cartButton.setAttribute("aria-label", `${ui.cart} (${items.length})`);

    const format = new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", { dateStyle:"medium" });
    drawer.querySelector(".drawer-body").innerHTML = items.length ? `<ul>${items.map((item, index) => {
      const t = PRODUCTS.get(item.id);
      return `<li>
        <strong>${t[lang][0]}</strong>
        <span>${format.format(new Date(item.date + "T00:00"))} · ${item.people}${lang === "ko" ? "" : " "}${item.people === 1 ? ui.person : ui.people}</span>
        <span class="line-price">${won(t.price * item.people)}</span>
        <button type="button" class="text-button" data-remove="${index}" aria-label="${ui.cartRemove}: ${t[lang][0]}">${ui.cartRemove}</button>
      </li>`;
    }).join("")}</ul>` : `<p class="cart-empty">${ui.cartEmpty}</p>`;
    drawer.querySelector(".cart-total").textContent = won(items.reduce((sum, i) => sum + PRODUCTS.get(i.id).price * i.people, 0));
    drawer.querySelector(".checkout").disabled = !items.length;
  }

  // Fill in the fixed labels of the cart's own dialogs, then the list
  function translate() {
    document.querySelectorAll(".add-dialog [data-i18n], .drawer [data-i18n]").forEach(el => el.textContent = UI[lang][el.dataset.i18n]);
    if (adding) document.getElementById("add-name").textContent = adding[lang][0];
    picker.draw();
    draw();
  }

  // ---------- behaviour ----------
  document.addEventListener("click", e => {
    const add = e.target.closest(".add-cart");
    if (!add) return;
    adding = PRODUCTS.get(add.dataset.id);
    form.reset();
    form.elements.date.value = "";
    dateError.hidden = true;
    addDialog.querySelector(".calendar").hidden = true;
    translate();
    addDialog.showModal();
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const date = form.elements.date.value;
    if (!date) {
      dateError.hidden = false;
      addDialog.querySelector(".date-toggle").focus();
      return;
    }
    save([...load(), { id:adding.en[0], date, people:Number(form.elements.people.value) }]);
    addDialog.close();
    toast.textContent = UI[lang].cartAdded;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
  });
  // choosing a day clears the "select a date" message
  addDialog.addEventListener("click", () => { if (form.elements.date.value) dateError.hidden = true; });

  cartButton.addEventListener("click", () => { translate(); drawer.showModal(); });
  drawer.addEventListener("click", e => {
    const remove = e.target.closest("[data-remove]");
    if (remove) {
      const items = load();
      items.splice(Number(remove.dataset.remove), 1);
      save(items);
      drawer.querySelector("[data-close]").focus();
    } else if (e.target.closest(".checkout")) {
      openModal("checkoutSoon");
    } else if (e.target === drawer) {
      drawer.close(); // click on the dimmed area
    }
  });
  document.querySelectorAll(".add-dialog [data-close], .drawer [data-close]").forEach(b =>
    b.addEventListener("click", () => b.closest("dialog").close()));

  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", translate));
  window.addEventListener("storage", draw);                                 // changed in another tab
  window.addEventListener("pageshow", e => { if (e.persisted) translate(); }); // came back with the Back button
  translate();
})();
