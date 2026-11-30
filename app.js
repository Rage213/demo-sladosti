"use strict";
/* Названия и цены из открытых карточек мастерской (2ГИС, Яндекс Карты), остатки для примера. */
const PLUS = (a, b, c) => [["Плитка", a], ["Плитка и 4 конфеты", b], ["Плитка и 8 конфет", c]];
const MENU = [
  { id: "nyberry", g: "ny", name: "Новогодний набор клубники", note: "Снежинки, пряничные человечки, белый и молочный шоколад.", v: [["Набор", 2000]], from: true, ph: ["nyberry2", "nyberry"] },
  { id: "fir", g: "ny", name: "Клубничный букет с елью", note: "Собираем по весу ягод, сумму подтвердим до оплаты остатка.", v: [["Букет", 3000]], from: true, ph: ["fir2", "fir", "fir3"] },
  { id: "mechty", g: "ny", name: "Набор «Мечты сбываются»", note: "Внутри конфет орехи, ягоды или воздушный рис.", v: [["Набор", 1390]], choc: ["Молочный", "Белый"], ph: ["mechty", "mechty2"], td: "mechty2", stock: 1 },
  { id: "ded", g: "ny", name: "Набор «Дед Мороз»", note: "Плитка с Дедом Морозом, можно добавить конфеты.", v: PLUS(850, 1200, 1550), ph: ["ded", "ded2"] },
  { id: "car", g: "ny", name: "Набор «Машинка с ёлкой»", note: "Плитка с красной машинкой, можно добавить конфеты.", v: PLUS(900, 1250, 1600), ph: ["car", "car2"] },
  { id: "toys", g: "ny", name: "12 ёлочных игрушек", note: "Шоколадные шары с начинкой и надпись «Мечты сбываются».", v: [["Набор", 1000]], ph: ["toys"] },
  { id: "box", g: "berry", name: "Набор клубники в шоколаде", note: "12 или 15 ягод, зависит от размера. Посыпки соберём разные.", v: [["Набор", 2000]], choc: ["Молочный", "Белый", "Белый и молочный"], text: true, ph: ["box", "box2", "box3"], wide: "box-wide", stock: 2 },
  { id: "bouquet", g: "berry", name: "Клубничный букет", note: "Собираем по весу ягод, сумму подтвердим до оплаты остатка.", v: [["Букет", 3000]], from: true, text: true, ph: ["bouquet", "bouquet2", "bouquet3"] },
  { id: "flowers", g: "berry", name: "Букет из шоколадных цветов", note: "Чистый шоколад, хранится три месяца без холодильника.", v: [["Букет", 3000]], from: true, ph: ["flowers", "flowers2"] },
  { id: "bar", g: "choc", name: "Плитка с надписью", note: "Молочный, белый или тёмный шоколад, любая надпись.", v: PLUS(800, 1150, 1500), choc: ["Молочный", "Белый", "Тёмный"], text: true, ph: ["bar", "bar2"] },
  { id: "dubai", g: "choc", name: "Дубайский шоколад", note: "Классический с фисташкой.", v: [["100 г", 890], ["200 г", 1690], ["270 г", 2100]], ph: ["dubai", "dubai2"], td: "dubai2", stock: 3 },
  { id: "angel", g: "choc", name: "Шоколад «Волосы ангела»", note: "Белый шоколад, фисташковая паста, малина, пишмание.", v: [["Сердечко", 400], ["Плитка", 1200]], ph: ["angel"] },
  { id: "med", g: "choc", name: "Медианты, 15 штук", note: "Семь вкусов бельгийского шоколада, орехи, ягоды, фрукты.", v: [["Коробка", 1350]], ph: ["med"] },
  { id: "medw", g: "choc", name: "Медианты с надписью", note: "Надпись любая.", v: [["Коробка", 1400]], text: true, ph: ["med2"] },
  { id: "bomb", g: "choc", name: "Бомбочка с какао и маршмеллоу", note: "Залейте горячим молоком.", v: [["1 штука", 390]], ph: ["bomb", "bomb2"], stock: 6 },
];
/* Без цены в открытых карточках: покупатель откладывает, цену называет мастерская. */
const CAKES = { name: "Корпусные пирожные", ph: ["cakes", "cakes2"], fl: [["Клубника", 1], ["Малина", 2], ["Арахис", 1]] };
const WALL = [
  ["g-heart", "Сердце с клубникой", 720, 960], ["g-cup", "Тортик в кружке", 720, 720], ["g-tree", "Шоколадная ёлка", 720, 960], ["g-round", "Круглая коробка с надписью", 720, 900],
  ["g-roll", "Меренговый рулет", 720, 900], ["g-auto", "Шоколадная машинка", 720, 960], ["g-flowerbox", "Коробки с шоколадными цветами", 720, 900], ["g-bento", "Бенто-торт с котами", 720, 720],
  ["g-card", "Плитка в открытке", 720, 900], ["g-hearts", "Плитка с сердцами и конфетами", 720, 900], ["g-tea", "Шоколадный сервиз", 720, 900], ["g-big", "Большой набор клубники", 720, 900],
];
const STEPS = ["Заказ принят", "Готовим", "Готов", "Вручён"], NEXT = ["Начать готовить", "Заказ готов", "Заказ вручён"];
MENU.forEach((m) => { m.stock = m.stock || 0; m.name = m.name.replace(/ (\S{1,2}) /g, " $1\u00a0"); });

const S = { cart: [], orders: [], n: 41, f: null, w: null, say: "" };
const $ = (id) => document.getElementById(id);
const by = (id) => MENU.find((m) => m.id === id);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const rub = (n) => n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₽";
const img = (name, alt) => `<img src="img/${name}.webp" alt="${esc(alt)}">`;
const set = (n) => `src="img/${n}-s.webp" srcset="img/${n}-s.webp 480w, img/${n}.webp 800w" sizes="(min-width:700px) 33vw, 34vw"`;
const pic = (n, alt) => `<img ${set(n)} alt="${esc(alt)}" loading="lazy">`;
const thumb = (n) => `<img src="img/${n}-s.webp" alt="" loading="lazy">`;
const price = (m) => (m.v.length > 1 || m.from ? "от " : "") + rub(m.v[0][1]);
const total = () => S.cart.reduce((s, l) => s + l.price, 0);

/* ---------- даты ---------- */
const DAY = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"], MON = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const dayName = (i) => { const d = new Date(); d.setDate(d.getDate() + i); return (i === 0 ? "Сегодня" : i === 1 ? "Завтра" : DAY[d.getDay()]) + ", " + d.getDate() + " " + MON[d.getMonth()]; };
const SLOTS = [["10:00⁠–⁠12:00", 12], ["12:00⁠–⁠15:00", 15], ["15:00⁠–⁠18:00", 18]];
const slots = (d) => SLOTS.filter(([, end]) => d > 0 || new Date().getHours() < end).map(([t]) => t);
const canToday = () => {
  if (!slots(0).length) return false;
  const need = {};
  S.cart.forEach((l) => { need[l.id] = (need[l.id] || 0) + 1; });
  return Object.keys(need).every((id) => by(id).stock >= need[id]);
};

/* ---------- витрина ---------- */
const card = (m, today) => `<button class="card${!today && m.wide ? " wide" : ""}" type="button" data-open="${m.id}"><span class="ph">${pic((today ? m.td : m.wide) || m.ph[0], m.name)}</span><b>${m.name}</b><span class="p">${price(m)}</span><span class="s${m.stock ? " yes" : ""}">${m.stock ? "В наличии: " + m.stock : "Под заказ"}</span></button>`;
function shop() {
  const list = (g) => MENU.filter((m) => m.g === g).map((m) => card(m)).join("");
  const left = CAKES.fl.reduce((s, f) => s + f[1], 0);
  const cakes = left ? `<button class="card" type="button" data-cakes><span class="ph">${pic("cakes", CAKES.name)}</span><b>${CAKES.name}</b><span class="p">${CAKES.fl.filter((f) => f[1]).map((f) => f[0].toLowerCase()).join(", ")}</span><span class="s yes">В наличии: ${left}</span></button>` : "";
  $("todayList").innerHTML = cakes + MENU.filter((m) => m.stock).map((m) => card(m, true)).join("") || "<p>На сегодня всё разобрали. Примем заказ на завтра.</p>";
  $("nyList").innerHTML = list("ny");
  $("berryList").innerHTML = list("berry");
  $("chocList").innerHTML = list("choc");
}
$("wall").innerHTML = WALL.map(([f, t, w, h]) => `<button type="button" data-wish="${f}" aria-label="Хочу такой же: ${t}"><img ${set(f)} alt="${t}" width="${w}" height="${h}" loading="lazy"></button>`).join("");
function bag() {
  const n = S.cart.length, own = !$("owner").hidden;
  $("bag").textContent = n ? "Корзина, " + n : "Корзина";
  $("bagbar").hidden = !n || own;
  $("bagbar").innerHTML = `<span>Корзина, ${n}</span><span>${rub(total())}</span>`;
}

let hush = 0;
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("on");
  clearTimeout(hush);
  hush = setTimeout(() => $("toast").classList.remove("on"), 2600);
}

/* ---------- окно ---------- */
const dlg = $("dlg");
function show(html) {
  $("sheet").innerHTML = `<button class="x" type="button" data-close aria-label="Закрыть">×</button>` + html;
  if (!dlg.open) dlg.showModal();
}
const shots = (list, alt) => `<div class="shots${list.length > 1 ? " many" : ""}">${list.map((p) => img(p, alt)).join("")}</div>`;
const opt = (attr, on, label) => `<button class="opt" type="button" ${attr} aria-pressed="${on}">${label}</button>`;
const inp = (k, label, val, type = "text", ph = "") => `<label class="lab" for="f_${k}">${label}</label><input class="field" id="f_${k}" data-in="${k}" type="${type}" value="${esc(val)}" placeholder="${esc(ph)}">`;

let pick = null;
function openItem(id) {
  const m = by(id);
  pick = { id, v: 0, choc: (m.choc || [])[0], text: m.text ? S.say : "" };
  drawItem();
  dlg.scrollTop = 0;
}
function drawItem() {
  const m = by(pick.id), keep = $("sheet").querySelector(".shots"), x = keep ? keep.scrollLeft : 0;
  show(`<div class="two">${shots(m.ph, m.name)}<div class="body"><h2 id="dlgTitle">${m.name}</h2><p>${m.note}</p>
  ${m.v.length > 1 ? `<h3>Вариант</h3><div class="opts">${m.v.map(([t, p], i) => opt(`data-v="${i}"`, pick.v === i, t + ", " + rub(p))).join("")}</div>` : ""}
  ${m.choc ? `<h3>Шоколад</h3><div class="opts">${m.choc.map((c) => opt(`data-c="${c}"`, pick.choc === c, c)).join("")}</div>` : ""}
  ${m.text ? `<label class="lab" for="itemText" style="margin-top:20px">Надпись, если нужна</label><input class="field" id="itemText" maxlength="30" placeholder="Любимой маме" value="${esc(pick.text)}">` : ""}
  <p class="hint">${m.stock ? "В наличии: " + m.stock + ". Можно забрать в день заказа." : "Под заказ, самое раннее завтра."}</p>
  <div class="buy"><b>${m.from ? "от " : ""}${rub(m.v[pick.v][1])}</b><button class="btn" type="button" data-add>В корзину</button></div></div></div>`);
  const now = $("sheet").querySelector(".shots");
  if (now) now.scrollLeft = x;
}
function add() {
  const m = by(pick.id), t = pick.text.trim();
  const bits = [m.v.length > 1 ? m.v[pick.v][0] : "", m.choc ? pick.choc.toLowerCase() + " шоколад" : "", t ? "надпись «" + t + "»" : ""].filter(Boolean).join(", ");
  S.cart.push({ id: m.id, name: m.name, ph: m.ph[0], bits, price: m.v[pick.v][1], from: !!m.from });
  dlg.close();
  bag();
  toast("Добавили: " + m.name);
}

/* ---------- заказ ---------- */
function openCart() {
  if (!S.cart.length) return show(`<div class="body narrow"><h2 id="dlgTitle">Корзина пуста</h2><p>Выберите что-нибудь на витрине.</p></div>`);
  S.f = S.f || { day: null, time: SLOTS[1][0], way: "pick", addr: "", gift: false, to: "", toPhone: "", cardText: "", name: "", phone: "", pay: "half" };
  if (!canToday() && S.f.day === 0) S.f.day = null;
  if (S.f.day === null) S.f.day = canToday() ? 0 : 1;
  drawCart();
}
function drawCart(err) {
  const f = S.f, first = canToday() ? 0 : 1, any = S.cart.some((l) => l.from);
  if (any) f.pay = "half";
  const part = f.pay === "half" ? Math.round(total() / 2) : total();
  if (!slots(f.day).includes(f.time)) f.time = slots(f.day)[0];
  const o = (k, val, label) => opt(`data-f="${k}" data-val="${val}"`, String(f[k]) === String(val), label);
  show(`<div class="body narrow"><h2 id="dlgTitle">Ваш заказ</h2>
  <ul class="lines">${S.cart.map((l, i) => `<li>${thumb(l.ph)}<span>${l.name}<small>${esc(l.bits)}</small><button class="del" type="button" data-del="${i}" aria-label="Убрать: ${l.name}">Убрать</button></span><span>${l.from ? "от " : ""}${rub(l.price)}</span></li>`).join("")}</ul>
  <div class="sum"><span>Итого</span><span>${any ? "от " : ""}${rub(total())}</span></div>
  <h3>Когда</h3><div class="opts">${[0, 1, 2, 3, 4, 5, 6].filter((i) => i >= first).slice(0, 5).map((i) => o("day", i, dayName(i))).join("")}</div>
  <div class="opts" style="margin-top:8px">${slots(f.day).map((t) => o("time", t, t)).join("")}</div>
  ${first ? `<p class="hint">${slots(0).length ? "Этого нет в наличии, сделаем к завтрашнему дню." : "На сегодня приём заказов закончен."}</p>` : ""}
  <h3>Как получить</h3><div class="opts">${o("way", "pick", "Заберу сам")}${o("way", "del", "Доставка по городу")}</div>
  ${f.way === "del" ? inp("addr", "Адрес", f.addr) + `<p class="hint">Стоимость доставки подтвердит Елена.</p>` : `<p class="hint">Комсомольская, 45, напротив школы № 1</p>`}
  <label class="check"><input type="checkbox" data-gift ${f.gift ? "checked" : ""}>Это подарок, вручите другому человеку</label>
  ${f.gift ? inp("to", "Кому вручить", f.to) + inp("toPhone", "Телефон получателя", f.toPhone, "tel") + `<label class="lab" for="f_cardText">Текст открытки</label><textarea class="field" id="f_cardText" data-in="cardText">${esc(f.cardText)}</textarea>` : ""}
  <h3>Ваши контакты</h3>${inp("name", "Имя", f.name)}${inp("phone", "Телефон", f.phone, "tel")}
  <h3>Оплата</h3><div class="opts">${o("pay", "half", "Предоплата 50 %")}${any ? "" : o("pay", "full", "Сразу всё")}</div>
  ${any ? `<p class="hint">Точную сумму подтвердим до оплаты остатка.</p>` : f.pay === "half" ? `<p class="hint">Остаток ${rub(total() - part)} при получении.</p>` : ""}
  ${err ? `<p class="err" role="alert">${err}</p>` : ""}
  <button class="btn wide" type="button" data-pay style="margin-top:22px">Оплатить ${rub(part)}</button>
  <p class="hint">Оплата в примере понарошку, карта не нужна.</p></div>`);
}
function pay() {
  const f = S.f;
  if (!f.name.trim() || !f.phone.trim()) return drawCart("Напишите имя и телефон. В примере подойдут любые.");
  if (f.way === "del" && !f.addr.trim()) return drawCart("Напишите адрес доставки.");
  if (f.gift && !f.to.trim()) return drawCart("Напишите, кому вручить подарок.");
  const o = { n: (S.n += 1), lines: S.cart, sum: total(), from: S.cart.some((l) => l.from), paid: f.pay === "half" ? Math.round(total() / 2) : total(), f: { ...f }, st: 0, fresh: true };
  if (f.day === 0) S.cart.forEach((l) => { by(l.id).stock -= 1; });
  S.orders.unshift(o);
  S.cart = [];
  S.f = null;
  shop(); owner(); bag();
  show(`<div class="body narrow"><h2 id="dlgTitle">Заказ № ${o.n} оплачен</h2>
  <p>${dayName(o.f.day)}, ${o.f.time}. ${o.f.way === "del" ? "Привезём: " + esc(o.f.addr) : "Ждём на Комсомольской, 45"}.</p>
  <ul class="track">${STEPS.map((s, i) => `<li class="${i ? "" : "on"}">${s}</li>`).join("")}</ul>
  <button class="btn wide" type="button" data-see>Что пришло Елене</button></div>`);
  dlg.scrollTop = 0;
}

/* ---------- «хочу такой же» и «отложить» ---------- */
function openWish(photo, title, cakes) {
  S.w = { ph: photo, title, cakes, fl: cakes ? (CAKES.fl.find((f) => f[1]) || [""])[0] : "", day: 1, note: "", name: "", phone: "" };
  drawWish();
  dlg.scrollTop = 0;
}
function drawWish(err) {
  const w = S.w;
  show(`<div class="two">${shots(w.cakes ? CAKES.ph : [w.ph], w.title)}<div class="body"><h2 id="dlgTitle">${w.cakes ? w.title : "Хочу такой же"}</h2>
  <p>${w.cakes ? "Отложим до конца дня. Цену подтвердит мастерская." : w.title + ". Елена увидит это фото и ответит с ценой."}</p>
  ${w.cakes ? `<h3>Вкус</h3><div class="opts">${CAKES.fl.filter((f) => f[1]).map((f) => opt(`data-fl="${f[0]}"`, w.fl === f[0], f[0] + ", осталось " + f[1])).join("")}</div>`
    : `<h3>К какому дню</h3><div class="opts">${[1, 2, 3, 4].map((i) => opt(`data-wday="${i}"`, w.day === i, dayName(i))).join("")}</div>
  <label class="lab" for="w_note" style="margin-top:18px">Пожелания</label><textarea class="field" id="w_note" data-w="note" placeholder="Размер, цвет, надпись">${esc(w.note)}</textarea>`}
  <label class="lab" for="w_name">Имя</label><input class="field" id="w_name" data-w="name" value="${esc(w.name)}">
  <label class="lab" for="w_phone">Телефон</label><input class="field" id="w_phone" data-w="phone" type="tel" value="${esc(w.phone)}">
  ${err ? `<p class="err" role="alert">${err}</p>` : ""}
  <button class="btn wide" type="button" data-send style="margin-top:20px">${w.cakes ? "Отложить" : "Узнать цену"}</button></div></div>`);
}
function send() {
  const w = S.w;
  if (!w.name.trim() || !w.phone.trim()) return drawWish("Напишите имя и телефон. В примере подойдут любые.");
  if (w.cakes) CAKES.fl.find((f) => f[0] === w.fl)[1] -= 1;
  S.orders.unshift({ n: (S.n += 1), wish: { ...w }, cost: 0, fresh: true });
  shop(); owner();
  show(`<div class="body narrow"><h2 id="dlgTitle">${w.cakes ? "Отложили для вас" : "Отправили Елене"}</h2><p>${w.cakes ? w.title + ", " + w.fl.toLowerCase() + ". Ждём до конца дня на Комсомольской, 45." : "Она ответит с ценой и подтвердит дату."}</p><button class="btn wide" type="button" data-see style="margin-top:24px">Что пришло Елене</button></div>`);
  dlg.scrollTop = 0;
}

/* ---------- вид Елены ---------- */
function message(o) {
  if (o.wish) {
    const w = o.wish;
    return `<article class="msg">${thumb(w.ph)}<b>${w.cakes ? "Просят отложить" : "Хочет такой же"}, № ${o.n}</b><div><p>${esc(w.title)}${w.fl ? ", " + w.fl.toLowerCase() : ""}${w.cakes ? "" : "<br>" + dayName(w.day)}${w.note.trim() ? "<br>«" + esc(w.note.trim()) + "»" : ""}<br>${esc(w.name)}, ${esc(w.phone)}</p><p class="now">${w.cakes ? "Отложено, остаток уменьшился" : o.cost ? "Цена отправлена: " + rub(o.cost) : "Ждёт цену"}</p></div>
    ${w.cakes || o.cost ? "" : `<div class="do ask"><input class="field" id="cost${o.n}" inputmode="numeric" placeholder="Цена, ₽" aria-label="Цена для заказа ${o.n}"><button class="btn" type="button" data-cost="${o.n}">Отправить цену</button></div>`}</article>`;
  }
  const f = o.f;
  return `<article class="msg">${thumb(o.lines[0].ph)}<b>Заказ № ${o.n}${o.sample ? ", пример" : ""}</b><div><p>${o.lines.map((l) => esc(l.name) + (l.bits ? " (" + esc(l.bits) + ")" : "")).join("<br>")}<br>${dayName(f.day)}, ${f.time}<br>${f.way === "del" ? "Доставка: " + esc(f.addr) : "Самовывоз"}${f.gift ? "<br>Вручить: " + esc(f.to) + (f.toPhone ? ", " + esc(f.toPhone) : "") + (f.cardText.trim() ? "<br>Открытка: «" + esc(f.cardText.trim()) + "»" : "") : ""}<br>${esc(f.name)}, ${esc(f.phone)}<br>Оплачено ${rub(o.paid)}, ${o.from ? "остаток после взвешивания" : o.sum > o.paid ? "остаток " + rub(o.sum - o.paid) : "полностью"}</p><p class="now">${STEPS[o.st]}</p></div>
  ${o.st < 3 ? `<div class="do"><button class="btn" type="button" data-next="${o.n}">${NEXT[o.st]}</button></div>` : ""}</article>`;
}
function owner() {
  const fresh = S.orders.filter((o) => o.fresh).length;
  $("badge").hidden = !fresh;
  $("badge").textContent = fresh;
  const step = (attr, name, n) => `<span class="step"><button type="button" ${attr} data-d="-1" aria-label="Меньше: ${name}">−</button><output>${n}</output><button type="button" ${attr} data-d="1" aria-label="Больше: ${name}">+</button></span>`;
  $("owner").innerHTML = `<h2>Вид Елены</h2><p>Так заказы могут приходить в Telegram или MAX: сразу видно, что, когда, кому и сколько оплачено.</p>
  <div class="desk"><section><h3>Заказы</h3>${S.orders.map(message).join("")}</section>
  <section><h3>Что на витрине</h3><ul class="stock">
  ${CAKES.fl.map((f, i) => `<li>${thumb(CAKES.ph[0])}<span>Пирожное, ${f[0].toLowerCase()}</span>${step(`data-cake="${i}"`, f[0], f[1])}</li>`).join("")}
  ${MENU.map((m) => `<li>${thumb(m.ph[0])}<span>${m.name}</span>${step(`data-stock="${m.id}"`, m.name, m.stock)}</li>`).join("")}</ul></section></div>`;
}
function view(own) {
  $("shop").hidden = own;
  $("owner").hidden = !own;
  $("swap").firstChild.textContent = own ? "Вид покупателя" : "Вид Елены";
  if (own) S.orders.forEach((o) => { o.fresh = false; });
  owner();
  bag();
  scrollTo(0, 0);
}

/* ---------- события ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button,input[type=checkbox]");
  if (!t) return;
  const d = t.dataset;
  if (t.id === "swap") view($("owner").hidden);
  else if (t.id === "bag" || t.id === "bagbar") openCart();
  else if (t.id === "sayGo") { S.say = $("say").value; openItem("bar"); }
  else if (d.open) openItem(d.open);
  else if ("cakes" in d) openWish("cakes", CAKES.name, true);
  else if (d.wish) openWish(d.wish, WALL.find((w) => w[0] === d.wish)[1], false);
  else if ("close" in d) dlg.close();
  else if (d.v) { pick.v = Number(d.v); drawItem(); }
  else if (d.c) { pick.choc = d.c; drawItem(); }
  else if ("add" in d) add();
  else if (d.del) { S.cart.splice(Number(d.del), 1); bag(); openCart(); }
  else if (d.f) { S.f[d.f] = d.f === "day" ? Number(d.val) : d.val; drawCart(); }
  else if ("gift" in d) { S.f.gift = t.checked; drawCart(); }
  else if ("pay" in d) pay();
  else if (d.fl) { S.w.fl = d.fl; drawWish(); }
  else if (d.wday) { S.w.day = Number(d.wday); drawWish(); }
  else if ("send" in d) send();
  else if ("see" in d) { dlg.close(); view(true); }
  else if (d.next) { S.orders.find((o) => o.n === Number(d.next)).st += 1; owner(); }
  else if (d.cost) { const n = Number($("cost" + d.cost).value.replace(/\D/g, "")); if (n) { S.orders.find((o) => o.n === Number(d.cost)).cost = n; owner(); } }
  else if (d.stock) { const m = by(d.stock); m.stock = Math.max(0, m.stock + Number(d.d)); owner(); shop(); }
  else if (d.cake) { const f = CAKES.fl[Number(d.cake)]; f[1] = Math.max(0, f[1] + Number(d.d)); owner(); shop(); }
});
document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.id === "itemText") pick.text = t.value;
  else if (t.dataset.in) S.f[t.dataset.in] = t.value;
  else if (t.dataset.w) S.w[t.dataset.w] = t.value;
});
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

S.orders.push({ n: 41, sample: true, st: 0, sum: 3000, paid: 1500, from: true, fresh: true,
  lines: [{ name: "Клубничный букет", bits: "", ph: "bouquet2" }],
  f: { day: 1, time: SLOTS[0][0], way: "del", addr: "ул. Мира, 10", gift: true, to: "Анна", toPhone: "", cardText: "С днём рождения, доченька!", name: "Мария, Тюмень", phone: "+7 900 000-00-00" } });
/* Фото, которое не загрузилось, пробуем ещё раз. */
function again(i) {
  if (i.dataset.again) return;
  i.dataset.again = "1";
  const url = (i.currentSrc || i.src).split("?")[0] + "?again";
  setTimeout(() => { i.removeAttribute("srcset"); i.src = url; }, 1200);
}
document.addEventListener("error", (e) => { if (e.target.tagName === "IMG") again(e.target); }, true);
document.querySelectorAll("img").forEach((i) => { if (i.complete && i.currentSrc && !i.naturalWidth) again(i); });

shop(); owner(); bag();
