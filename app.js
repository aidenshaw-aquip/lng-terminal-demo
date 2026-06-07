/* =====================================================================
   LNG Terminal Delivery Platform - view rendering + charts
   Demo prototype. All data from data.js (illustrative only).
   ===================================================================== */

/* ---------- Theme constants ---------- */
const C = {
  brand: "#0a3a5c", brand2: "#12658f", teal: "#0f8a9c", amber: "#f2a900",
  green: "#2e9e5b", red: "#d6453d", steel: "#5b7388", line: "#e2e8ef",
  grid: "rgba(91,115,136,.12)",
};
const PALETTE = [C.brand2, C.teal, C.amber, C.green, C.red, "#7a5cc7", "#5b7388", "#8bbf3f"];

Chart.defaults.font.family = '"Segoe UI", system-ui, sans-serif';
Chart.defaults.font.size = 11.5;
Chart.defaults.color = C.steel;
Chart.defaults.plugins.legend.labels.boxWidth = 12;
Chart.defaults.plugins.legend.labels.boxHeight = 12;
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.maintainAspectRatio = false;

/* ---------- Page metadata per view ---------- */
const META = {
  exec:        { title: "Executive Dashboard", sub: "Northwind LNG Import & Regasification Terminal - programme overview", owner: "One Team", cls: "" },
  pra:         { title: "Project Risk Assurance", sub: "Independent PRA framework - risk register, heatmap and trend", owner: "ICE", cls: "owner-ice" },
  stagegate:   { title: "Stage-Gate Readiness", sub: "FEED to Operations - gate readiness and assurance reviews", owner: "ICE", cls: "owner-ice" },
  completions: { title: "Completions & Commissioning", sub: "Walkdowns, punch lists and commissioning sequence", owner: "ICE", cls: "owner-ice" },
  handover:    { title: "Asset Handover / Transition to Operations", sub: "Dossier completeness and operations acceptance", owner: "ICE", cls: "owner-ice" },
  maint:       { title: "Maintenance (PM / CM)", sub: "Preventive and corrective maintenance performance", owner: "CryoSafe", cls: "owner-cryo" },
  reli:        { title: "Reliability & Asset Integrity", sub: "Equipment health, criticality and availability", owner: "CryoSafe", cls: "owner-cryo" },
  moc:         { title: "Management of Change (MOC)", sub: "MOC register, ageing and throughput", owner: "CryoSafe", cls: "owner-cryo" },
  hsse:        { title: "HSSE", sub: "Safety performance, leading indicators and emergency readiness", owner: "CryoSafe", cls: "owner-cryo" },
  workforce:   { title: "Workforce Mobilisation", sub: "Headcount ramp-up, visas and onboarding compliance", owner: "Brunel", cls: "owner-brunel" },
};

/* ---------- Small DOM helpers ---------- */
const el = (id) => document.getElementById(id);
function h(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }

const ragClass = { green: "k-green", amber: "k-amber", red: "k-red", teal: "k-teal" };
function kpiStrip(kpis) {
  return `<div class="kpi-strip">${kpis.map(k => `
    <div class="kpi ${ragClass[k.rag] || ""}">
      <div class="label">${k.label}</div>
      <div class="value">${k.value}${k.unit ? `<small> ${k.unit}</small>` : ""}</div>
      ${k.delta ? `<div class="delta ${k.dir || "flat"}">${k.delta}</div>` : ""}
    </div>`).join("")}</div>`;
}
function chip(rag, label) {
  const m = { g: "g", a: "a", r: "r", b: "b", n: "n" };
  return `<span class="chip ${m[rag] || "n"}">${label}</span>`;
}
function bar(pct, rag) {
  const cls = rag ? ` class="${rag}"` : "";
  return `<div class="prog"><div class="bar-mini"><span${cls} style="width:${pct}%"></span></div><div class="pct">${pct}%</div></div>`;
}
function card(title, sub, body, right) {
  return `<div class="card">
    <div class="card-head"><h3>${title}</h3>${sub ? `<span class="sub">${sub}</span>` : ""}${right ? `<span class="right">${right}</span>` : ""}</div>
    ${body}</div>`;
}
function canvas(id, size) { return `<div class="chart-wrap ${size || ""}"><canvas id="${id}"></canvas></div>`; }

/* ---------- Chart factory (tracks instances) ---------- */
const charts = {};
function mk(id, cfg) {
  const ctx = el(id);
  if (!ctx) return;
  if (charts[id]) charts[id].destroy();
  charts[id] = new Chart(ctx, cfg);
}
const axisOpts = (stacked) => ({
  x: { grid: { display: false }, stacked: !!stacked, ticks: { maxRotation: 0, autoSkip: true } },
  y: { grid: { color: C.grid }, stacked: !!stacked, beginAtZero: true },
});

/* ===================================================================
   RENDERERS
   =================================================================== */
const RENDER = {};

/* ---------------- Executive ---------------- */
RENDER.exec = function () {
  const v = el("view-exec");
  const ragRow = [
    ["Schedule", EXEC.ragSummary.schedule], ["Cost", EXEC.ragSummary.cost],
    ["Quality", EXEC.ragSummary.quality], ["HSSE", EXEC.ragSummary.hsse],
    ["Readiness", EXEC.ragSummary.readiness], ["Risk", EXEC.ragSummary.risk],
  ].map(([k, r]) => `<li><span class="k">${k}</span><span>${chip(r, r === "g" ? "On Track" : r === "a" ? "Watch" : "At Risk")}</span></li>`).join("");

  const pkgRows = EXEC.packageStatus.map(p => `<tr>
    <td class="strong">${p.pkg}</td>
    <td>${chip(p.rag, p.phase)}</td>
    <td style="min-width:160px">${bar(p.pct, p.rag)}</td>
  </tr>`).join("");

  v.innerHTML = `
    ${kpiStrip(EXEC.kpis)}
    <div class="grid g-2-1">
      <div>${card("Programme S-Curve - planned vs earned value", "% complete", canvas("c_exec_scurve", "lg"))}</div>
      <div>${card("Programme RAG", "Status by dimension", `<ul class="statlist">${ragRow}</ul>`)}</div>
    </div>
    <div class="grid g-2">
      <div>${card("Progress by phase", "Plan vs actual %", canvas("c_exec_phase"))}</div>
      <div>${card("Commissioning progress", "Systems by stage", canvas("c_exec_comm"))}</div>
    </div>
    ${card("Package delivery status", "14 packages", `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Package</th><th>Phase</th><th>Complete</th></tr></thead><tbody>${pkgRows}</tbody></table></div>`,
      "Greenfield - 8.0 MTPA")}
  `;
  mk("c_exec_scurve", {
    type: "line",
    data: { labels: EXEC.sCurve.labels, datasets: [
      { label: "Planned", data: EXEC.sCurve.plan, borderColor: C.steel, borderDash: [6, 4], tension: .35, pointRadius: 0, fill: false },
      { label: "Earned value", data: EXEC.sCurve.earned, borderColor: C.brand2, backgroundColor: "rgba(18,101,143,.10)", tension: .35, pointRadius: 0, fill: true },
    ]},
    options: { scales: axisOpts(), plugins: { legend: { position: "bottom" } } },
  });
  mk("c_exec_phase", {
    type: "bar",
    data: { labels: EXEC.progressByPhase.labels, datasets: [
      { label: "Plan", data: EXEC.progressByPhase.plan, backgroundColor: C.steel, borderRadius: 4, barPercentage: .7 },
      { label: "Actual", data: EXEC.progressByPhase.actual, backgroundColor: C.brand2, borderRadius: 4, barPercentage: .7 },
    ]},
    options: { scales: { x: { grid: { display: false } }, y: { grid: { color: C.grid }, max: 100 } }, plugins: { legend: { position: "bottom" } } },
  });
  mk("c_exec_comm", {
    type: "bar",
    data: { labels: COMPLETIONS.walkdown.labels, datasets: [
      { label: "Complete", data: COMPLETIONS.walkdown.done, backgroundColor: C.teal, borderRadius: 4 },
      { label: "Remaining", data: COMPLETIONS.walkdown.total.map((t, i) => t - COMPLETIONS.walkdown.done[i]), backgroundColor: "#dde6ee", borderRadius: 4 },
    ]},
    options: { scales: axisOpts(true), plugins: { legend: { position: "bottom" } } },
  });
};

/* ---------------- PRA ---------------- */
RENDER.pra = function () {
  const v = el("view-pra");
  const sevLabels = ["Negligible", "Minor", "Moderate", "Major", "Severe"];
  const cls = ["h-low", "h-med", "h-high", "h-vhigh", "h-crit"];
  // build heatmap: rows = likelihood 5..1 (top high), cols severity 1..5
  let cells = `<div class="hcorner"></div>` + sevLabels.map(s => `<div class="haxis">${s}</div>`).join("");
  for (let li = 4; li >= 0; li--) {
    cells += `<div class="haxis">L${li + 1}</div>`;
    for (let si = 0; si < 5; si++) {
      const score = (li + 1) * (si + 1);
      const lvl = score >= 15 ? 4 : score >= 10 ? 3 : score >= 5 ? 2 : score >= 3 ? 1 : 0;
      const cnt = PRA.heat[li][si];
      cells += `<div class="hcell ${cls[lvl]}"><div class="cnt">${cnt || ""}</div></div>`;
    }
  }
  const heatmap = `<div class="axis-label" style="margin-bottom:6px;text-align:center">Severity &rarr;</div>
    <div style="display:flex;gap:8px;align-items:center">
      <div class="axis-label" style="writing-mode:vertical-rl;transform:rotate(180deg)">Likelihood &rarr;</div>
      <div class="heatmap" style="flex:1">${cells}</div>
    </div>
    <div class="note">Cell value = number of open risks at that likelihood / severity combination.</div>`;

  const trnd = { up: chip("r", "Rising"), down: chip("g", "Falling"), flat: chip("n", "Stable") };
  const sevChip = { Critical: chip("r", "Critical"), High: chip("a", "High"), Medium: chip("b", "Medium"), Low: chip("g", "Low") };
  const rows = PRA.top.map(r => `<tr>
    <td class="strong">${r.id}</td><td>${r.title}</td><td>${r.cat}</td>
    <td>${sevChip[r.sev] || r.sev}</td><td class="num">${r.score}</td>
    <td>${chip(r.owner === "ICE" ? "b" : r.owner === "CryoSafe" ? "a" : "n", r.owner)}</td>
    <td>${trnd[r.trend]}</td><td>${r.status}</td></tr>`).join("");

  v.innerHTML = `
    ${kpiStrip(PRA.kpis)}
    <div class="grid g-2">
      <div>${card("Risk heatmap", "Open risks by likelihood and severity", heatmap)}</div>
      <div>${card("Open vs closed risks", "Monthly trend", canvas("c_pra_trend"))}</div>
    </div>
    ${card("Top risks", "Ranked by risk score", `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>ID</th><th>Risk</th><th>Category</th><th>Severity</th><th class="num">Score</th><th>Owner</th><th>Trend</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`, "ICE - Independent assurance")}
  `;
  mk("c_pra_trend", {
    type: "bar",
    data: { labels: PRA.trend.labels, datasets: [
      { type: "bar", label: "Opened", data: PRA.trend.opened, backgroundColor: C.amber, borderRadius: 3, order: 2 },
      { type: "bar", label: "Closed", data: PRA.trend.closed, backgroundColor: C.green, borderRadius: 3, order: 2 },
      { type: "line", label: "Total open", data: PRA.trend.open, borderColor: C.red, backgroundColor: C.red, tension: .3, pointRadius: 2, yAxisID: "y1", order: 1 },
    ]},
    options: { scales: { x: { grid: { display: false } }, y: { grid: { color: C.grid }, beginAtZero: true, title: { display: true, text: "Per month" } },
      y1: { position: "right", grid: { display: false }, beginAtZero: true, title: { display: true, text: "Total open" } } },
      plugins: { legend: { position: "bottom" } } },
  });
};

/* ---------------- Stage-Gate ---------------- */
RENDER.stagegate = function () {
  const v = el("view-stagegate");
  const gates = STAGEGATE.gates.map(g => `<div class="gate">
    <div class="dot ${g.state}">${g.state === "done" ? "&#10003;" : g.state === "active" ? "&#9679;" : ""}</div>
    <div class="gname">${g.name}</div><div class="gdate">${g.date}</div>
    <div class="gscore" style="color:${g.score >= 80 ? C.green : g.score >= 50 ? C.amber : C.red}">${g.score}%</div>
  </div>`).join("");
  const outChip = { Pass: chip("g", "Pass"), Conditional: chip("a", "Conditional"), "Action Required": chip("r", "Action Required") };
  const rows = STAGEGATE.reviews.map(r => `<tr>
    <td class="strong">${r.id}</td><td>${r.gate}</td><td>${r.type}</td><td>${r.date}</td>
    <td>${outChip[r.outcome] || r.outcome}</td><td class="num">${r.findings}</td></tr>`).join("");

  v.innerHTML = `
    ${kpiStrip(STAGEGATE.kpis)}
    ${card("Stage-gate timeline", "FEED to Operations", `<div class="gates">${gates}</div>
      <div class="callout">Currently in <b>Construction</b>, preparing for the <b>Commissioning</b> gate (74% ready). Operations Readiness Review pre-assessment flagged 8 actions.</div>`)}
    <div class="grid g-1-2">
      <div>${card("Gate readiness scoring", "Next gate readiness 74%", `<ul class="statlist">
        ${STAGEGATE.readinessDimensions.labels.map((l, i) => `<li><span class="k">${l}</span><span class="v" style="min-width:120px">${bar(STAGEGATE.readinessDimensions.scores[i])}</span></li>`).join("")}
      </ul>`)}</div>
      <div>${card("Readiness profile", "Assurance dimensions", canvas("c_sg_radar", "lg"))}</div>
    </div>
    ${card("Assurance reviews", "Independent reviews by ICE", `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>ID</th><th>Gate</th><th>Type</th><th>Date</th><th>Outcome</th><th class="num">Findings</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`, "ICE - Stage-gate assurance")}
  `;
  mk("c_sg_radar", {
    type: "radar",
    data: { labels: STAGEGATE.readinessDimensions.labels, datasets: [
      { label: "Readiness %", data: STAGEGATE.readinessDimensions.scores, borderColor: C.brand2, backgroundColor: "rgba(18,101,143,.18)", pointBackgroundColor: C.brand2 },
      { label: "Target", data: STAGEGATE.readinessDimensions.labels.map(() => 85), borderColor: C.amber, borderDash: [5, 4], pointRadius: 0, fill: false },
    ]},
    options: { scales: { r: { suggestedMin: 40, suggestedMax: 100, grid: { color: C.grid }, angleLines: { color: C.grid }, ticks: { backdropColor: "transparent" } } }, plugins: { legend: { position: "bottom" } } },
  });
};

/* ---------------- Completions ---------------- */
RENDER.completions = function () {
  const v = el("view-completions");
  const maxLen = 80;
  const gantt = COMPLETIONS.commSequence.map(s => {
    const left = (s.start / maxLen) * 100, width = (s.len / maxLen) * 100;
    return `<div class="gantt-row">
      <div class="gl">${s.sys}</div>
      <div class="gantt-track"><div class="gantt-bar ${s.rag}" style="left:${left}%;width:${width}%"><div class="fill" style="width:${s.pct}%"></div></div></div>
      <div class="pct" style="text-align:right;font-weight:700">${s.pct}%</div>
    </div>`;
  }).join("");

  v.innerHTML = `
    ${kpiStrip(COMPLETIONS.kpis)}
    <div class="grid g-2">
      <div>${card("Completion walkdown progress", "Systems through each stage (of 248)", canvas("c_comp_walk"))}</div>
      <div>${card("Punch list - Category A", "Raised vs cleared (cumulative)", canvas("c_comp_punch"))}</div>
    </div>
    ${card("Commissioning sequence status", "Indicative schedule and % complete by system", `<div class="gantt">${gantt}</div>
      <div class="note">Bars show planned commissioning windows; shaded fill indicates progress within each system.</div>`, "ICE - Completions management")}
    ${card("Completion by package", "% mechanically complete", canvas("c_comp_pkg", "sm"))}
  `;
  mk("c_comp_walk", {
    type: "bar",
    data: { labels: COMPLETIONS.walkdown.labels, datasets: [
      { label: "Complete", data: COMPLETIONS.walkdown.done, backgroundColor: C.teal, borderRadius: 4 },
      { label: "Outstanding", data: COMPLETIONS.walkdown.total.map((t, i) => t - COMPLETIONS.walkdown.done[i]), backgroundColor: "#dde6ee", borderRadius: 4 },
    ]},
    options: { indexAxis: "y", scales: { x: { stacked: true, grid: { color: C.grid } }, y: { stacked: true, grid: { display: false } } }, plugins: { legend: { position: "bottom" } } },
  });
  mk("c_comp_punch", {
    type: "line",
    data: { labels: COMPLETIONS.punchTrend.labels, datasets: [
      { label: "Raised (cum)", data: cum(COMPLETIONS.punchTrend.raisedA), borderColor: C.red, backgroundColor: "rgba(214,69,61,.10)", tension: .3, fill: true, pointRadius: 0 },
      { label: "Cleared (cum)", data: cum(COMPLETIONS.punchTrend.clearedA), borderColor: C.green, backgroundColor: "rgba(46,158,91,.10)", tension: .3, fill: true, pointRadius: 0 },
    ]},
    options: { scales: axisOpts(), plugins: { legend: { position: "bottom" } } },
  });
  mk("c_comp_pkg", {
    type: "bar",
    data: { labels: COMPLETIONS.byPackage.labels, datasets: [
      { label: "% complete", data: COMPLETIONS.byPackage.pct, backgroundColor: COMPLETIONS.byPackage.pct.map(p => p >= 65 ? C.green : p >= 40 ? C.amber : C.red), borderRadius: 4 },
    ]},
    options: { scales: { x: { grid: { display: false } }, y: { grid: { color: C.grid }, max: 100 } }, plugins: { legend: { display: false } } },
  });
};
function cum(arr) { let s = 0; return arr.map(x => (s += x)); }

/* ---------------- Handover ---------------- */
RENDER.handover = function () {
  const v = el("view-handover");
  const a = HANDOVER.acceptance;
  const rows = HANDOVER.bySystem.map(s => `<tr>
    <td class="strong">${s.sys}</td><td class="num">${s.total}</td><td class="num">${s.accepted}</td>
    <td>${chip(s.status, s.status === "g" ? "On Track" : s.status === "a" ? "Watch" : "At Risk")}</td>
    <td style="min-width:150px">${bar(s.dossier, s.status)}</td></tr>`).join("");

  v.innerHTML = `
    ${kpiStrip(HANDOVER.kpis)}
    <div class="grid g-2-1">
      <div>${card("Handover dossier completeness", "By document type", canvas("c_ho_dossier"))}</div>
      <div>${card("Operations acceptance", "Systems (of 248)", canvas("c_ho_accept", "sm") + `
        <ul class="donut-legend">
          <li><span class="sw" style="background:${C.green}"></span> Accepted <span class="v">${a.accepted}</span></li>
          <li><span class="sw" style="background:${C.amber}"></span> Conditional <span class="v">${a.conditional}</span></li>
          <li><span class="sw" style="background:${C.brand2}"></span> In progress <span class="v">${a.inProgress}</span></li>
          <li><span class="sw" style="background:#cdd8e1"></span> Not started <span class="v">${a.notStarted}</span></li>
        </ul>`)}</div>
    </div>
    ${card("Handover status by system group", "Acceptance and dossier readiness", `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>System group</th><th class="num">Systems</th><th class="num">Accepted</th><th>Status</th><th>Dossier completeness</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`, "ICE - Transition to operations")}
  `;
  mk("c_ho_dossier", {
    type: "bar",
    data: { labels: HANDOVER.dossier.labels, datasets: [
      { label: "Complete %", data: HANDOVER.dossier.pct, backgroundColor: HANDOVER.dossier.pct.map(p => p >= 75 ? C.green : p >= 55 ? C.amber : C.red), borderRadius: 4 },
    ]},
    options: { indexAxis: "y", scales: { x: { grid: { color: C.grid }, max: 100 }, y: { grid: { display: false } } }, plugins: { legend: { display: false } } },
  });
  mk("c_ho_accept", {
    type: "doughnut",
    data: { labels: ["Accepted", "Conditional", "In progress", "Not started"], datasets: [
      { data: [a.accepted, a.conditional, a.inProgress, a.notStarted], backgroundColor: [C.green, C.amber, C.brand2, "#cdd8e1"], borderWidth: 2, borderColor: "#fff" },
    ]},
    options: { cutout: "62%", plugins: { legend: { display: false } } },
  });
};

/* ---------------- Maintenance ---------------- */
RENDER.maint = function () {
  const v = el("view-maint");
  const ws = MAINT.woStatus;
  const rows = MAINT.byArea.map(a => `<tr>
    <td class="strong">${a.area}</td><td class="num">${a.open}</td><td class="num">${a.pmDue}</td>
    <td style="min-width:140px">${bar(a.comp, a.rag)}</td>
    <td>${chip(a.rag, a.rag === "g" ? "Good" : a.rag === "a" ? "Watch" : "Action")}</td></tr>`).join("");

  v.innerHTML = `
    ${kpiStrip(MAINT.kpis)}
    <div class="grid g-2-1">
      <div>${card("PM vs CM work orders", "Monthly volume", canvas("c_mt_pmcm"))}</div>
      <div>${card("Work order status", "Current", canvas("c_mt_status", "sm"))}</div>
    </div>
    <div class="grid g-2">
      <div>${card("Maintenance backlog", "Weeks of work outstanding", canvas("c_mt_backlog"))}</div>
      <div>${card("Reliability metrics", "Rolling", `<ul class="statlist">
        <li><span class="k">Mean time to repair (MTTR)</span><span class="v">6.4 hrs</span></li>
        <li><span class="k">Mean time between failures (MTBF)</span><span class="v">182 days</span></li>
        <li><span class="k">PM compliance (12-week)</span><span class="v">94%</span></li>
        <li><span class="k">Schedule attainment</span><span class="v">88%</span></li>
        <li><span class="k">Wrench time</span><span class="v">61%</span></li>
        <li><span class="k">Emergency work share</span><span class="v">7%</span></li>
      </ul>`)}</div>
    </div>
    ${card("Maintenance by area", "Open work orders and PM compliance", `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Area</th><th class="num">Open WOs</th><th class="num">PM due</th><th>PM compliance</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`, "CryoSafe - Maintenance execution")}
  `;
  mk("c_mt_pmcm", {
    type: "bar",
    data: { labels: MAINT.pmCm.labels, datasets: [
      { label: "Preventive (PM)", data: MAINT.pmCm.pm, backgroundColor: C.brand2, borderRadius: 3 },
      { label: "Corrective (CM)", data: MAINT.pmCm.cm, backgroundColor: C.amber, borderRadius: 3 },
    ]},
    options: { scales: axisOpts(true), plugins: { legend: { position: "bottom" } } },
  });
  mk("c_mt_status", {
    type: "doughnut",
    data: { labels: Object.keys(ws), datasets: [{ data: Object.values(ws), backgroundColor: [C.green, C.brand2, C.teal, C.steel, C.red], borderWidth: 2, borderColor: "#fff" }] },
    options: { cutout: "60%", plugins: { legend: { position: "right" } } },
  });
  mk("c_mt_backlog", {
    type: "line",
    data: { labels: MAINT.backlogTrend.labels, datasets: [
      { label: "Backlog (weeks)", data: MAINT.backlogTrend.weeks, borderColor: C.teal, backgroundColor: "rgba(15,138,156,.12)", tension: .3, fill: true, pointRadius: 2 },
      { label: "Target", data: MAINT.backlogTrend.weeks.map(() => 4.0), borderColor: C.amber, borderDash: [5, 4], pointRadius: 0, fill: false },
    ]},
    options: { scales: axisOpts(), plugins: { legend: { position: "bottom" } } },
  });
};

/* ---------------- Reliability ---------------- */
RENDER.reli = function () {
  const v = el("view-reli");
  const cr = RELI.criticality;
  const rows = RELI.badActors.map(b => `<tr>
    <td class="strong">${b.tag}</td>
    <td>${chip(b.crit === "Critical" ? "r" : b.crit === "High" ? "a" : "b", b.crit)}</td>
    <td style="min-width:120px">${bar(b.health, b.rag)}</td>
    <td class="num">${b.fails}</td><td>${b.action}</td></tr>`).join("");

  v.innerHTML = `
    ${kpiStrip(RELI.kpis)}
    <div class="grid g-2">
      <div>${card("Plant availability", "Rolling monthly vs target", canvas("c_rl_avail"))}</div>
      <div>${card("Equipment health by class", "Health index %", canvas("c_rl_health"))}</div>
    </div>
    <div class="grid g-1-2">
      <div>${card("Criticality ranking", "Tagged equipment", canvas("c_rl_crit", "sm") + `
        <ul class="donut-legend">
          <li><span class="sw" style="background:${C.red}"></span> Critical <span class="v">${cr.Critical}</span></li>
          <li><span class="sw" style="background:${C.amber}"></span> High <span class="v">${cr.High}</span></li>
          <li><span class="sw" style="background:${C.brand2}"></span> Medium <span class="v">${cr.Medium}</span></li>
          <li><span class="sw" style="background:#cdd8e1"></span> Low <span class="v">${cr.Low}</span></li>
        </ul>`)}</div>
      <div>${card("Bad-actor equipment", "Highest contributors to downtime", `<div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>Tag</th><th>Criticality</th><th>Health</th><th class="num">Failures (12mo)</th><th>Action</th></tr></thead>
        <tbody>${rows}</tbody></table></div>`)}</div>
    </div>
  `;
  mk("c_rl_avail", {
    type: "line",
    data: { labels: RELI.availability.labels, datasets: [
      { label: "Availability %", data: RELI.availability.avail, borderColor: C.green, backgroundColor: "rgba(46,158,91,.10)", tension: .3, fill: true, pointRadius: 2 },
      { label: "Target", data: RELI.availability.target, borderColor: C.amber, borderDash: [5, 4], pointRadius: 0, fill: false },
    ]},
    options: { scales: { x: { grid: { display: false } }, y: { grid: { color: C.grid }, min: 94, max: 100 } }, plugins: { legend: { position: "bottom" } } },
  });
  mk("c_rl_health", {
    type: "bar",
    data: { labels: RELI.healthByClass.labels, datasets: [
      { label: "Health index %", data: RELI.healthByClass.health, backgroundColor: RELI.healthByClass.health.map(p => p >= 90 ? C.green : p >= 80 ? C.amber : C.red), borderRadius: 4 },
    ]},
    options: { scales: { x: { grid: { display: false } }, y: { grid: { color: C.grid }, max: 100 } }, plugins: { legend: { display: false } } },
  });
  mk("c_rl_crit", {
    type: "doughnut",
    data: { labels: ["Critical", "High", "Medium", "Low"], datasets: [{ data: [cr.Critical, cr.High, cr.Medium, cr.Low], backgroundColor: [C.red, C.amber, C.brand2, "#cdd8e1"], borderWidth: 2, borderColor: "#fff" }] },
    options: { cutout: "62%", plugins: { legend: { display: false } } },
  });
};

/* ---------------- MOC ---------------- */
RENDER.moc = function () {
  const v = el("view-moc");
  const st = MOC.byStatus, ty = MOC.byType;
  const riskChip = { High: chip("r", "High"), Medium: chip("a", "Medium"), Low: chip("g", "Low") };
  const rows = MOC.register.map(m => `<tr>
    <td class="strong">${m.id}</td><td>${m.title}</td><td>${m.type}</td>
    <td>${chip("b", m.status)}</td><td class="num">${m.age}d</td><td>${riskChip[m.risk]}</td>
    <td>${chip(m.owner === "ICE" ? "b" : "a", m.owner)}</td></tr>`).join("");

  v.innerHTML = `
    ${kpiStrip(MOC.kpis)}
    <div class="callout">AquipCore already provides a production Management of Change module in service today. This view illustrates how that same capability extends across the LNG terminal lifecycle.</div>
    <div class="grid g-3" style="margin-top:16px">
      <div>${card("MOC by status", "Current register", canvas("c_moc_status", "sm"))}</div>
      <div>${card("MOC by type", "Current register", canvas("c_moc_type", "sm"))}</div>
      <div>${card("MOC ageing", "Days open", canvas("c_moc_age", "sm"))}</div>
    </div>
    ${card("MOC throughput", "Raised vs closed per month", canvas("c_moc_thru"))}
    ${card("MOC register", "Active changes", `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>ID</th><th>Title</th><th>Type</th><th>Status</th><th class="num">Age</th><th>Risk</th><th>Owner</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`, "CryoSafe - MOC governance")}
  `;
  mk("c_moc_status", {
    type: "doughnut",
    data: { labels: Object.keys(st), datasets: [{ data: Object.values(st), backgroundColor: PALETTE, borderWidth: 2, borderColor: "#fff" }] },
    options: { cutout: "58%", plugins: { legend: { position: "bottom" } } },
  });
  mk("c_moc_type", {
    type: "doughnut",
    data: { labels: Object.keys(ty), datasets: [{ data: Object.values(ty), backgroundColor: [C.amber, C.brand2, C.red, C.teal], borderWidth: 2, borderColor: "#fff" }] },
    options: { cutout: "58%", plugins: { legend: { position: "bottom" } } },
  });
  mk("c_moc_age", {
    type: "bar",
    data: { labels: MOC.ageing.labels, datasets: [{ label: "MOCs", data: MOC.ageing.count, backgroundColor: [C.green, C.green, C.amber, C.red, C.red], borderRadius: 4 }] },
    options: { scales: { x: { grid: { display: false } }, y: { grid: { color: C.grid } } }, plugins: { legend: { display: false } } },
  });
  mk("c_moc_thru", {
    type: "bar",
    data: { labels: MOC.throughput.labels, datasets: [
      { label: "Raised", data: MOC.throughput.raised, backgroundColor: C.amber, borderRadius: 3 },
      { label: "Closed", data: MOC.throughput.closed, backgroundColor: C.green, borderRadius: 3 },
    ]},
    options: { scales: axisOpts(), plugins: { legend: { position: "bottom" } } },
  });
};

/* ---------------- HSSE ---------------- */
RENDER.hsse = function () {
  const v = el("view-hsse");
  const ptw = HSSE.ptw;
  const er = HSSE.emergencyReadiness.map(e => `<li><span class="k">${e.item}</span><span>${chip(e.status, e.status === "g" ? "Ready" : "Action")}</span></li>`).join("");

  v.innerHTML = `
    ${kpiStrip(HSSE.kpis)}
    <div class="grid g-2">
      <div>${card("Safety performance trend", "TRIR and LTIFR (12-month rolling)", canvas("c_hs_trend"))}</div>
      <div>${card("Leading vs lagging indicators", "This month", canvas("c_hs_ll"))}</div>
    </div>
    <div class="grid g-1-2">
      <div>${card("Permits to work", "Current", canvas("c_hs_ptw", "sm") + `
        <ul class="donut-legend">
          <li><span class="sw" style="background:${C.brand2}"></span> Active <span class="v">${ptw.Active}</span></li>
          <li><span class="sw" style="background:${C.amber}"></span> Pending approval <span class="v">${ptw["Pending Approval"]}</span></li>
          <li><span class="sw" style="background:${C.steel}"></span> On hold <span class="v">${ptw["On Hold"]}</span></li>
          <li><span class="sw" style="background:${C.green}"></span> Closed today <span class="v">${ptw["Closed Today"]}</span></li>
        </ul>`)}</div>
      <div>${card("Emergency response readiness", "Preparedness checklist", `<ul class="statlist">${er}</ul>`)}</div>
    </div>
  `;
  mk("c_hs_trend", {
    type: "line",
    data: { labels: HSSE.safetyTrend.labels, datasets: [
      { label: "TRIR", data: HSSE.safetyTrend.trir, borderColor: C.brand2, backgroundColor: "rgba(18,101,143,.10)", tension: .3, fill: true, pointRadius: 2 },
      { label: "LTIFR", data: HSSE.safetyTrend.ltifr, borderColor: C.teal, tension: .3, pointRadius: 2, fill: false },
    ]},
    options: { scales: axisOpts(), plugins: { legend: { position: "bottom" } } },
  });
  mk("c_hs_ll", {
    type: "bar",
    data: { labels: HSSE.leadingLagging.labels, datasets: [
      { label: "Leading", data: HSSE.leadingLagging.leading, backgroundColor: C.green, borderRadius: 3 },
      { label: "Lagging", data: HSSE.leadingLagging.lagging, backgroundColor: C.amber, borderRadius: 3 },
    ]},
    options: { scales: { x: { grid: { display: false }, stacked: false }, y: { grid: { color: C.grid }, type: "logarithmic" } }, plugins: { legend: { position: "bottom" } } },
  });
  mk("c_hs_ptw", {
    type: "doughnut",
    data: { labels: ["Active", "Pending approval", "On hold", "Closed today"], datasets: [{ data: [ptw.Active, ptw["Pending Approval"], ptw["On Hold"], ptw["Closed Today"]], backgroundColor: [C.brand2, C.amber, C.steel, C.green], borderWidth: 2, borderColor: "#fff" }] },
    options: { cutout: "60%", plugins: { legend: { display: false } } },
  });
};

/* ---------------- Workforce ---------------- */
RENDER.workforce = function () {
  const v = el("view-workforce");
  const vz = WORKFORCE.visa;
  const rows = WORKFORCE.onboarding.map(o => `<tr>
    <td class="strong">${o.disc}</td><td class="num">${o.mob}</td><td class="num">${o.plan}</td>
    <td style="min-width:120px">${bar(Math.round(o.mob / o.plan * 100), o.rag)}</td>
    <td class="num">${o.induct}%</td><td class="num">${o.train}%</td>
    <td>${chip(o.rag, o.rag === "g" ? "On Track" : o.rag === "a" ? "Watch" : "Behind")}</td></tr>`).join("");

  v.innerHTML = `
    ${kpiStrip(WORKFORCE.kpis)}
    <div class="grid g-2-1">
      <div>${card("Mobilisation ramp-up curve", "Headcount plan vs actual", canvas("c_wf_ramp", "lg"))}</div>
      <div>${card("Visa / immigration status", "Workforce", canvas("c_wf_visa", "sm") + `
        <ul class="donut-legend">
          <li><span class="sw" style="background:${C.green}"></span> Approved <span class="v">${vz.Approved}</span></li>
          <li><span class="sw" style="background:${C.amber}"></span> In progress <span class="v">${vz["In Progress"]}</span></li>
          <li><span class="sw" style="background:${C.brand2}"></span> Submitted <span class="v">${vz.Submitted}</span></li>
          <li><span class="sw" style="background:#cdd8e1"></span> Not started <span class="v">${vz["Not Started"]}</span></li>
        </ul>`)}</div>
    </div>
    ${card("Headcount by discipline", "Mobilised vs planned", canvas("c_wf_disc"))}
    ${card("Onboarding and training compliance", "By discipline", `<div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Discipline</th><th class="num">Mobilised</th><th class="num">Plan</th><th>Mobilisation</th><th class="num">Induction</th><th class="num">Training</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody></table></div>`, "Brunel - Workforce and mobility")}
  `;
  mk("c_wf_ramp", {
    type: "line",
    data: { labels: WORKFORCE.rampUp.labels, datasets: [
      { label: "Plan", data: WORKFORCE.rampUp.plan, borderColor: C.steel, borderDash: [6, 4], tension: .3, pointRadius: 0, fill: false },
      { label: "Actual", data: WORKFORCE.rampUp.actual, borderColor: C.amber, backgroundColor: "rgba(242,169,0,.12)", tension: .3, fill: true, pointRadius: 2 },
    ]},
    options: { scales: axisOpts(), plugins: { legend: { position: "bottom" } } },
  });
  mk("c_wf_visa", {
    type: "doughnut",
    data: { labels: ["Approved", "In progress", "Submitted", "Not started"], datasets: [{ data: [vz.Approved, vz["In Progress"], vz.Submitted, vz["Not Started"]], backgroundColor: [C.green, C.amber, C.brand2, "#cdd8e1"], borderWidth: 2, borderColor: "#fff" }] },
    options: { cutout: "62%", plugins: { legend: { display: false } } },
  });
  mk("c_wf_disc", {
    type: "bar",
    data: { labels: WORKFORCE.byDiscipline.labels, datasets: [
      { label: "Planned", data: WORKFORCE.byDiscipline.planned, backgroundColor: C.steel, borderRadius: 3, barPercentage: .75 },
      { label: "Mobilised", data: WORKFORCE.byDiscipline.mobilised, backgroundColor: C.brand2, borderRadius: 3, barPercentage: .75 },
    ]},
    options: { scales: { x: { grid: { display: false } }, y: { grid: { color: C.grid } } }, plugins: { legend: { position: "bottom" } } },
  });
};

/* ===================================================================
   Navigation
   =================================================================== */
const rendered = {};
function show(view) {
  document.querySelectorAll(".view").forEach(s => s.classList.remove("active"));
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", a.dataset.view === view));
  const sec = el("view-" + view);
  if (sec) sec.classList.add("active");
  const m = META[view];
  if (m) {
    el("pageTitle").textContent = m.title;
    el("pageSub").innerHTML = m.sub;
    const oc = el("ownerChip");
    oc.textContent = m.owner;
    oc.className = "owner " + m.cls;
  }
  if (!rendered[view] && RENDER[view]) { RENDER[view](); rendered[view] = true; }
  window.scrollTo(0, 0);
}

document.querySelectorAll("#nav a").forEach(a => {
  a.addEventListener("click", () => show(a.dataset.view));
});

/* initial render */
show("exec");

/* expose for screenshot automation: render all views so canvases exist */
window.__renderAll = function () {
  Object.keys(RENDER).forEach(v => { if (!rendered[v]) { RENDER[v](); rendered[v] = true; } });
};
