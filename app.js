import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, collection, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, serverTimestamp, runTransaction
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { RESTAURANT_INFO, MENU_ITEMS, INITIAL_STOCK } from "./data.js";

// IMPORTANT: Replace the placeholder values below with your own Firebase project config!
// Include your GitHub username (eliselci) in your Firebase project name.
const firebaseConfig = {
  apiKey: "AIzaSyAU8h9szHtN2sNEkuhDOij-lS_cZhL7eSo",
  authDomain: "elisnisaelelci-73072.firebaseapp.com",
  projectId: "elisnisaelelci-73072",
  storageBucket: "elisnisaelelci-73072.firebasestorage.app",
  messagingSenderId: "80081186873",
  appId: "1:80081186873:web:db869fa2797086ad84dde8"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let menuCache = [];
let stockCache = [];
let ordersCache = [];
let cart = [];

const $ = (id) => document.getElementById(id);
const setStatus = (msg, isErr = false) => {
  const el = $("statusMsg");
  el.textContent = msg;
  el.className = "status-msg" + (isErr ? " err" : "");
};

const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Restaurant header
$("restaurantName").textContent = RESTAURANT_INFO.name;
$("restaurantTagline").textContent = RESTAURANT_INFO.tagline;
$("restaurantDesc").textContent = RESTAURANT_INFO.description;

// Navigation tabs
document.querySelectorAll("nav button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("nav button").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    $(btn.dataset.tab).classList.add("active");
  });
});

// Idempotent "Load data" button: does NOT duplicate or reset existing stock quantities
$("loadDataBtn").addEventListener("click", async () => {
  try {
    setStatus("Loading menu and stock to Firestore...");
    let addedMenu = 0, addedStock = 0;

    for (const item of MENU_ITEMS) {
      const ref = doc(db, "menuItems", item.id);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          name: item.name,
          category: item.category,
          description: item.description,
          price: item.price,
          prepTime: item.prepTime,
          photoPath: item.photoPath,
          recipe: item.recipe
        });
        addedMenu++;
      }
    }

    for (const ing of INITIAL_STOCK) {
      const ref = doc(db, "stock", ing.id);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          name: ing.name,
          quantity: ing.quantity,
          unit: ing.unit,
          minLevel: ing.minLevel,
          storageArea: ing.storageArea
        });
        addedStock++;
      }
    }

    await refreshAll();
    setStatus(`Done. Added ${addedMenu} new menu items and ${addedStock} new stock items. Existing stock was preserved.`);
  } catch (err) {
    console.error(err);
    setStatus("Error loading data. Check firebaseConfig and Firestore rules.", true);
  }
});

async function refreshAll() {
  const [mSnap, sSnap, oSnap] = await Promise.all([
    getDocs(collection(db, "menuItems")),
    getDocs(collection(db, "stock")),
    getDocs(collection(db, "orders"))
  ]);
  menuCache = mSnap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => a.id.localeCompare(b.id));
  stockCache = sSnap.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => a.name.localeCompare(b.name));
  ordersCache = oSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
  renderMenu();
  renderOrderSelects();
  renderKitchen();
  renderStock();
  renderReports();
}

function renderMenu() {
  const grid = $("menuGrid");
  const list = menuCache.length ? menuCache : MENU_ITEMS;
  grid.innerHTML = list.map((m) => `
    <div class="card">
      <img src="${m.photoPath}" alt="${m.name}" />
      <div class="card-body">
        <div class="meta"><span>${m.category}</span><span>€${Number(m.price).toFixed(2)} • ${m.prepTime} min</span></div>
        <h3>${m.name}</h3>
        <p style="font-size:0.85rem; color:#574b40;">${m.description}</p>
        <strong style="font-size:0.8rem; margin-top:0.25rem;">Recipe (1 portion):</strong>
        <ul class="recipe-list">
          ${m.recipe.map((r) => `<li>${r.ingredient}: ${r.qty} ${r.unit}</li>`).join("")}
        </ul>
      </div>
    </div>
  `).join("");
}

function renderOrderSelects() {
  const list = menuCache.length ? menuCache : MENU_ITEMS;
  $("orderDishSelect").innerHTML = list.map((m) => `<option value="${m.id}">${m.name}</option>`).join("");
  $("deliveryIngredient").innerHTML = stockCache.map((s) => `<option value="${s.id}">${s.name} (${s.unit})</option>`).join("");
}

// Cart & New Order
$("addCartBtn").addEventListener("click", () => {
  const list = menuCache.length ? menuCache : MENU_ITEMS;
  const dish = list.find((m) => m.id === $("orderDishSelect").value);
  const qty = Math.max(1, Number($("orderQtyInput").value || 1));
  if (!dish) return;
  const existing = cart.find((c) => c.dishId === dish.id);
  if (existing) existing.qty += qty;
  else cart.push({ dishId: dish.id, name: dish.name, qty });
  $("cartPreview").innerHTML = cart.map((c) => `<div><strong>${c.qty}x</strong> ${c.name}</div>`).join("");
});

$("submitOrderBtn").addEventListener("click", async () => {
  if (!cart.length) return setStatus("Add at least one dish to the order.", true);
  try {
    await addDoc(collection(db, "orders"), {
      items: cart,
      status: "New",
      stockDeducted: false,
      createdAt: serverTimestamp(),
      completedAt: null
    });
    cart = [];
    $("cartPreview").textContent = "Order sent! No items in cart.";
    await refreshAll();
    setStatus("Order created and sent to Kitchen Screen.");
  } catch (e) {
    console.error(e);
    setStatus("Could not create order.", true);
  }
});

function fmtTime(ts) {
  if (!ts) return "-";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function renderKitchen() {
  $("colNew").innerHTML = "";
  $("colPreparing").innerHTML = "";
  $("colReady").innerHTML = "";

  ordersCache.forEach((o) => {
    const div = document.createElement("div");
    div.className = "order-card";
    div.innerHTML = `
      <div><strong>Order #${o.id.slice(0, 5)}</strong></div>
      <div style="font-size:0.8rem; color:#6c5f53;">Received: ${fmtTime(o.createdAt)} | Completed: ${fmtTime(o.completedAt)}</div>
      <ul style="margin:0.4rem 0 0.6rem 1.1rem; font-size:0.88rem;">
        ${(o.items || []).map((i) => `<li>${i.qty}x ${i.name}</li>`).join("")}
      </ul>
    `;
    if (o.status === "New") {
      const b = document.createElement("button");
      b.className = "btn btn-primary";
      b.textContent = "Start Preparing";
      b.onclick = () => moveToPreparing(o);
      div.appendChild(b);
      $("colNew").appendChild(div);
    } else if (o.status === "Preparing") {
      const b = document.createElement("button");
      b.className = "btn btn-olive";
      b.textContent = "Mark Ready";
      b.onclick = () => moveToReady(o);
      div.appendChild(b);
      $("colPreparing").appendChild(div);
    } else {
      $("colReady").appendChild(div);
    }
  });
}

// Atomic stock deduction once when moving New -> Preparing
async function moveToPreparing(order) {
  if (order.stockDeducted) return;
  try {
    await runTransaction(db, async (tx) => {
      const needed = {};
      for (const item of order.items) {
        const dish = menuCache.find((m) => m.id === item.dishId);
        if (!dish) continue;
        for (const r of dish.recipe) {
          const id = slugify(r.ingredient);
          needed[id] = (needed[id] || 0) + Number(r.qty) * Number(item.qty);
        }
      }

      const stockDocs = {};
      for (const [id, reqQty] of Object.entries(needed)) {
        const ref = doc(db, "stock", id);
        const snap = await tx.get(ref);
        if (!snap.exists()) throw new Error(`Missing stock document for ${id}`);
        const curr = Number(snap.data().quantity);
        if (curr < reqQty) {
          throw new Error(`Not enough stock for ${snap.data().name}: need ${reqQty}, have ${curr} ${snap.data().unit}`);
        }
        stockDocs[id] = { ref, nextQty: curr - reqQty, reqQty, name: snap.data().name };
      }

      for (const [id, info] of Object.entries(stockDocs)) {
        tx.update(info.ref, { quantity: info.nextQty });
        const movRef = doc(collection(db, "stockMovements"));
        tx.set(movRef, {
          ingredient: info.name,
          change: -info.reqQty,
          reason: `Order #${order.id.slice(0, 5)} started preparing`,
          createdAt: serverTimestamp()
        });
      }

      tx.update(doc(db, "orders", order.id), {
        status: "Preparing",
        stockDeducted: true
      });
    });

    await refreshAll();
    setStatus(`Order #${order.id.slice(0, 5)} moved to Preparing and stock deducted automatically.`);
  } catch (err) {
    setStatus(err.message, true);
    alert(err.message);
  }
}

async function moveToReady(order) {
  await updateDoc(doc(db, "orders", order.id), {
    status: "Ready",
    completedAt: serverTimestamp()
  });
  await refreshAll();
  setStatus(`Order #${order.id.slice(0, 5)} marked as Ready.`);
}

// Stock table + deliveries
function renderStock() {
  $("stockTableBody").innerHTML = stockCache.map((s) => {
    const low = Number(s.quantity) <= Number(s.minLevel);
    return `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td>${s.quantity}</td>
        <td>${s.unit}</td>
        <td>${s.minLevel}</td>
        <td>${s.storageArea}</td>
        <td>${low ? '<span class="badge badge-low">LOW STOCK</span>' : '<span class="badge badge-ok">OK</span>'}</td>
      </tr>
    `;
  }).join("");
}

$("deliveryForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = $("deliveryIngredient").value;
  const qty = Number($("deliveryQty").value || 0);
  if (!id || qty <= 0) return;
  const item = stockCache.find((s) => s.id === id);
  await updateDoc(doc(db, "stock", id), { quantity: Number(item.quantity) + qty });
  await addDoc(collection(db, "stockMovements"), {
    ingredient: item.name,
    change: qty,
    reason: "New delivery received",
    createdAt: serverTimestamp()
  });
  $("deliveryQty").value = "";
  await refreshAll();
  setStatus(`Added ${qty} ${item.unit} to ${item.name}.`);
});

// Reports
function renderReports() {
  const completed = ordersCache.filter((o) => o.status === "Ready");
  const lowItems = stockCache.filter((s) => Number(s.quantity) <= Number(s.minLevel));
  const counts = {};
  ordersCache.forEach((o) => {
    if (o.status === "New") return;
    (o.items || []).forEach((i) => { counts[i.name] = (counts[i.name] || 0) + Number(i.qty); });
  });

  $("kpiCompleted").textContent = completed.length;
  $("kpiLowStock").textContent = lowItems.length;
  $("kpiMenuCount").textContent = menuCache.length || MENU_ITEMS.length;

  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $("topDishesList").innerHTML = sorted.length
    ? sorted.map(([name, c]) => `<li>${name}: <strong>${c}</strong></li>`).join("")
    : "<li>No prepared dishes yet.</li>";

  $("lowStockList").innerHTML = lowItems.length
    ? lowItems.map((s) => `<li><strong>${s.name}</strong>: ${s.quantity} / min ${s.minLevel} ${s.unit}</li>`).join("")
    : "<li>All ingredients are above minimum level.</li>";
}

// Initial render (shows menu even before Firestore is connected)
renderMenu();
renderOrderSelects();
refreshAll().catch(() => {});
```[cite: 2]

Kaydettikten sonra **20 görseli** (`images/dish-01.svg` – `images/dish-20.svg`) eklemen gerekecek[cite: 1, 6, 25]; istersen tek tek `images/dish-01.svg` açarak veya **Dosya yükle** ile içindeki dosyaları ekleyip **GitHub Pages**'i açalım.
