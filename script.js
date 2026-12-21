const form = document.getElementById("new-order-form");
const ordersList = document.getElementById("orders-list");
const toast = document.getElementById("toast");

let orders = [
  { name: "Riya", restaurant: "Pizza Point", budget: 220, window: "12:30", campus: "GEU Main Campus Hub", icon: "🍕" },
  { name: "Arjun", restaurant: "Burger Barn", budget: 160, window: "12:30", campus: "GEU Main Campus Hub", icon: "🍔" },
  { name: "Mehak", restaurant: "Green Bowl", budget: 190, window: "12:30", campus: "GEU Main Campus Hub", icon: "🥗" }
];

const icons = { "Pizza Point": "🍕", "Burger Barn": "🍔", "Green Bowl": "🥗", "Campus Cafe": "☕", "Spice Route": "🍛" };
const windows = { "12:30": "12:30–12:45 PM", "12:45": "12:45–1:00 PM", "13:00": "1:00–1:15 PM" };

function compatibleOrders() {
  if (!orders.length) return [];
  // Demo matching rule: same campus + same selected delivery window.
  const first = orders[0];
  return orders.filter(order => order.campus.trim().toLowerCase() === first.campus.trim().toLowerCase()
    && order.window === first.window);
}

function render() {
  const matched = compatibleOrders();
  const visible = matched.length ? matched : orders;
  ordersList.innerHTML = "";

  visible.forEach(order => {
    const item = document.createElement("article");
    item.className = "order-item";
    item.innerHTML = `<span class="food-icon">${order.icon}</span>
      <div class="order-info"><strong>${escapeHTML(order.name)} <small>· Student</small></strong>
      <span>${escapeHTML(order.restaurant)} · ${escapeHTML(order.campus)}</span></div>
      <b>₹${Number(order.budget).toLocaleString("en-IN")}</b>
      <span class="${matched.includes(order) ? "matched" : "matched"}">${matched.includes(order) ? "MATCHED" : "WAITING"}</span>`;
    ordersList.appendChild(item);
  });

  const windowKey = matched.length ? matched[0].window : (orders[0]?.window || "12:30");
  document.getElementById("pool-size").textContent = `${matched.length} student${matched.length === 1 ? "" : "s"}`;
  document.getElementById("pool-window").textContent = windows[windowKey] || "Flexible";
  document.getElementById("orders-count").textContent = String(orders.length).padStart(2, "0");
  document.getElementById("pool-count").textContent = matched.length ? "01" : "00";
  document.getElementById("rider-count").textContent = matched.length ? "01" : "00";
  document.getElementById("route-riders").textContent = matched.length ? "1 rider trip (demo)" : "Individual fallback";
  document.getElementById("route-destination").textContent = visible[0]?.campus || "No campus selected";
  document.getElementById("match-message").innerHTML = matched.length
    ? `<span>✦</span> ${matched.length} compatible order${matched.length === 1 ? "" : "s"} found for the same campus and delivery window.`
    : `<span>↻</span> No compatible group yet. Orders remain independent until a match is found.`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("student").value.trim();
  const restaurant = document.getElementById("restaurant").value;
  const budget = Number(document.getElementById("budget").value);
  const window = document.getElementById("window").value;
  const campus = document.getElementById("campus").value.trim();

  if (!name || !campus || !Number.isFinite(budget) || budget < 1 || budget > 5000) {
    showToast("Please enter a valid name, campus and budget.");
    return;
  }

  orders.push({ name, restaurant, budget, window, campus, icon: icons[restaurant] || "🍽️" });
  render();
  showToast("Order added. Checking campus compatibility!");
  form.reset();
  document.getElementById("budget").value = 180;
  document.getElementById("campus").value = campus;
  document.getElementById("live-pool").scrollIntoView({ behavior: "smooth", block: "center" });
});

render();
