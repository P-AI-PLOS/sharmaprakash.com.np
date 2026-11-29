/**
 * Read-only source assembly for the Stakeholder Update Composer.
 *
 * The composer drafts one section per pipeline source that exists for the
 * active product + selected quarter, degrading gracefully when a source is
 * absent (the normal case early in a quarter). It reads sibling data WITHOUT
 * ever mutating it and WITHOUT importing sibling store modules that may not
 * have merged yet (design.md D1):
 *
 *  - OKR Organizer (`pm-okr-v1`) and OKR Check-In (`pm-checkin-v1`) and the
 *    Cadence & Reflection Kit (`pm-cadence-v1`) are read through the published
 *    localStorage keys via `readStore`, typed only against the contract-level
 *    (D8) fields — never tool-internal ones. `okr-store.ts` exists on main;
 *    `checkin-store.ts` / `cadence-store.ts` are parallel lanes and may be
 *    absent, so their keys are read defensively (missing/malformed = absent).
 *  - The Opportunity Solution Tree store (`./ost-store.ts`) predates the
 *    contract, is already on main, and exposes read helpers, so it is imported
 *    directly — read-only (`listTrees` / `getTree` / `getActiveId`), never
 *    written (design.md D2).
 *
 * Contract D8: this tool MUST NOT mutate other tools' records — nothing here
 * exposes a write path.
 *
 * Backlog Prioritizer (`pm-backlog-v1`, quarter-scoped) and Test Register
 * (`pm-testreg-v1`, product-scoped — scenarios carry no quarter) follow the
 * same key-read pattern. Check-In, Cadence, Backlog and Test Register record
 * shapes are `import type`d from their stores (erased at build, so no runtime
 * coupling); only the storage keys are duplicated here.
 */

import {
  quarterKey,
  type ProductRecord,
  type QuarterRef,
  type ToolRecordBase,
} from "./pipeline-store";
// Runtime import is limited to backlog-store's pure ranking helpers (it only
// depends on pipeline-store) so the priority order is never re-implemented here.
import { isRankable, rankItems, type BacklogRecord } from "./backlog-store";
import type { CadenceRecord } from "./cadence-store";
import type { CheckInRecord, KeyResultCheckIn } from "./checkin-store";
import type { TestScenarioRecord } from "./test-register-store";
import {
  getActiveId as ostGetActiveId,
  getTree,
  listTrees,
  titleFor as ostTitleFor,
  type OstRecord,
} from "./ost-store";

// ---------------------------------------------------- contract-level (D8) types

/** OKR Organizer record — only the D8-guaranteed fields. */
export interface OkrSourceRecord extends ToolRecordBase {
  quarter: QuarterRef;
  objective: string;
  keyResults: Array<{ id: string; who: string; doesWhat: string; byHowMuch: string }>;
}

/** Real sibling record shapes (type-only imports, reconciled with the stores). */
export type CheckinEntry = KeyResultCheckIn;
export type CheckinSourceRecord = CheckInRecord;
export type CadenceSourceRecord = CadenceRecord;
export type BacklogSourceRecord = BacklogRecord;
export type TestScenarioSourceRecord = TestScenarioRecord;

// ------------------------------------------------------------------ storage keys

/** Contract D4 key table. */
export const OKR_SOURCE_KEY = "pm-okr-v1";
export const CHECKIN_SOURCE_KEY = "pm-checkin-v1";
export const CADENCE_SOURCE_KEY = "pm-cadence-v1";
export const BACKLOG_SOURCE_KEY = "pm-backlog-v1";
export const TESTREG_SOURCE_KEY = "pm-testreg-v1";

// ------------------------------------------------------------------ read helpers

/**
 * Read-only view of a sibling store: `Record<id, T>` → `T[]`. Silent on every
 * failure (key absent, private mode, malformed JSON, non-object shape) — a
 * source that can't be read is simply an absent source. No write path.
 */
export const readStore = <T extends ToolRecordBase>(key: string): T[] => {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(key);
    const map = raw ? (JSON.parse(raw) as Record<string, T>) : {};
    if (!map || typeof map !== "object") return [];
    return Object.values(map).filter(
      (record): record is T =>
        !!record && typeof record === "object" && typeof (record as T).id === "string",
    );
  } catch {
    return [];
  }
};

const forProductQuarter = <T extends ToolRecordBase & { quarter: QuarterRef }>(
  records: T[],
  productId: string,
  quarter: QuarterRef,
): T[] =>
  records.filter(
    (record) =>
      record.productId === productId &&
      !!record.quarter &&
      quarterKey(record.quarter) === quarterKey(quarter),
  );

export const readOkrs = (productId: string, quarter: QuarterRef): OkrSourceRecord[] =>
  forProductQuarter(readStore<OkrSourceRecord>(OKR_SOURCE_KEY), productId, quarter).filter(
    (record) => Array.isArray(record.keyResults),
  );

export const readCheckins = (productId: string, quarter: QuarterRef): CheckinSourceRecord[] =>
  forProductQuarter(readStore<CheckinSourceRecord>(CHECKIN_SOURCE_KEY), productId, quarter).filter(
    (record) => Array.isArray(record.entries),
  );

export const readCadences = (productId: string, quarter: QuarterRef): CadenceSourceRecord[] =>
  forProductQuarter(readStore<CadenceSourceRecord>(CADENCE_SOURCE_KEY), productId, quarter);

export const readBacklogs = (productId: string, quarter: QuarterRef): BacklogSourceRecord[] =>
  forProductQuarter(readStore<BacklogSourceRecord>(BACKLOG_SOURCE_KEY), productId, quarter).filter(
    (record) => Array.isArray(record.items),
  );

/** Test Register scenarios are product-scoped (no quarter). */
export const readTestScenarios = (productId: string): TestScenarioSourceRecord[] =>
  readStore<TestScenarioSourceRecord>(TESTREG_SOURCE_KEY).filter(
    (record) => record.productId === productId,
  );

// ------------------------------------------------------------------ OST resolver

export interface DiscoveryHighlights {
  ostRecordId: string;
  title: string;
  outcome: string;
  /** Texts of opportunities marked `target: true`. */
  targets: string[];
  opportunityCount: number;
  /** Solutions under the targeted opportunities (fallback: all opportunities). */
  solutionCount: number;
}

/**
 * Resolves the discovery tree to draft from (design.md D2): a previously-picked
 * tree if it still exists, else the standalone active tree, else the most
 * recently updated tree, else none.
 */
export const resolveOstRecord = (preferredId?: string): OstRecord | undefined => {
  if (preferredId) {
    const chosen = getTree(preferredId);
    if (chosen) return chosen;
  }
  const activeId = ostGetActiveId("standalone");
  const active = activeId ? getTree(activeId) : undefined;
  if (active) return active;
  return listTrees()[0];
};

/** Every field here exists on `OstTree` today (design.md D2). */
export const highlightsFor = (record: OstRecord): DiscoveryHighlights => {
  const opportunities = record.tree.opportunities ?? [];
  const targets = opportunities.filter((opp) => opp.target);
  const targetTexts = targets.map((opp) => opp.text.trim()).filter(Boolean);
  const scoped = targets.length ? targets : opportunities;
  const solutionCount = scoped.reduce((total, opp) => total + (opp.solutions?.length ?? 0), 0);
  return {
    ostRecordId: record.id,
    title: ostTitleFor(record),
    outcome: record.tree.outcome.trim(),
    targets: targetTexts,
    opportunityCount: opportunities.length,
    solutionCount,
  };
};

/** Trees offered in the composer's discovery-source picker. */
export interface OstChoice {
  id: string;
  label: string;
}

export const listOstChoices = (): OstChoice[] =>
  listTrees().map((record) => ({ id: record.id, label: ostTitleFor(record) }));

// ------------------------------------------------------------------ cadence line

/**
 * A status line from a Cadence record, built from its real fields (`mode`,
 * `periods`, `retros`, `demos`); a generic line for an empty record.
 */
export const cadenceStatusLine = (record: CadenceSourceRecord): string => {
  const parts: string[] = [];
  if (record.mode) parts.push(`Running ${record.mode}`);
  const periods = record.periods?.length ?? 0;
  if (periods) parts.push(`${periods} period${periods === 1 ? "" : "s"} tracked`);
  const demos = record.demos ?? [];
  if (demos.length) parts.push(`${demos.filter((d) => d.done).length} of ${demos.length} demos done`);
  const openActions = (record.retros ?? []).filter((r) => r.actionStatus === "open").length;
  if (openActions) parts.push(`${openActions} open retro action${openActions === 1 ? "" : "s"}`);
  return parts.length ? `${parts.join(" · ")}.` : "Cadence tracked for this quarter.";
};

// ------------------------------------------------------------------ backlog / tests

export interface BacklogHighlights {
  backlogId: string;
  /** Ranked (Simple/Complicated) story titles, in priority order. */
  ranked: string[];
  /** Complex/Chaotic items still awaiting a probe/kill/defer call. */
  undecided: number;
  probing: number;
  deferred: number;
  killed: number;
}

export const backlogHighlights = (record: BacklogSourceRecord): BacklogHighlights => {
  const items = record.items;
  return {
    backlogId: record.id,
    ranked: rankItems(items).map((item) => item.storyTitle?.trim() || "Untitled story"),
    undecided: items.filter((i) => !isRankable(i) && !i.disposition).length,
    probing: items.filter((i) => i.disposition === "probe").length,
    deferred: items.filter((i) => i.disposition === "defer").length,
    killed: items.filter((i) => i.disposition === "kill").length,
  };
};

export interface TestHighlights {
  total: number;
  /** ai-drafted + human-reviewed (stored status; staleness is derived live in the Register). */
  automated: number;
  humanReviewed: number;
}

export const testHighlights = (records: TestScenarioSourceRecord[]): TestHighlights => ({
  total: records.length,
  automated: records.filter((r) => r.status !== "not-automated").length,
  humanReviewed: records.filter((r) => r.status === "human-reviewed").length,
});

// ------------------------------------------------------------------ assembly

export interface AssembledSources {
  okrs: OkrSourceRecord[];
  checkin?: CheckinSourceRecord;
  cadence?: CadenceSourceRecord;
  discovery?: DiscoveryHighlights;
  backlog?: BacklogHighlights;
  /** Product-scoped scenarios from the Test Register (empty = absent). */
  tests: TestScenarioSourceRecord[];
  /** The resolved OST record, kept for the live drift re-check. */
  ostRecord?: OstRecord;
}

/**
 * Reads localStorage fresh (no long-lived cache of sibling data, design.md
 * risks) and returns whatever exists for the product + quarter. `preferredOstId`
 * pins the discovery tree to a previously-picked one.
 */
export const assembleSources = (
  productId: string,
  quarter: QuarterRef,
  preferredOstId?: string,
): AssembledSources => {
  const ostRecord = resolveOstRecord(preferredOstId);
  const backlog = readBacklogs(productId, quarter).find((record) => record.items.length > 0);
  return {
    okrs: readOkrs(productId, quarter),
    checkin: readCheckins(productId, quarter)[0],
    cadence: readCadences(productId, quarter)[0],
    discovery: ostRecord ? highlightsFor(ostRecord) : undefined,
    backlog: backlog ? backlogHighlights(backlog) : undefined,
    tests: readTestScenarios(productId),
    ostRecord,
  };
};

// ------------------------------------------------------------------ coverage

export type SourceStatus = "found" | "missing";

export interface CoverageRow {
  key: "okr" | "discovery" | "cadence" | "adoption" | "backlog" | "tests";
  label: string;
  status: SourceStatus;
  /** The tool to visit to fill a missing source. */
  hint: string;
  href: string;
  /** OST drift against the draft's snapshot (design.md D5), discovery row only. */
  drift?: "changed" | "removed";
}

/**
 * The six-source coverage panel, recomputed live. `storedOst` is the draft's
 * saved OST snapshot; when the referenced tree is gone or its outcome text has
 * drifted, the discovery row carries a badge (the composed `body` is already
 * plain text, so drift never corrupts it).
 */
export const coverageRows = (
  assembled: AssembledSources,
  storedOst?: { ostRecordId: string; outcomeSnapshot: string },
): CoverageRow[] => {
  let drift: CoverageRow["drift"];
  if (storedOst) {
    const live = getTree(storedOst.ostRecordId);
    if (!live) drift = "removed";
    else if (live.tree.outcome.trim() !== storedOst.outcomeSnapshot.trim()) drift = "changed";
  }

  const discoveryFound = Boolean(
    assembled.discovery &&
      (assembled.discovery.outcome || assembled.discovery.opportunityCount > 0),
  );
  const adoptionFound = Boolean(assembled.checkin?.entries.some(hasActual));

  return [
    {
      key: "okr",
      label: "Objectives & key results",
      status: assembled.okrs.length ? "found" : "missing",
      hint: "OKR Organizer",
      href: "/tools/okr-organizer/",
    },
    {
      key: "discovery",
      label: "Discovery highlights",
      status: discoveryFound ? "found" : "missing",
      hint: "Opportunity Solution Tree",
      href: "/tools/opportunity-solution-tree/",
      drift,
    },
    {
      key: "cadence",
      label: "Delivery cadence",
      status: assembled.cadence ? "found" : "missing",
      hint: "Cadence & Reflection Kit",
      href: "/tools/cadence-reflection-kit/",
    },
    {
      key: "adoption",
      label: "Adoption signal",
      status: adoptionFound ? "found" : "missing",
      hint: "OKR Check-In",
      href: "/tools/okr-check-in/",
    },
    {
      key: "backlog",
      label: "Backlog priorities",
      status: assembled.backlog ? "found" : "missing",
      hint: "Backlog Prioritizer",
      href: "/tools/backlog-prioritizer/",
    },
    {
      key: "tests",
      label: "Test coverage",
      status: assembled.tests.length ? "found" : "missing",
      hint: "Test Register",
      href: "/tools/test-register/",
    },
  ];
};

// ------------------------------------------------------------------ composition

const hasActual = (entry: CheckinEntry): boolean => typeof entry.actual === "number";

const krLine = (kr: { who: string; doesWhat: string; byHowMuch: string }): string =>
  [kr.who, kr.doesWhat, kr.byHowMuch]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(" ");

const confidenceFor = (
  checkin: CheckinSourceRecord | undefined,
  okrId: string,
  keyResultId: string,
): CheckinEntry | undefined =>
  checkin?.entries.find(
    (entry) => entry.ref?.okrId === okrId && entry.ref?.keyResultId === keyResultId,
  );

/**
 * Pure markdown assembly in a fixed section order: headline, Objectives & key
 * results (KR line + confidence where a check-in entry matches its
 * `keyResultId`), Discovery, Delivery cadence, Adoption signal, Backlog priorities, Test coverage, and an
 * always-present Asks & next steps prompt. Any section whose source is absent
 * is skipped. Deterministic — no dates, no randomness — so it is safe to
 * recompute and safe for a future unit test.
 */
export const composeBody = (
  product: ProductRecord,
  quarter: QuarterRef,
  sources: AssembledSources,
): string => {
  const lines: string[] = [];
  lines.push(`# ${product.name} — stakeholder update (${quarterKey(quarter)})`);

  if (sources.okrs.length) {
    lines.push("", "## Objectives & key results");
    for (const okr of sources.okrs) {
      lines.push("", `**${okr.objective.trim() || "Untitled objective"}**`);
      if (okr.keyResults.length === 0) {
        lines.push("- _No key results yet._");
      }
      for (const kr of okr.keyResults) {
        const entry = confidenceFor(sources.checkin, okr.id, kr.id);
        const confidence = entry?.confidence ? ` _(confidence ${entry.confidence})_` : "";
        lines.push(`- ${krLine(kr) || "—"}${confidence}`);
      }
    }
  }

  const discovery = sources.discovery;
  if (discovery && (discovery.outcome || discovery.opportunityCount > 0)) {
    lines.push("", "## Discovery");
    if (discovery.outcome) lines.push(`Outcome we're driving: ${discovery.outcome}`);
    if (discovery.targets.length) {
      lines.push("", "Opportunities we're betting on:");
      for (const target of discovery.targets) lines.push(`- ${target}`);
    } else if (discovery.opportunityCount > 0) {
      const n = discovery.opportunityCount;
      lines.push(`${n} ${n === 1 ? "opportunity" : "opportunities"} mapped, none targeted yet.`);
    }
    if (discovery.solutionCount > 0) {
      const n = discovery.solutionCount;
      lines.push(`${n} solution${n === 1 ? "" : "s"} under exploration.`);
    }
  }

  if (sources.cadence) {
    lines.push("", "## Delivery cadence", cadenceStatusLine(sources.cadence));
  }

  const adoption = sources.checkin?.entries.filter(hasActual) ?? [];
  if (adoption.length) {
    lines.push("", "## Adoption signal");
    for (const entry of adoption) {
      const kr = krLine(entry.krSnapshot);
      const confidence = entry.confidence ? ` _(confidence ${entry.confidence})_` : "";
      lines.push(`- ${kr ? `${kr}: ` : ""}actual ${entry.actual}${confidence}`);
    }
  }

  const backlog = sources.backlog;
  if (backlog) {
    lines.push("", "## Backlog priorities");
    if (backlog.ranked.length) {
      backlog.ranked.forEach((title, i) => lines.push(`${i + 1}. ${title}`));
    } else {
      lines.push("Nothing ranked yet.");
    }
    const calls = [
      backlog.undecided && `${backlog.undecided} awaiting a probe/kill/defer call`,
      backlog.probing && `${backlog.probing} probing`,
      backlog.deferred && `${backlog.deferred} deferred`,
      backlog.killed && `${backlog.killed} killed`,
    ].filter(Boolean);
    if (calls.length) lines.push("", `${calls.join(" · ")}.`);
  }

  if (sources.tests.length) {
    const t = testHighlights(sources.tests);
    lines.push(
      "",
      "## Test coverage",
      `${t.total} scenario${t.total === 1 ? "" : "s"} registered · ${t.automated} automated · ${t.humanReviewed} human-reviewed.`,
    );
  }

  lines.push(
    "",
    "## Asks & next steps",
    "- _What do you need from the founder / exec this period? (edit before sending)_",
  );

  return `${lines.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
};
