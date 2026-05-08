let amountStr = "0",
  selectedRecipient = "Sarah J.";

function navigate(id) {
  document
    .querySelectorAll(".screen")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  // bottom nav
  ["nav-home", "nav-activity", "nav-profile"].forEach((n) => {
    const e = document.getElementById(n);
    if (e) e.classList.remove("active");
  });
  const bmap = {
    homeScreen: "nav-home",
    activityScreen: "nav-activity",
    profileScreen: "nav-profile",
  };
  if (bmap[id]) {
    const e = document.getElementById(bmap[id]);
    if (e) e.classList.add("active");
  }
  // sidebar nav
  ["snav-home", "snav-activity", "snav-profile", "snav-wallet"].forEach((n) => {
    const e = document.getElementById(n);
    if (e) e.classList.remove("active");
  });
  const smap = {
    homeScreen: "snav-home",
    activityScreen: "snav-activity",
    profileScreen: "snav-profile",
  };
  if (smap[id]) {
    const e = document.getElementById(smap[id]);
    if (e) e.classList.add("active");
  }
  // scroll to top
  const cs = document.querySelector(".content-scroll");
  if (cs) cs.scrollTop = 0;
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

function numInput(val) {
  if (val === "del") {
    amountStr = amountStr.length > 1 ? amountStr.slice(0, -1) : "0";
  } else if (val === ".") {
    if (!amountStr.includes(".")) amountStr += ".";
  } else {
    if (amountStr === "0") amountStr = val;
    else if (amountStr.includes(".")) {
      if (amountStr.split(".")[1].length < 2) amountStr += val;
    } else {
      if (amountStr.length < 7) amountStr += val;
    }
  }
  document.getElementById("amountDisplay").textContent = amountStr;
  const fmt = "$" + (parseFloat(amountStr) || 0).toFixed(2);
  ["summaryAmount", "summaryTotal"].forEach((id) => {
    const e = document.getElementById(id);
    if (e) e.textContent = fmt;
  });
}

function selectRecipient(el, name) {
  document
    .querySelectorAll(".rec-chip")
    .forEach((c) => c.classList.remove("selected"));
  el.classList.add("selected");
  selectedRecipient = name;
  document.getElementById("recipientLabel").textContent = "Sending to " + name;
  const sr = document.getElementById("summaryRecipient");
  if (sr) sr.textContent = name;
}

function sendMoney() {
  const amt = parseFloat(amountStr);
  if (!amt || amt <= 0) {
    showToast("Enter an amount first");
    return;
  }
  showToast("✓ $" + amt.toFixed(2) + " sent to " + selectedRecipient + "!");
  amountStr = "0";
  document.getElementById("amountDisplay").textContent = "0";
  ["summaryAmount", "summaryTotal"].forEach((id) => {
    const e = document.getElementById(id);
    if (e) e.textContent = "$0.00";
  });
  setTimeout(() => navigate("homeScreen"), 900);
}

function filterTab(el) {
  document
    .querySelectorAll(".filter-tab")
    .forEach((t) => t.classList.remove("active"));
  el.classList.add("active");
  showToast("Showing: " + el.textContent);
}

function updateClock() {
  const now = new Date(),
    h = now.getHours() % 12 || 12,
    m = String(now.getMinutes()).padStart(2, "0");
  const e = document.getElementById("mobTime");
  if (e) e.textContent = h + ":" + m;
}
updateClock();
setInterval(updateClock, 30000);
