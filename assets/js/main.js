/* ==========================================================================
   SafeSpend — Interactive UI & Download Controller
   Depends on: config.js (SAFESPEND_CONFIG), data.js (SAFESPEND_DATA)
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Theme Toggle (Warm Alabaster Light <-> Obsidian Vault Dark)
// --------------------------------------------------------------------------
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  document.getElementById("iconMoon").classList.toggle("hidden", isDark);
  document.getElementById("iconSun").classList.toggle("hidden", !isDark);
}

// Mobile navigation drawer
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
}

function closeMobileMenu() {
  if (mobileMenu) mobileMenu.classList.add("hidden");
}

// --------------------------------------------------------------------------
// 2. Scroll Progress Bar & Floating Sticky Download Pill
// --------------------------------------------------------------------------
const floatingPill = document.getElementById("floatingPill");
const heroEl = document.getElementById("heroSection");
const scrollProgressEl = document.getElementById("scrollProgress");

window.addEventListener(
  "scroll",
  () => {
    const st = window.scrollY;
    const dh = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgressEl) {
      scrollProgressEl.style.width = (dh > 0 ? (st / dh) * 100 : 0) + "%";
    }
    if (floatingPill) {
      const pastHero = heroEl && st > heroEl.offsetHeight * 0.7;
      floatingPill.classList.toggle("opacity-0", !pastHero);
      floatingPill.classList.toggle("translate-y-20", !pastHero);
      floatingPill.classList.toggle("pointer-events-none", !pastHero);
    }
  },
  { passive: true }
);

// --------------------------------------------------------------------------
// 3. Scroll Reveals, Metric Count-Up & Hero Gauge Animation
// --------------------------------------------------------------------------
const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      entry.target.querySelectorAll(".count-up").forEach((el) => {
        if (el.dataset.done) return;
        el.dataset.done = "1";
        const target = parseInt(el.dataset.target, 10);
        const start = performance.now();
        function step(now) {
          const p = Math.min(1, (now - start) / 900);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
      revealObs.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

window.addEventListener("load", () => {
  const ring = document.getElementById("heroGaugeRing");
  const counter = document.getElementById("heroSafeCounter");
  if (!ring || !counter) return;
  const circ = 452.39;
  setTimeout(() => {
    ring.style.strokeDashoffset = (circ * (1 - 0.77)).toFixed(1);
  }, 180);
  const start = performance.now();
  function animHero(now) {
    const p = Math.min(1, (now - start) / 1100);
    const val = Math.round(1420 * (1 - Math.pow(1 - p, 3)));
    counter.textContent = "₹" + val.toLocaleString("en-IN");
    if (p < 1) requestAnimationFrame(animHero);
  }
  requestAnimationFrame(animHero);
});

// 3D Phone Tilt
const phoneStage = document.getElementById("phoneStage");
const phoneCard = document.getElementById("phoneCard");
if (phoneStage && phoneCard) {
  phoneStage.addEventListener("mousemove", (e) => {
    const r = phoneStage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    phoneCard.style.transform = `rotateY(${(x * 12).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
  });
  phoneStage.addEventListener("mouseleave", () => {
    phoneCard.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

// --------------------------------------------------------------------------
// 4. Dual-Row Infinite Marquee Population
// --------------------------------------------------------------------------
function makeMarqueePills(items, goldDot) {
  return items
    .map(
      (name) => `
      <span class="surface-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-ink">
        <span class="h-1.5 w-1.5 rounded-full ${goldDot ? "bg-gold" : "bg-sage"}"></span>${name}
      </span>`
    )
    .join("");
}

function initMarquees() {
  const bankHtml = makeMarqueePills(SAFESPEND_DATA.banks, true);
  const upiHtml = makeMarqueePills(SAFESPEND_DATA.upiApps, false);
  document.getElementById("bankMarquee1").innerHTML = bankHtml;
  document.getElementById("bankMarquee2").innerHTML = bankHtml;
  document.getElementById("upiMarquee1").innerHTML = upiHtml;
  document.getElementById("upiMarquee2").innerHTML = upiHtml;
}

// --------------------------------------------------------------------------
// 5. Interactive 5-Stage Pipeline
// --------------------------------------------------------------------------
function selectPipeStage(i) {
  const stage = SAFESPEND_DATA.pipelineStages[i];
  if (!stage) return;
  document.querySelectorAll(".pipe-btn").forEach((btn, idx) => {
    btn.classList.toggle("ring-2", idx === i);
    btn.classList.toggle("ring-gold", idx === i);
  });
  document.getElementById("pipeDetailClass").textContent = stage.cls;
  document.getElementById("pipeDetailDesc").textContent = stage.desc;
  document.getElementById("pipeDetailMeta").textContent = stage.meta;
}

// --------------------------------------------------------------------------
// 6. Bento Interactive Widgets
// --------------------------------------------------------------------------
// 6a. Weekend Multiplier Toggle
let bentoMult = 1.35;
function toggleBentoWeekend() {
  bentoMult = bentoMult === 1.35 ? 1.0 : 1.35;
  document.getElementById("weekendMultLabel").textContent = bentoMult.toFixed(2) + "×";
  document.getElementById("bentoWeekdayLimit").textContent = bentoMult === 1.35 ? "₹1,370" : "₹1,550";
  document.getElementById("bentoWeekendLimit").textContent = bentoMult === 1.35 ? "₹1,850" : "₹1,550";
}

// 6b. Spam & OTP Shield Live Mini-Feed
let spamIdx = 0;
function renderSpamFeed() {
  const box = document.getElementById("spamFeedBox");
  const items = SAFESPEND_DATA.spamItems;
  const slice = [
    items[spamIdx % items.length],
    items[(spamIdx + 1) % items.length],
    items[(spamIdx + 2) % items.length],
  ];
  box.innerHTML = slice
    .map(
      (item) => `
      <div class="surface-subtle flex items-center justify-between rounded-xl px-3 py-1.5">
        <span class="truncate text-ink">${item.label}</span>
        <span class="shrink-0 font-bold ${item.ok ? "text-sage" : "text-terracotta"}">${item.ok ? "LOGGED" : "DROPPED"}</span>
      </div>`
    )
    .join("");
  spamIdx++;
}

// 6c. Dual-Notification Smart Merge Toggle
let isMerged = false;
function toggleSmartMerge() {
  isMerged = !isMerged;
  const box = document.getElementById("mergePreviewBox");
  const btn = document.getElementById("mergeActionBtn");
  if (isMerged) {
    box.innerHTML = `<div class="text-sage font-bold">✓ 1 Enriched Transaction</div><div class="text-ink">Starbucks · ₹250 · A/c 4092 · Ref 42981029381</div>`;
    btn.textContent = "Split Preview";
  } else {
    box.innerHTML = `<div class="flex justify-between"><span>1. Google Pay</span><span class="text-ink">₹250 · Starbucks</span></div><div class="flex justify-between"><span>2. AX-HDFCBK</span><span class="text-ink">₹250 · A/c 4092</span></div>`;
    btn.textContent = "Merge Alerts";
  }
}

// 6d. Impulse Vault Timer + Gold Particle Burst
let vSec = 23 * 3600 + 59 * 60 + 18;
let vSaved = 8400;
let vDone = false;

function startVaultTimer() {
  setInterval(() => {
    if (vDone || vSec <= 0) return;
    vSec--;
    const h = String(Math.floor(vSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((vSec % 3600) / 60)).padStart(2, "0");
    const s = String(vSec % 60).padStart(2, "0");
    document.getElementById("vaultTimer").textContent = `${h}:${m}:${s}`;
  }, 1000);
}

function resistImpulse() {
  if (vDone) return;
  vDone = true;
  vSaved += 3499;
  document.getElementById("vaultSavedTotal").textContent = "₹" + vSaved.toLocaleString("en-IN");
  document.getElementById("vaultTimer").textContent = "SAVED";
  const btn = document.getElementById("vaultResistBtn");
  btn.textContent = "Resisted! +₹3,499 Saved";

  const parent = btn.parentElement;
  for (let i = 0; i < 12; i++) {
    const dot = document.createElement("span");
    dot.className = "gold-particle";
    const angle = (Math.PI * 2 * i) / 12;
    const dist = 28 + Math.random() * 24;
    dot.style.left = "50%";
    dot.style.top = "70%";
    dot.style.setProperty("--tx", Math.cos(angle) * dist + "px");
    dot.style.setProperty("--ty", Math.sin(angle) * dist + "px");
    parent.appendChild(dot);
    setTimeout(() => dot.remove(), 750);
  }
}

// 6e. Calendar Ledger Mini Grid
function initCalendarGrid() {
  const calEl = document.getElementById("bentoCalGrid");
  SAFESPEND_DATA.calendarStatuses.forEach((st, idx) => {
    const d = idx + 1;
    const amt = st === "safe" ? 410 + idx * 25 : st === "careful" ? 1520 : 2140;
    const colorCls =
      st === "safe"
        ? "bg-sage/15 text-sage"
        : st === "careful"
          ? "bg-gold-tint text-brand-gold"
          : "bg-terracotta/15 text-terracotta";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `rounded-lg py-1.5 font-bold transition hover:scale-105 ${colorCls}`;
    btn.textContent = d;
    btn.onclick = () => {
      document.getElementById("bentoCalReadout").textContent = `Day ${d}: ₹${amt} (${st.toUpperCase()})`;
    };
    calEl.appendChild(btn);
  });
}

// 6f. Stealth Mode Toggle
let stealthOn = false;
function toggleStealth() {
  stealthOn = !stealthOn;
  document.getElementById("stealthStateLabel").textContent = stealthOn ? "ON" : "OFF";
  document.querySelectorAll(".stealth-val").forEach((el) => {
    el.classList.toggle("stealth-blur", stealthOn);
    el.classList.toggle("stealth-clear", !stealthOn);
  });
}

// --------------------------------------------------------------------------
// 7. 3-Tab Interactive Playground
// --------------------------------------------------------------------------
function switchPgTab(idx) {
  [1, 2, 3].forEach((n) => {
    document.getElementById("pgPanel" + n).classList.toggle("hidden", n !== idx);
    document.getElementById("pgTab" + n).className =
      n === idx
        ? "rounded-xl bg-obsidian px-4 py-2 text-xs font-semibold text-warmwhite dark:bg-gold dark:text-obsidian"
        : "rounded-xl px-4 py-2 text-xs font-semibold text-muted hover:text-ink";
  });
}

// Tab 1: BudgetEngine Simulator
const simIds = ["simIncome", "simFixed", "simSavings", "simWeekend", "simCap", "simSpent"];
const fmtINR = (v) => (v < 0 ? "-" : "") + "₹" + Math.abs(Math.round(v)).toLocaleString("en-IN");

function updateSim() {
  const [inc, fix, sav, mult, cap, spent] = simIds.map((id) => Number(document.getElementById(id).value));
  document.getElementById("simIncomeOut").textContent = fmtINR(inc);
  document.getElementById("simFixedOut").textContent = fmtINR(fix);
  document.getElementById("simSavingsOut").textContent = fmtINR(sav);
  document.getElementById("simWeekendOut").textContent = mult.toFixed(2) + "×";
  document.getElementById("simCapOut").textContent = cap > 0 ? fmtINR(cap) : "None";
  document.getElementById("simSpentOut").textContent = fmtINR(spent);

  const pool = Math.max(0, inc - fix - sav);
  const totalW = 18 + 12 * mult;
  let baseToday = pool / totalW;
  if (cap > 0) baseToday = Math.min(baseToday, cap);
  const safeToday = baseToday - spent;
  let tomorrow = Math.max(0, pool - spent) / (totalW - 1);
  if (cap > 0) tomorrow = Math.min(tomorrow, cap);
  const wknd = (cap > 0 ? Math.min(tomorrow * mult, cap) : tomorrow * mult) * 3;
  const proj = Math.max(0, sav + safeToday);

  document.getElementById("simSafeVal").textContent = fmtINR(safeToday);
  document.getElementById("simTomVal").textContent = fmtINR(tomorrow);
  document.getElementById("simWkndVal").textContent = fmtINR(wknd);
  document.getElementById("simProjVal").textContent = fmtINR(proj);

  const pct = baseToday > 0 ? (safeToday / baseToday) * 100 : 0;
  const ring = document.getElementById("simRing");
  const badge = document.getElementById("simStatusBadge");
  ring.style.strokeDashoffset = (402.12 * (1 - Math.max(0, Math.min(100, pct)) / 100)).toFixed(1);

  if (safeToday < 0) {
    ring.style.stroke = "#B84A39";
    badge.className = "rounded-full bg-terracotta/15 px-3 py-1 font-mono text-xs font-bold text-terracotta";
    badge.textContent = "OVER";
  } else if (pct <= 25) {
    ring.style.stroke = "#C89B2B";
    badge.className = "rounded-full bg-gold-tint px-3 py-1 font-mono text-xs font-bold text-brand-gold";
    badge.textContent = "CAREFUL";
  } else {
    ring.style.stroke = "#2E7D5B";
    badge.className = "rounded-full bg-sage/15 px-3 py-1 font-mono text-xs font-bold text-sage";
    badge.textContent = "SAFE";
  }
}

// Tab 2: SMS & Notification Parser
function loadSmsPreset(i) {
  document.getElementById("smsBox").value = SAFESPEND_DATA.smsPresets[i];
  runSmsParser();
}

function runSmsParser() {
  const raw = document.getElementById("smsBox").value.trim();
  const pill = document.getElementById("smsVerdictPill");
  const blocked = /\b(otp|do not share|cashback|offer|pre-approved|loan|failed|declined)\b/i.test(raw);
  if (!raw || blocked) {
    pill.className = "rounded-full bg-terracotta/15 px-3 py-1 font-mono text-xs font-bold text-terracotta";
    pill.textContent = "BLOCKED";
    ["smsAmt", "smsMerch", "smsCat", "smsAcc", "smsRef"].forEach((id) => {
      document.getElementById(id).textContent = "—";
    });
    document.getElementById("smsType").textContent = "IGNORED";
    document.getElementById("smsNote").textContent =
      "Blocked on-device by NotificationFilter / BankParsers spam & OTP rules.";
    return;
  }

  const amtM = raw.match(/(?:rs\.?|inr|₹)\s*([0-9,]+(?:\.[0-9]{1,2})?)/i);
  const amt = amtM ? parseFloat(amtM[1].replace(/,/g, "")) : 0;
  const paise = Math.round(amt * 100);
  const isCredit = /\b(credited|refund|received)\b/i.test(raw);
  const accM = raw.match(/(?:a\/c|account)[^0-9]{0,8}(?:\*{2}|x{2})?(\d{4})/i);
  const refM = raw.match(/(?:upi\s*ref|ref\.?\s*no\.?)[:\s#-]*([0-9]{10,14})/i);
  const merM = raw.match(/(?:\bat\b|\bto\b|\bfrom\b)\s+([A-Za-z0-9 &._-]{2,28}?)(?=\s+(?:via|on|refund|upi|$))/i);
  const merch = merM ? merM[1].trim().toUpperCase() : "UNKNOWN";
  const cat = /STARBUCKS|COFFEE|SWIGGY|ZOMATO/i.test(merch)
    ? "Food & Dining"
    : /AMAZON/i.test(merch)
      ? "Shopping"
      : "General";

  pill.className = "rounded-full bg-sage/15 px-3 py-1 font-mono text-xs font-bold text-sage";
  pill.textContent = "CONFIRMED";
  document.getElementById("smsAmt").textContent = `₹${amt.toFixed(2)} (${paise} p)`;
  document.getElementById("smsType").textContent = isCredit ? "CREDIT" : "DEBIT";
  document.getElementById("smsMerch").textContent = merch;
  document.getElementById("smsCat").textContent = cat;
  document.getElementById("smsAcc").textContent = accM ? accM[1] : "N/A";
  document.getElementById("smsRef").textContent = refM ? refM[1] : "N/A";
  document.getElementById("smsNote").textContent = isCredit
    ? "Refund detected — offsets today's net spend."
    : `Stored as ${paise}L paise in Room DB.`;
}

// Tab 3: 5-Screen App Showcase
let alwaysRuleOn = true;
function toggleRule() {
  alwaysRuleOn = !alwaysRuleOn;
  renderAppScreen("review");
}

function renderAppScreen(key, btnEl) {
  const c = document.getElementById("appScreenCanvas");
  c.classList.remove("screen-in");
  void c.offsetWidth;
  const views = {
    home: `<div class="space-y-3"><div class="flex justify-between"><span class="text-xs font-bold text-ink">Home</span><span class="rounded-full bg-sage/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sage">SAFE</span></div><div class="surface-subtle rounded-2xl p-4 text-center"><p class="text-[10px] uppercase text-muted">Safe Today</p><p class="mt-1 font-mono text-3xl font-extrabold text-ink">₹1,420</p><p class="mt-1 font-mono text-[10px] font-semibold text-brand-gold">Weekend Pot: ₹4,120</p></div><div class="space-y-1.5 text-xs"><div class="surface-subtle flex justify-between rounded-xl px-3 py-2"><span class="font-semibold text-ink">Starbucks</span><span class="font-mono font-bold text-ink">-₹250</span></div><div class="surface-subtle flex justify-between rounded-xl px-3 py-2"><span class="font-semibold text-ink">Zepto</span><span class="font-mono font-bold text-ink">-₹180</span></div></div></div>`,
    review: `<div class="space-y-3"><div class="flex justify-between"><span class="text-xs font-bold text-ink">Review Queue</span><span class="rounded-full bg-gold-tint px-2 py-0.5 font-mono text-[10px] font-bold text-brand-gold">1 Pending</span></div><div class="surface-subtle rounded-2xl p-3.5 text-xs"><div class="flex justify-between font-bold text-ink"><span>ZOMATO MEDIA</span><span class="font-mono">₹420</span></div><p class="mt-1 text-[10px] text-muted">Category: Food &amp; Dining</p><button type="button" onclick="toggleRule()" class="mt-2.5 flex w-full items-center justify-between rounded-xl border border-hairline bg-white px-3 py-2 text-[10px] font-semibold text-ink dark:bg-charcoal"><span>Always categorize Zomato</span><span class="font-mono ${alwaysRuleOn ? "text-sage" : "text-muted"}">${alwaysRuleOn ? "ON" : "OFF"}</span></button></div></div>`,
    calendar: `<div class="space-y-3"><div class="flex justify-between"><span class="text-xs font-bold text-ink">December 2026</span><span class="font-mono text-[10px] font-bold text-sage">Score: 92</span></div><div class="grid grid-cols-7 gap-1 text-center font-mono text-[10px]"><span class="rounded bg-sage/15 py-1.5 text-sage">1</span><span class="rounded bg-sage/15 py-1.5 text-sage">2</span><span class="rounded bg-gold-tint py-1.5 text-brand-gold">3</span><span class="rounded bg-sage/15 py-1.5 text-sage">4</span><span class="rounded bg-terracotta/15 py-1.5 text-terracotta">5</span><span class="rounded bg-sage/15 py-1.5 text-sage">6</span><span class="rounded bg-sage/15 py-1.5 text-sage">7</span></div><div class="surface-subtle rounded-xl p-3 text-xs"><p class="font-bold text-ink">Monthly Outflow: ₹18,450</p><p class="text-[10px] text-muted">On track to beat savings goal.</p></div></div>`,
    insights: `<div class="space-y-3"><div class="flex justify-between"><span class="text-xs font-bold text-ink">Insights</span><span class="font-mono text-[10px] text-muted">This Month</span></div><div class="flex items-center gap-3 surface-subtle rounded-2xl p-3"><svg class="h-16 w-16 -rotate-90 shrink-0" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" class="text-obsidian/10" stroke-width="8"/><circle cx="32" cy="32" r="24" fill="none" stroke="#C89B2B" stroke-width="8" stroke-dasharray="150.8" stroke-dashoffset="52"/><circle cx="32" cy="32" r="24" fill="none" stroke="#2E7D5B" stroke-width="8" stroke-dasharray="150.8" stroke-dashoffset="110"/></svg><div class="text-xs"><p class="text-[10px] text-muted">Projected Savings</p><p class="font-mono text-lg font-extrabold text-sage">₹22,140</p></div></div><div class="grid grid-cols-7 items-end gap-1.5 pt-2 h-20">${[40, 55, 35, 60, 80, 72, 50].map((h) => `<div class="rounded-t bg-gold/80" style="height:${h}%"></div>`).join("")}</div></div>`,
    settings: `<div class="space-y-2 text-xs"><p class="font-bold text-ink">Settings</p><div class="surface-subtle flex justify-between rounded-xl px-3 py-2"><span>Biometric Lock</span><span class="font-mono font-bold text-sage">ON</span></div><div class="surface-subtle flex justify-between rounded-xl px-3 py-2"><span>Stealth (FLAG_SECURE)</span><span class="font-mono font-bold text-sage">ON</span></div><div class="surface-subtle flex justify-between rounded-xl px-3 py-2"><span>Encrypted Backup</span><span class="font-mono font-bold text-brand-gold">.enc</span></div></div>`,
  };
  c.innerHTML = views[key];
  c.classList.add("screen-in");
  if (btnEl) {
    document.querySelectorAll(".app-nav-btn").forEach((b) => {
      b.className = "app-nav-btn rounded-lg py-1.5 text-muted hover:text-ink";
    });
    btnEl.className = "app-nav-btn rounded-lg py-1.5 text-brand-gold bg-gold-tint";
  }
}

// --------------------------------------------------------------------------
// 8. Copy SHA-256 & APK Download Modal
// --------------------------------------------------------------------------
function copySha(elId, btn) {
  const txt = document.getElementById(elId).textContent.trim();
  const markCopied = () => {
    btn.textContent = "Copied!";
    setTimeout(() => (btn.textContent = "Copy"), 1600);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(txt).then(markCopied).catch(() => fallbackCopy(txt, markCopied));
  } else {
    fallbackCopy(txt, markCopied);
  }
}

function fallbackCopy(txt, onSuccess) {
  const ta = document.createElement("textarea");
  ta.value = txt;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    if (document.execCommand("copy")) onSuccess();
  } catch (e) {
    // Ignore copy errors in restricted environments
  }
  document.body.removeChild(ta);
}

const modal = document.getElementById("downloadModal");
const modalDlBtn = document.getElementById("modalDlBtn");
let dlTimer = null;

function applyReleaseConfig() {
  const { apkUrl, apkFileName, apkSizeLabel, apkSha256, packageId, version } = SAFESPEND_CONFIG;
  document.querySelectorAll("[data-apk-link]").forEach((el) => {
    el.setAttribute("href", apkUrl);
    el.setAttribute("download", apkFileName);
  });
  document.querySelectorAll("[data-sha256]").forEach((el) => {
    el.textContent = apkSha256;
  });
  document.querySelectorAll("[data-apk-meta]").forEach((el) => {
    el.textContent = `${apkFileName} · ${apkSizeLabel} · ${packageId}`;
  });
  document.querySelectorAll("[data-apk-size]").forEach((el) => {
    el.textContent = apkSizeLabel;
  });
  document.querySelectorAll("[data-apk-version]").forEach((el) => {
    el.textContent = `v${version}`;
  });
}

function openDownloadModal() {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.getElementById("modalProgressWrap").classList.add("hidden");
  document.getElementById("modalProgressBar").style.width = "0%";
  document.getElementById("modalProgressTxt").textContent = "Starting download…";
  document.getElementById("modalProgressPct").textContent = "0%";
  if (modalDlBtn) {
    modalDlBtn.textContent = `Start Direct APK Download (${SAFESPEND_CONFIG.apkSizeLabel})`;
  }
}

function closeDownloadModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  clearInterval(dlTimer);
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeDownloadModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDownloadModal();
});

// Runs alongside the native <a href="..." download="..."> click so browsers
// start the real APK download immediately while showing visual feedback.
function handleApkDownloadClick() {
  const wrap = document.getElementById("modalProgressWrap");
  const bar = document.getElementById("modalProgressBar");
  const pct = document.getElementById("modalProgressPct");
  const txt = document.getElementById("modalProgressTxt");
  wrap.classList.remove("hidden");
  txt.textContent = "Download started…";
  let p = 0;
  clearInterval(dlTimer);
  dlTimer = setInterval(() => {
    p = Math.min(100, p + 25);
    bar.style.width = p + "%";
    pct.textContent = p + "%";
    if (p === 100) {
      clearInterval(dlTimer);
      txt.textContent = "APK download triggered! Check your browser downloads.";
      if (modalDlBtn) modalDlBtn.textContent = "Download Again";
    }
  }, 140);
}

// --------------------------------------------------------------------------
// 9. Initialization
// --------------------------------------------------------------------------
applyReleaseConfig();
initMarquees();
renderSpamFeed();
setInterval(renderSpamFeed, 2600);
startVaultTimer();
initCalendarGrid();
simIds.forEach((id) => document.getElementById(id).addEventListener("input", updateSim));
updateSim();
loadSmsPreset(0);
renderAppScreen("home", document.querySelector(".app-nav-btn"));
