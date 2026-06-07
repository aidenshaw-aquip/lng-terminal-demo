/* =====================================================================
   Demo data for a representative greenfield LNG import / regasification
   terminal programme. ALL figures are illustrative and internally
   consistent for demonstration only - NOT live operational data.
   Programme: "Northwind LNG Import & Regasification Terminal"
   ===================================================================== */

const PROGRAMME = {
  name: "Northwind LNG Import & Regasification Terminal",
  client: "Shell (prospective)",
  location: "North Sea coast (illustrative)",
  capacity: "8.0 MTPA send-out",
  storage: "2 x 180,000 m3 full-containment LNG tanks",
  berths: "2 jetties (LNG carrier + bunkering)",
  packages: 14,
  systems: 248,
  dataDate: "08 Jun 2026",
};

/* Common month axis used across trend charts */
const MONTHS = ["Sep 25","Oct 25","Nov 25","Dec 25","Jan 26","Feb 26","Mar 26","Apr 26","May 26","Jun 26"];

/* ---------------- Executive Dashboard ---------------- */
const EXEC = {
  kpis: [
    { label: "Programme Complete", value: "62.4", unit: "%", rag: "amber", delta: "+3.1 pts vs last month", dir: "up" },
    { label: "Schedule Performance (SPI)", value: "0.96", unit: "", rag: "amber", delta: "11 days behind baseline", dir: "down" },
    { label: "Cost Performance (CPI)", value: "1.02", unit: "", rag: "green", delta: "Under budget", dir: "up" },
    { label: "Open Risks (High/Crit)", value: "9", unit: "", rag: "red", delta: "+2 this month", dir: "down" },
    { label: "Commissioning Complete", value: "28.0", unit: "%", rag: "amber", delta: "+6.0 pts", dir: "up" },
    { label: "TRIR (12-mo)", value: "0.34", unit: "", rag: "green", delta: "Below target 0.50", dir: "up" },
    { label: "Workforce Mobilised", value: "1,184", unit: "", rag: "amber", delta: "of 1,420 planned", dir: "up" },
    { label: "Asset Integrity Health", value: "91", unit: "%", rag: "green", delta: "Stable", dir: "flat" },
  ],
  progressByPhase: {
    labels: ["Engineering", "Procurement", "Construction", "Completions", "Commissioning", "Start-up Readiness"],
    plan:   [100, 96, 78, 41, 30, 12],
    actual: [100, 94, 71, 34, 28, 9],
  },
  sCurve: {
    labels: MONTHS,
    plan:    [38, 43, 47, 51, 54, 57, 59, 62, 64, 65.5],
    earned:  [37, 41, 45, 49, 52, 54.5, 56.5, 59, 60.8, 62.4],
  },
  packageStatus: [
    { pkg: "P01 Marine & Jetties", pct: 84, rag: "g", phase: "Construction" },
    { pkg: "P02 LNG Storage Tanks", pct: 73, rag: "a", phase: "Construction" },
    { pkg: "P03 Regasification", pct: 58, rag: "a", phase: "Construction" },
    { pkg: "P04 Send-out & Metering", pct: 49, rag: "a", phase: "Construction" },
    { pkg: "P05 BOG & Recondenser", pct: 61, rag: "g", phase: "Construction" },
    { pkg: "P06 Flare & Relief", pct: 67, rag: "g", phase: "Completions" },
    { pkg: "P07 Power & Substations", pct: 55, rag: "a", phase: "Construction" },
    { pkg: "P08 Control & ICSS", pct: 44, rag: "r", phase: "Construction" },
    { pkg: "P09 Utilities & Nitrogen", pct: 70, rag: "g", phase: "Completions" },
    { pkg: "P10 Firewater & F&G", pct: 52, rag: "a", phase: "Construction" },
    { pkg: "P11 Buildings & Infra", pct: 88, rag: "g", phase: "Completions" },
    { pkg: "P12 Telecoms & Security", pct: 63, rag: "g", phase: "Construction" },
    { pkg: "P13 Interconnects", pct: 39, rag: "r", phase: "Construction" },
    { pkg: "P14 Tie-in to Grid", pct: 22, rag: "r", phase: "Engineering" },
  ],
  ragSummary: { schedule: "a", cost: "g", quality: "g", hsse: "g", readiness: "a", risk: "r" },
};

/* ---------------- Project Risk Assurance (PRA) - ICE ---------------- */
const PRA = {
  kpis: [
    { label: "Open Risks", value: "47", rag: "amber" },
    { label: "Critical / High", value: "9", rag: "red" },
    { label: "Closed (90d)", value: "23", rag: "green" },
    { label: "Overdue Actions", value: "6", rag: "red" },
    { label: "Assurance Reviews YTD", value: "12", rag: "teal" },
  ],
  // heatmap[likelihood 1..5][severity 1..5] counts
  heat: [
    [1, 2, 1, 0, 0],
    [2, 4, 3, 1, 0],
    [1, 5, 4, 2, 1],
    [0, 3, 4, 3, 1],
    [0, 1, 2, 2, 1],
  ],
  trend: {
    labels: MONTHS,
    opened: [6, 5, 7, 4, 8, 6, 5, 7, 6, 5],
    closed: [3, 4, 5, 6, 4, 7, 6, 5, 8, 7],
    open:   [38, 39, 41, 39, 43, 42, 41, 43, 41, 47],
  },
  top: [
    { id: "R-118", title: "ICSS factory acceptance slippage (P08)", cat: "Schedule", sev: "Critical", lik: "High", score: 20, owner: "ICE", trend: "up", status: "Mitigating" },
    { id: "R-094", title: "Tank hydrotest water supply permit (P02)", cat: "Regulatory", sev: "High", lik: "High", score: 16, owner: "ICE", trend: "flat", status: "Mitigating" },
    { id: "R-131", title: "Grid tie-in interface design freeze (P14)", cat: "Technical", sev: "High", lik: "Medium", score: 12, owner: "CryoSafe", trend: "up", status: "Open" },
    { id: "R-076", title: "Specialist commissioning labour availability", cat: "Resource", sev: "High", lik: "Medium", score: 12, owner: "Brunel", trend: "down", status: "Mitigating" },
    { id: "R-102", title: "Cryogenic valve long-lead delivery (P03)", cat: "Supply Chain", sev: "High", lik: "Medium", score: 12, owner: "CryoSafe", trend: "flat", status: "Mitigating" },
    { id: "R-088", title: "Marine weather window for jetty topsides", cat: "Schedule", sev: "Medium", lik: "High", score: 12, owner: "CryoSafe", trend: "down", status: "Mitigating" },
    { id: "R-145", title: "Handover dossier data quality gaps", cat: "Readiness", sev: "Medium", lik: "High", score: 12, owner: "ICE", trend: "up", status: "Open" },
    { id: "R-061", title: "F&G cause-and-effect validation backlog", cat: "Safety", sev: "High", lik: "Low", score: 8, owner: "ICE", trend: "flat", status: "Mitigating" },
  ],
};

/* ---------------- Stage-Gate Readiness - ICE ---------------- */
const STAGEGATE = {
  kpis: [
    { label: "Current Stage", value: "Construction", rag: "amber" },
    { label: "Gates Passed", value: "3 / 6", rag: "teal" },
    { label: "Next Gate Readiness", value: "74%", rag: "amber" },
    { label: "Assurance Findings Open", value: "11", rag: "amber" },
  ],
  gates: [
    { name: "FEED", date: "Q2 2024", state: "done", score: 100 },
    { name: "FID", date: "Q4 2024", state: "done", score: 100 },
    { name: "Construction", date: "Q2 2025", state: "done", score: 100 },
    { name: "Commissioning", date: "Q1 2027", state: "active", score: 74 },
    { name: "Start-up", date: "Q3 2027", state: "future", score: 31 },
    { name: "Operations", date: "Q4 2027", state: "future", score: 12 },
  ],
  readinessDimensions: {
    labels: ["Engineering", "Construction", "Completions", "Commissioning Plan", "Operations Readiness", "HSSE Case", "Assurance"],
    scores: [96, 82, 71, 78, 58, 88, 74],
  },
  reviews: [
    { id: "AR-09", gate: "Commissioning", type: "Readiness Review", date: "22 May 2026", outcome: "Conditional", findings: 5, owner: "ICE" },
    { id: "AR-08", gate: "Commissioning", type: "Cold Eyes Review", date: "30 Apr 2026", outcome: "Pass", findings: 2, owner: "ICE" },
    { id: "AR-07", gate: "Construction", type: "Stage-Gate Audit", date: "18 Mar 2026", outcome: "Pass", findings: 3, owner: "ICE" },
    { id: "AR-06", gate: "Operations", type: "ORR Pre-assessment", date: "27 Feb 2026", outcome: "Action Required", findings: 8, owner: "ICE" },
    { id: "AR-05", gate: "Commissioning", type: "Interface Assurance", date: "21 Jan 2026", outcome: "Pass", findings: 1, owner: "ICE" },
  ],
};

/* ---------------- Completions & Commissioning - ICE ---------------- */
const COMPLETIONS = {
  kpis: [
    { label: "Systems Defined", value: "248", rag: "teal" },
    { label: "Mechanically Complete", value: "61%", rag: "amber" },
    { label: "Walkdowns Done", value: "184", rag: "amber" },
    { label: "Punch A Open", value: "342", rag: "red" },
    { label: "Punch B Open", value: "1,107", rag: "amber" },
  ],
  walkdown: {
    labels: ["Mech Complete", "Walkdown", "Pre-Comm", "Comm", "Ready for Start-up"],
    done:    [151, 184, 96, 69, 22],
    total:   [248, 248, 248, 248, 248],
  },
  punchTrend: {
    labels: MONTHS,
    raisedA: [40, 55, 62, 71, 88, 96, 102, 110, 96, 84],
    clearedA: [12, 28, 41, 52, 60, 74, 88, 95, 104, 110],
  },
  commSequence: [
    { sys: "Utilities & Nitrogen (P09)", start: 5, len: 22, pct: 88, rag: "g" },
    { sys: "Firewater & F&G (P10)", start: 12, len: 26, pct: 64, rag: "a" },
    { sys: "Power & Substations (P07)", start: 18, len: 24, pct: 71, rag: "g" },
    { sys: "Control & ICSS (P08)", start: 24, len: 30, pct: 38, rag: "r" },
    { sys: "BOG & Recondenser (P05)", start: 34, len: 22, pct: 41, rag: "a" },
    { sys: "Regasification (P03)", start: 40, len: 28, pct: 30, rag: "a" },
    { sys: "Send-out & Metering (P04)", start: 52, len: 22, pct: 18, rag: "r" },
    { sys: "Marine & Jetties (P01)", start: 30, len: 26, pct: 56, rag: "a" },
  ],
  byPackage: {
    labels: ["P01","P02","P03","P04","P05","P06","P07","P08","P09","P10"],
    pct:    [62, 51, 30, 18, 41, 67, 71, 38, 88, 64],
  },
};

/* ---------------- Asset Handover / Transition - ICE ---------------- */
const HANDOVER = {
  kpis: [
    { label: "Systems in Scope", value: "248", rag: "teal" },
    { label: "Accepted by Ops", value: "34%", rag: "amber" },
    { label: "Dossier Completeness", value: "67%", rag: "amber" },
    { label: "Outstanding Items", value: "893", rag: "red" },
  ],
  dossier: {
    labels: ["As-builts", "Data sheets", "Test records", "Cert. & calibration", "O&M manuals", "Spares & BOM", "Training records"],
    pct:    [78, 84, 62, 71, 55, 48, 60],
  },
  acceptance: { accepted: 84, conditional: 41, inProgress: 73, notStarted: 50 }, // of 248
  bySystem: [
    { sys: "Marine systems", total: 28, accepted: 14, dossier: 72, status: "a" },
    { sys: "Storage & containment", total: 22, accepted: 6, dossier: 64, status: "a" },
    { sys: "Regasification trains", total: 31, accepted: 4, dossier: 51, status: "r" },
    { sys: "Send-out & metering", total: 19, accepted: 2, dossier: 44, status: "r" },
    { sys: "Utilities", total: 34, accepted: 21, dossier: 81, status: "g" },
    { sys: "Power distribution", total: 26, accepted: 12, dossier: 69, status: "a" },
    { sys: "Safety systems (F&G)", total: 24, accepted: 8, dossier: 58, status: "a" },
    { sys: "Buildings & infra", total: 30, accepted: 17, dossier: 86, status: "g" },
  ],
};

/* ---------------- Maintenance PM/CM - CryoSafe ---------------- */
const MAINT = {
  kpis: [
    { label: "PM Compliance", value: "94%", rag: "green" },
    { label: "Open Work Orders", value: "612", rag: "amber" },
    { label: "Backlog (weeks)", value: "3.8", rag: "amber" },
    { label: "MTTR (hrs)", value: "6.4", rag: "green" },
    { label: "MTBF (days)", value: "182", rag: "green" },
  ],
  woStatus: { Completed: 1842, "In Progress": 268, Planned: 214, "On Hold": 76, Overdue: 54 },
  pmCm: {
    labels: MONTHS,
    pm: [220, 235, 228, 244, 251, 248, 262, 258, 271, 266],
    cm: [88, 96, 102, 84, 110, 97, 91, 103, 88, 82],
  },
  backlogTrend: {
    labels: MONTHS,
    weeks: [5.2, 4.9, 4.6, 4.7, 4.3, 4.1, 4.4, 4.0, 3.9, 3.8],
  },
  byArea: [
    { area: "Regasification", open: 142, pmDue: 38, comp: 92, rag: "g" },
    { area: "Marine & jetties", open: 96, pmDue: 22, comp: 95, rag: "g" },
    { area: "Storage & BOG", open: 88, pmDue: 19, comp: 96, rag: "g" },
    { area: "Power & electrical", open: 110, pmDue: 41, comp: 89, rag: "a" },
    { area: "Utilities", open: 74, pmDue: 12, comp: 97, rag: "g" },
    { area: "Safety systems", open: 102, pmDue: 28, comp: 91, rag: "a" },
  ],
};

/* ---------------- Reliability & Asset Integrity - CryoSafe ---------------- */
const RELI = {
  kpis: [
    { label: "Asset Health Index", value: "91%", rag: "green" },
    { label: "Availability (rolling)", value: "97.8%", rag: "green" },
    { label: "Bad Actors", value: "7", rag: "amber" },
    { label: "Inspections Due (30d)", value: "23", rag: "amber" },
    { label: "Integrity Anomalies", value: "12", rag: "amber" },
  ],
  availability: {
    labels: MONTHS,
    avail: [96.1, 96.4, 96.0, 97.0, 97.2, 97.1, 97.5, 97.6, 97.7, 97.8],
    target: [97, 97, 97, 97, 97, 97, 97, 97, 97, 97],
  },
  healthByClass: {
    labels: ["Cryo pumps", "Compressors", "Heat exchangers", "Valves (cryo)", "Instrumentation", "Electrical", "Structural"],
    health: [86, 82, 93, 88, 95, 92, 97],
  },
  criticality: { Critical: 38, High: 96, Medium: 184, Low: 322 },
  badActors: [
    { tag: "P-3102 BOG Compressor A", crit: "Critical", health: 64, fails: 5, action: "Vibration root-cause underway", rag: "r" },
    { tag: "G-3201 Send-out Pump 2", crit: "Critical", health: 71, fails: 4, action: "Seal upgrade scheduled", rag: "a" },
    { tag: "E-2204 HV Transformer B", crit: "High", health: 73, fails: 3, action: "Oil DGA monitoring", rag: "a" },
    { tag: "V-3310 Cryo Control Valve", crit: "High", health: 69, fails: 4, action: "Actuator replacement", rag: "a" },
    { tag: "K-3105 Recondenser Fan", crit: "Medium", health: 76, fails: 3, action: "Bearing watch", rag: "a" },
    { tag: "P-1102 Firewater Pump A", crit: "High", health: 78, fails: 3, action: "Driver overhaul planned", rag: "a" },
    { tag: "I-4180 Metering Skid Tx", crit: "Medium", health: 80, fails: 2, action: "Calibration drift review", rag: "a" },
  ],
};

/* ---------------- Management of Change (MOC) - CryoSafe ---------------- */
const MOC = {
  kpis: [
    { label: "Open MOCs", value: "58", rag: "amber" },
    { label: "Awaiting Approval", value: "14", rag: "amber" },
    { label: "Overdue", value: "5", rag: "red" },
    { label: "Closed YTD", value: "126", rag: "green" },
    { label: "Avg Cycle (days)", value: "21", rag: "teal" },
  ],
  byStatus: { Draft: 12, "Under Review": 19, Approved: 13, Implementing: 9, "Closed-out Pending": 5 },
  byType: { Temporary: 17, Permanent: 28, Emergency: 6, "Like-for-like": 7 },
  ageing: { labels: ["0-15d","16-30d","31-60d","61-90d","90d+"], count: [22, 16, 11, 6, 3] },
  throughput: {
    labels: MONTHS,
    raised: [14, 18, 16, 12, 20, 17, 15, 19, 16, 14],
    closed: [10, 15, 14, 16, 13, 18, 17, 15, 20, 18],
  },
  register: [
    { id: "MOC-0421", title: "Recondenser control loop retune", type: "Permanent", status: "Under Review", age: 18, risk: "Medium", owner: "CryoSafe" },
    { id: "MOC-0418", title: "Temporary N2 supply for purge", type: "Temporary", status: "Approved", age: 9, risk: "Low", owner: "CryoSafe" },
    { id: "MOC-0410", title: "F&G voting logic amendment", type: "Permanent", status: "Implementing", age: 34, risk: "High", owner: "ICE" },
    { id: "MOC-0405", title: "Cryo valve vendor substitution", type: "Like-for-like", status: "Under Review", age: 27, risk: "Medium", owner: "CryoSafe" },
    { id: "MOC-0398", title: "Emergency flare KO drum bypass", type: "Emergency", status: "Closed-out Pending", age: 6, risk: "High", owner: "CryoSafe" },
    { id: "MOC-0391", title: "Jetty mooring load reassessment", type: "Permanent", status: "Under Review", age: 41, risk: "High", owner: "CryoSafe" },
  ],
};

/* ---------------- HSSE - CryoSafe ---------------- */
const HSSE = {
  kpis: [
    { label: "TRIR (12-mo)", value: "0.34", rag: "green" },
    { label: "LTIFR (12-mo)", value: "0.11", rag: "green" },
    { label: "Open PTW", value: "47", rag: "amber" },
    { label: "Observations (mo)", value: "312", rag: "green" },
    { label: "Days Since LTI", value: "138", rag: "green" },
  ],
  safetyTrend: {
    labels: MONTHS,
    trir: [0.52, 0.49, 0.46, 0.44, 0.41, 0.40, 0.38, 0.37, 0.35, 0.34],
    ltifr: [0.21, 0.19, 0.18, 0.16, 0.15, 0.14, 0.13, 0.12, 0.12, 0.11],
  },
  leadingLagging: {
    labels: ["Observations", "Inspections", "Drills", "Toolbox Talks", "Audits", "Near Misses", "First Aid", "Recordables"],
    leading: [312, 88, 14, 420, 11, 0, 0, 0],
    lagging: [0, 0, 0, 0, 0, 38, 9, 2],
  },
  ptw: { Active: 47, "Pending Approval": 12, "On Hold": 5, "Closed Today": 33 },
  emergencyReadiness: [
    { item: "Emergency Response Plan current", status: "g" },
    { item: "Muster drills (last 90d)", status: "g" },
    { item: "Fire & rescue team coverage", status: "g" },
    { item: "Spill response equipment", status: "a" },
    { item: "Medical / medevac arrangements", status: "g" },
    { item: "ICSS emergency shutdown tested", status: "a" },
  ],
};

/* ---------------- Workforce Mobilisation - Brunel ---------------- */
const WORKFORCE = {
  kpis: [
    { label: "Mobilised", value: "1,184", rag: "amber" },
    { label: "Plan", value: "1,420", rag: "teal" },
    { label: "Visa Approved", value: "92%", rag: "green" },
    { label: "Onboarding Compliant", value: "88%", rag: "amber" },
    { label: "Open Requisitions", value: "236", rag: "amber" },
  ],
  rampUp: {
    labels: MONTHS,
    plan:   [620, 720, 830, 940, 1040, 1150, 1240, 1320, 1380, 1420],
    actual: [600, 690, 800, 890, 980, 1060, 1120, 1150, 1170, 1184],
  },
  byDiscipline: {
    labels: ["Mechanical", "E&I", "Civil/Structural", "Commissioning", "Operations", "HSSE", "Project Services"],
    mobilised: [286, 244, 198, 142, 118, 96, 100],
    planned:   [320, 290, 210, 190, 160, 110, 140],
  },
  visa: { Approved: 1089, "In Progress": 142, Submitted: 118, "Not Started": 71 },
  onboarding: [
    { disc: "Mechanical", mob: 286, plan: 320, induct: 94, train: 89, rag: "g" },
    { disc: "E&I", mob: 244, plan: 290, induct: 91, train: 84, rag: "a" },
    { disc: "Civil/Structural", mob: 198, plan: 210, induct: 96, train: 92, rag: "g" },
    { disc: "Commissioning", mob: 142, plan: 190, induct: 88, train: 79, rag: "a" },
    { disc: "Operations", mob: 118, plan: 160, induct: 82, train: 71, rag: "r" },
    { disc: "HSSE", mob: 96, plan: 110, induct: 98, train: 95, rag: "g" },
    { disc: "Project Services", mob: 100, plan: 140, induct: 90, train: 86, rag: "a" },
  ],
};
