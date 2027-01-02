import { execFileSync } from "node:child_process";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { loadDashboardSeeds, loadDashboardSeedsFromSource } from "../server/lib/dashboard-data.mjs";
import { normalizePortfolio } from "../server/lib/portfolio-normalize.mjs";
import {
  formatEditionLabel,
  MONTH_NAMES,
  preparedLabelForEdition,
  readLatestChangelogEntry
} from "./lib/morning-briefing-release.mjs";

const editionBlueprints = [
  {
    id: "2026-06-15",
    mode: "git",
    ref: "79f77f1",
    summary: "Morning briefing mode launched with the first watchlist-and-systems expansion, giving the dashboard a plain-language front page and explicit room for nonconforming oncology signals.",
    provenance: "Seeded from the 15 June 2026 briefing-era git commit.",
    headlines: [
      {
        tag: "New briefing surface",
        title: "Morning briefing becomes the front door",
        summary: "The dashboard shifted from a static review page to a decision-first morning briefing that routes users into the underlying dossiers."
      },
      {
        tag: "Watchlist expansion",
        title: "Screening, de-escalation and workforce signals gain a home",
        summary: "OPTIMA, Galleri, bladder-preservation, and oncology workforce warnings were retained as explicit system-level records rather than being forced into treatment cards."
      },
      {
        tag: "Why it matters",
        title: "Non-drug developments now stay visible",
        summary: "The dashboard began preserving cautionary and operational oncology developments that shape care even when they are not treatment approvals."
      }
    ]
  },
  {
    id: "2026-06-25",
    mode: "derived-current",
    transform: "removeTregzi",
    summary: "The late-June edition captured two breast-cancer regulatory upgrades: a new palbociclib maintenance dossier and the FDA approval of ASCENT-04 / KEYNOTE-D19.",
    provenance: "Derived from the current working tree with the July 2026 Tregzi addition removed to recreate the 25 June 2026 dashboard state.",
    headlines: [
      {
        tag: "New FDA dossier",
        title: "Palbociclib HER2 maintenance enters the tracker",
        summary: "The dashboard added a dedicated PATINA-driven treatment record for the 24 June 2026 FDA maintenance approval in HR-positive, HER2-positive advanced breast cancer."
      },
      {
        tag: "Follow-up becomes approval",
        title: "ASCENT-04 completes the conference-to-label path",
        summary: "Sacituzumab govitecan plus pembrolizumab moved from ASCO evidence to FDA-approved first-line TNBC therapy."
      },
      {
        tag: "Search upgrade",
        title: "Brand-name search now resolves newer dossiers",
        summary: "Portfolio aliasing was expanded so users could find the new palbociclib entry through the `Ibrance` brand name."
      }
    ]
  },
  {
    id: "2026-06-30",
    mode: "derived-current",
    transform: "removeTregzi",
    summary: "The edition highlights the FDA-approved first-line ASCENT-04 / KEYNOTE-D19 regimen alongside oncology workforce and screening caution signals.",
    provenance: "Derived from the current working tree with the July 2026 Tregzi addition removed to recreate the 30 June 2026 no-change review edition.",
    headlines: [
      {
        tag: "FDA-approved first-line TNBC regimen",
        title: "ASCENT-04 / KEYNOTE-D19",
        summary: "Sacituzumab govitecan plus pembrolizumab established an FDA-approved first-line option for PD-L1-positive advanced triple-negative breast cancer."
      },
      {
        tag: "Systems and screening context",
        title: "Workforce capacity and screening evidence",
        summary: "Global workforce constraints and negative multi-cancer screening evidence frame how quickly new oncology interventions can be adopted responsibly."
      }
    ]
  }
];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function monthKeyFromEditionId(editionId) {
  return editionId.slice(0, 7);
}

function monthLabel(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

function loadSeedsFromGitRef(rootDir, ref) {
  const source = execFileSync("git", ["show", `${ref}:app.js`], {
    cwd: rootDir,
    encoding: "utf8"
  });
  return loadDashboardSeedsFromSource(source, `git:${ref}:app.js`);
}

function applyTransform(seeds, transform) {
  const next = clone(seeds);
  if (transform === "removeTregzi") {
    next.treatments = next.treatments.filter(item => item.id !== "tregzi");
    next.watchlistSignals = next.watchlistSignals.filter(item => item.id !== "rp1-adcom");
  }
  return next;
}

function newestApproval(seeds) {
  const treatmentApproval = seeds.treatments
    .filter(item => item.eventDate)
    .map(item => ({
      route: { view: "treatments", kind: "detail", targetId: item.id },
      title: item.name,
      subtitle: item.launch,
      date: Date.parse(item.eventDate) || 0
    }))
    .sort((a, b) => b.date - a.date)[0];

  const followupApproval = seeds.asco2025Followup
    .filter(item => item.status === "approved")
    .map(item => {
      const parsed = item.currentMilestone.split("·").pop()?.trim() || "";
      return {
        route: { view: "followup", kind: "followup", targetId: item.id },
        title: item.program,
        subtitle: item.currentMilestone,
        date: Date.parse(parsed) || 0
      };
    })
    .sort((a, b) => b.date - a.date)[0];

  return [treatmentApproval, followupApproval].filter(Boolean).sort((a, b) => b.date - a.date)[0] || null;
}

function defaultHeadlinesForEdition(seeds) {
  const approval = newestApproval(seeds);
  const latestWatchlist = [...seeds.watchlistSignals]
    .filter(item => item.date)
    .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0))[0];
  const watchlistIsNewest = latestWatchlist
    && (Date.parse(latestWatchlist.date) || 0) > (approval?.date || 0);
  const topTreatment = [...seeds.treatments]
    .sort((a, b) => (b.impactScore + b.maturity) - (a.impactScore + a.maturity))[0];
  const caution = seeds.watchlistSignals.find(item => item.status === "negative") || seeds.watchlistSignals[0];

  return [
    watchlistIsNewest ? {
      tag: latestWatchlist.statusLabel,
      title: latestWatchlist.title,
      summary: latestWatchlist.whyMatters
    } : null,
    approval ? {
      tag: "Latest verified approval",
      title: approval.title,
      summary: approval.subtitle
    } : null,
    topTreatment ? {
      tag: "Highest-impact treatment pool",
      title: topTreatment.name,
      summary: topTreatment.benefit
    } : null,
    caution ? {
      tag: caution.statusLabel,
      title: caution.title,
      summary: caution.whyMatters
    } : null
  ].filter(Boolean);
}

function isOperationalHeadline(headline) {
  const copy = [headline?.tag, headline?.title, headline?.summary].filter(Boolean).join(" ");
  return /no new material|no new oncology development|verified hold|retains the prior verified|keeps the prior verified|cleared the bar/i.test(copy);
}

function readerFacingSummary(seeds, headlines = defaultHeadlinesForEdition(seeds)) {
  const watchlistLead = seeds.watchlistSignals.find(item => item.title === headlines[0]?.title);
  if (watchlistLead?.whyMatters) return watchlistLead.whyMatters;

  const approval = newestApproval(seeds);
  if (approval?.route?.kind === "detail") {
    const treatment = seeds.treatments.find(item => item.id === approval.route.targetId);
    if (treatment?.benefit) return treatment.benefit;
  }

  return headlines[0]?.summary
    || "The current briefing prioritizes the latest verified oncology evidence, access implications, and decision-relevant caution signals.";
}

function sanitizeSnapshotForReaders(snapshot) {
  const readerHeadlines = (snapshot.headlines || []).filter(headline => !isOperationalHeadline(headline));
  const summaryIsOperational = isOperationalHeadline({ summary: snapshot.summary });
  const readerSummary = summaryIsOperational
    ? readerHeadlines[0]?.summary
      || snapshot.spotlight?.[0]?.subtitle
      || "Explore this edition's verified oncology portfolio, evidence context, access implications, and caution signals."
    : snapshot.summary;

  return {
    ...snapshot,
    summary: readerSummary,
    headlines: readerHeadlines
  };
}

function spotlightCards(seeds) {
  const items = [];
  const approval = newestApproval(seeds);
  if (approval) items.push(approval);

  const treatmentLead = [...seeds.treatments]
    .sort((a, b) => (b.impactScore + b.maturity) - (a.impactScore + a.maturity))[0];
  if (treatmentLead) {
    items.push({
      route: { view: "treatments", kind: "detail", targetId: treatmentLead.id },
      title: treatmentLead.name,
      subtitle: `${treatmentLead.phase} · ${treatmentLead.indiaLabel}`,
      date: 0
    });
  }

  const followupLead = seeds.asco2025Followup.find(item => item.status === "approved") || seeds.asco2025Followup[0];
  if (followupLead) {
    items.push({
      route: { view: "followup", kind: "followup", targetId: followupLead.id },
      title: followupLead.program,
      subtitle: followupLead.currentMilestone,
      date: 0
    });
  }

  const watchLead = seeds.watchlistSignals.find(item => item.status === "systems")
    || seeds.watchlistSignals.find(item => item.status === "negative")
    || seeds.watchlistSignals[0];
  if (watchLead) {
    items.push({
      route: { view: "watchlist", kind: "watchlist", targetId: watchLead.id },
      title: watchLead.title,
      subtitle: watchLead.statusLabel,
      date: 0
    });
  }

  return items
    .filter((item, index, list) => list.findIndex(candidate => candidate.title === item.title) === index)
    .slice(0, 4);
}

function buildEditionSnapshot({ id, seeds, summary, provenance, headlines }) {
  const entries = normalizePortfolio(seeds);
  const approvals = seeds.asco2025Followup.filter(item => item.status === "approved").length;
  const indiaMarketed = seeds.treatments.filter(item => item.indiaStatus === "available").length;

  return {
    id,
    editionLabel: formatEditionLabel(id),
    preparedLabel: preparedLabelForEdition(id),
    monthKey: monthKeyFromEditionId(id),
    monthLabel: monthLabel(monthKeyFromEditionId(id)),
    summary,
    provenance,
    metrics: {
      insights: 4,
      treatments: seeds.treatments.length,
      followupApprovals: approvals,
      indiaMarketed,
      watchlistSignals: seeds.watchlistSignals.length,
      verifiedRecords: entries.length
    },
    headlines: headlines?.length ? headlines : defaultHeadlinesForEdition(seeds),
    spotlight: spotlightCards(seeds),
    sourceCount: entries.length,
    routeSummary: {
      approval: newestApproval(seeds)
    }
  };
}

async function loadExistingEditionSnapshots(rootDir) {
  const editionsDir = path.join(rootDir, "data", "editions");
  let files = [];
  try {
    files = await readdir(editionsDir);
  } catch {
    return [];
  }

  const snapshots = [];
  for (const file of files) {
    if (!file.endsWith(".json") || file === "index.json") continue;
    const filePath = path.join(editionsDir, file);
    try {
      const snapshot = JSON.parse(await readFile(filePath, "utf8"));
      if (snapshot?.id) {
        snapshots.push(sanitizeSnapshotForReaders({
          ...snapshot,
          preparedLabel: preparedLabelForEdition(snapshot.id)
        }));
      }
    } catch {
      // Ignore malformed historical snapshots and rebuild what this run owns.
    }
  }

  return snapshots;
}

function editionCard(snapshot) {
  return {
    id: snapshot.id,
    editionLabel: snapshot.editionLabel,
    preparedLabel: snapshot.preparedLabel,
    monthKey: snapshot.monthKey,
    monthLabel: snapshot.monthLabel,
    summary: snapshot.summary,
    file: `/data/editions/${snapshot.id}.json`,
    metrics: snapshot.metrics
  };
}

export async function buildDashboardEditions(rootDir) {
  const changelogEntry = await readLatestChangelogEntry(rootDir);
  const currentEditionId = changelogEntry.date;
  const currentSeeds = await loadDashboardSeeds(rootDir);
  const existingSnapshots = await loadExistingEditionSnapshots(rootDir);
  const carryForwardHeadlines = currentEditionId === "2027-01-02" ? [
    ...["carteyva-china-coverage-jan27", "cetuximab-maintenance-croatia-jan27"].map(id => {
      const item = currentSeeds.watchlistSignals.find(signal => signal.id === id);
      return { tag: item.statusLabel, title: item.title, summary: item.whyMatters };
    })
  ] : currentEditionId === "2026-12-31" ? [
    ...["rimqarto-first-commercial-korea-dec26", "effusion-ai-origin-china-dec26"].map(id => {
      const item = currentSeeds.watchlistSignals.find(signal => signal.id === id);
      return { tag: item.statusLabel, title: item.title, summary: item.whyMatters };
    })
  ] : currentEditionId === "2026-12-30" ? [
    ...["sb27-us-filing-acceptance-dec26", "turkiye-plasma-ngs-fusion-dec26"].map(id => {
      const item = currentSeeds.watchlistSignals.find(signal => signal.id === id);
      return { tag: item.statusLabel, title: item.title, summary: item.whyMatters };
    })
  ] : currentEditionId === "2026-12-29" ? [
    ...["alpha-dart-pancreas-israel-dec26", "rs5614-nivo-nsclc-final-dec26", "vs7375-target-d-dec26", "ramp301-analysis-timing-dec26", "teverelix-protect-cv-dec26"].map(id => {
      const item = currentSeeds.watchlistSignals.find(signal => signal.id === id);
      return { tag: item.statusLabel, title: item.title, summary: item.whyMatters };
    })
  ] : currentEditionId === "2026-12-28" ? [
    ...currentSeeds.watchlistSignals
      .filter(item => item.id === "pembrolizumab-nsclc-stop-croatia-dec26")
      .map(item => ({ tag: item.statusLabel, title: item.title, summary: item.whyMatters }))
  ] : currentEditionId === "2026-12-23" ? [
    {
      tag: "US accelerated approval",
      title: currentSeeds.treatments.find(item => item.id === "zenddmya-anitocabtagene").name,
      summary: "The FDA approved Kite's CAR-T therapy after at least three specified prior lines. The single-arm study showed a 95% response rate; confirmation of clinical benefit is still required."
    },
    ...["linnet-lorigerlimab-hold-dec26", "inavolisib-japan-filing-dec26", "prostate-sbrt-review-dec26"].map(id => {
      const item = currentSeeds.watchlistSignals.find(signal => signal.id === id);
      return { tag: item.statusLabel, title: item.title, summary: item.whyMatters };
    })
  ] : currentEditionId === "2026-12-22" ? [
    ...currentSeeds.watchlistSignals
      .filter(item => item.id === "neo212-gbm-plan-dec26")
      .map(item => ({ tag: item.statusLabel, title: item.title, summary: item.whyMatters })),
    {
      tag: "US proposed rule; public comment deadline",
      title: "FDA proposes new clinical trial responsibilities and selects nine pilot teams",
      summary: "The Federal Register published the proposed rule on 21 December and set a 22 March 2027 comment deadline. The nine pilot teams were announced on 18 December; the proposal is not in force."
    }
  ] : currentEditionId === "2026-12-21" ? [
    ...currentSeeds.watchlistSignals
      .filter(item => item.id === "fh-renal-pathology-ai-dec26")
      .map(item => ({ tag: item.statusLabel, title: item.title, summary: item.whyMatters }))
  ] : currentEditionId === "2026-12-20" ? [
    ...currentSeeds.watchlistSignals
      .filter(item => item.id === "chennai-mucositis-rapidarc-dec26")
      .map(item => ({ tag: item.statusLabel, title: item.title, summary: item.whyMatters }))
  ] : currentEditionId === "2026-12-19" ? [
    {
      tag: "Japan approval; companion test coverage unverified beyond notice",
      title: currentSeeds.treatments.find(item => item.id === "atezolizumab-imvigor011-mibc").name,
      summary: "Japan approved atezolizumab after cystectomy for MRD-positive bladder cancer. Chugai said the required companion diagnostic was not yet covered by Japanese public insurance."
    },
    ...["fda-trialblazer-proposal-dec26", "hpv-los-angeles-trends-dec26", "cancer-radar-iarc-dec26", "muzastotug-ivonescimab-mss-dec26"].map(id => {
      const item = currentSeeds.watchlistSignals.find(signal => signal.id === id);
      return { tag: item.statusLabel, title: item.title, summary: item.whyMatters };
    })
  ] : currentEditionId === "2026-12-18" ? [
    ...["surenet-hematuria-dec26", "fyb206-canada-dec26", "libra-colon-dec26", "cancer-nation-survivorship-dec26"]
      .map(id => {
        const item = currentSeeds.watchlistSignals.find(signal => signal.id === id);
        return { tag: item.statusLabel, title: item.title, summary: item.whyMatters };
      }),
    {
      tag: "US commercial availability",
      title: "Lirafugratinib for FGFR2-Altered Cholangiocarcinoma",
      summary: "Elevar announced US specialty-pharmacy availability on 17 December, following the September FDA approval. No new clinical results, official price or India launch were announced."
    }
  ] : defaultHeadlinesForEdition(currentSeeds);
  const currentBlueprint = currentEditionId === "2026-07-01"
    ? {
        id: currentEditionId,
        mode: "current",
        summary: "The 1 July 2026 weekly edition added FDA-approved Tregzi as a new hematologic-malignancy transplant dossier and refreshed the latest-approval logic around that regulator action.",
        provenance: "Generated from the current working tree.",
        headlines: [
          {
            tag: "New FDA dossier",
            title: "Tregzi becomes the newest verified approval in the dashboard",
            summary: "The dashboard added a transplant-cell-therapy dossier for the 30 June 2026 FDA approval in matched-donor myeloablative HSCT."
          },
          {
            tag: "Archive-ready state",
            title: "Current edition now carries enough structure to be archived weekly",
            summary: "The same weekly pass can now be retained as a dated newsletter edition instead of being overwritten in place."
          },
          {
            tag: "Systems context",
            title: "Regulatory change is still framed alongside access and caution signals",
            summary: "The live edition keeps Tregzi beside affordability, workforce, and screening constraints rather than treating approvals as the whole story."
          }
        ]
      }
    : {
        id: currentEditionId,
        mode: "current",
        summary: /^No Material Verified Update$/i.test(changelogEntry.title)
          ? "This review found no verified material changes. The evidence and access records below are carried forward."
          : readerFacingSummary(currentSeeds, carryForwardHeadlines),
        provenance: "Generated from the current working tree.",
        headlines: carryForwardHeadlines
      };

  const blueprints = [...editionBlueprints];
  if (!blueprints.find(item => item.id === currentEditionId)) {
    blueprints.push(currentBlueprint);
  } else {
    const idx = blueprints.findIndex(item => item.id === currentEditionId);
    blueprints[idx] = { ...blueprints[idx], ...currentBlueprint };
  }

  const editionsById = new Map(existingSnapshots.map(snapshot => [snapshot.id, snapshot]));
  for (const blueprint of blueprints.sort((a, b) => a.id.localeCompare(b.id))) {
    if (blueprint.id !== currentEditionId && editionsById.has(blueprint.id)) {
      continue;
    }

    let seeds;
    if (blueprint.mode === "git") {
      seeds = loadSeedsFromGitRef(rootDir, blueprint.ref);
    } else if (blueprint.mode === "derived-current") {
      seeds = applyTransform(currentSeeds, blueprint.transform);
    } else {
      seeds = clone(currentSeeds);
    }

    const snapshot = buildEditionSnapshot({
      id: blueprint.id,
      seeds,
      summary: blueprint.summary,
      provenance: blueprint.provenance,
      headlines: blueprint.headlines
    });
    editionsById.set(snapshot.id, snapshot);
  }

  const editions = [...editionsById.values()].sort((a, b) => a.id.localeCompare(b.id));

  const currentSnapshot = editions.find(item => item.id === currentEditionId) || buildEditionSnapshot({
    id: currentEditionId,
    seeds: clone(currentSeeds),
    summary: "Current weekly edition snapshot.",
    provenance: "Generated from the current working tree."
  });

  const editionsDir = path.join(rootDir, "data", "editions");
  await mkdir(editionsDir, { recursive: true });

  for (const snapshot of editions) {
    const outputPath = path.join(editionsDir, `${snapshot.id}.json`);
    await writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  }

  const groupedMonths = new Map();
  editions
    .slice()
    .sort((a, b) => b.id.localeCompare(a.id))
    .forEach(snapshot => {
      const month = snapshot.monthKey;
      if (!groupedMonths.has(month)) {
        groupedMonths.set(month, {
          monthKey: month,
          monthLabel: snapshot.monthLabel,
          leadEditionId: snapshot.id,
          highlights: []
        });
      }
      const bucket = groupedMonths.get(month);
      bucket.highlights.push(...snapshot.headlines.map(item => ({
        editionId: snapshot.id,
        editionLabel: snapshot.editionLabel,
        tag: item.tag,
        title: item.title,
        summary: item.summary
      })));
    });

  const monthlyHeadlines = [...groupedMonths.values()].map(bucket => ({
    ...bucket,
    highlights: bucket.highlights.slice(0, 6)
  }));

  const indexPayload = {
    generatedAt: new Date().toISOString(),
    currentEditionId,
    currentEditionLabel: formatEditionLabel(currentEditionId),
    editions: editions
      .slice()
      .sort((a, b) => b.id.localeCompare(a.id))
      .map(editionCard),
    monthlyHeadlines
  };

  const indexPath = path.join(editionsDir, "index.json");
  await writeFile(indexPath, `${JSON.stringify(indexPayload, null, 2)}\n`, "utf8");

  return {
    currentEditionId,
    editionCount: editions.length,
    monthlyHeadlineCount: monthlyHeadlines.length,
    currentSnapshot
  };
}
