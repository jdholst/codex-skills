import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const fixtureUrl = new URL(
  "../tests/fixtures/notion-workflow.json",
  import.meta.url,
);
const fixture = JSON.parse(await readFile(fixtureUrl, "utf8"));

assert.deepEqual(fixture.schema.properties, [
  "Task",
  "Status",
  "Milestone",
  "Phase",
  "Priority",
  "Type",
  "Acceptance Criteria",
  "Dependencies",
  "Blocked by",
  "Blocks",
  "Triage State",
  "Category",
  "Owner",
  "Branch",
  "Pull Request",
]);
assert.deepEqual(fixture.schema.statusOptions, [
  "Completed",
  "In QA",
  "In Progress",
  "Not Started",
]);
assert.deepEqual(fixture.schema.triageOptions, [
  "needs-triage",
  "needs-info",
  "ready-for-agent",
  "ready-for-human",
  "wontfix",
]);
assert.deepEqual(fixture.schema.categoryOptions, ["bug", "enhancement"]);

const routeWork = (estimatedSessions) =>
  estimatedSessions <= 1 ? "project-work" : "milestone";

for (const scenario of fixture.routing) {
  assert.equal(routeWork(scenario.estimatedSessions), scenario.route);

  const expectedBoundary =
    scenario.route === "project-work" ? "card" : "milestone";
  assert.equal(scenario.branchBoundary, expectedBoundary);
  assert.equal(scenario.pullRequestBoundary, expectedBoundary);
}

const cardsById = new Map(fixture.cards.map((card) => [card.id, card]));
const frontier = fixture.cards
  .filter((card) => card.status === "Not Started")
  .filter((card) => card.triageState === "ready-for-agent")
  .filter((card) => !card.owner)
  .filter((card) =>
    card.blockedBy.every(
      (blockerId) => cardsById.get(blockerId)?.status === "Completed",
    ),
  )
  .map((card) => card.id);

assert.deepEqual(frontier, ["host"]);

for (const card of fixture.cards) {
  const expectedBlockerIds =
    card.dependencies === "None"
      ? []
      : card.dependencies
          .split(";")
          .map((title) => title.trim())
          .map(
            (title) =>
              fixture.cards.find((candidate) => candidate.title === title)?.id,
          );

  assert.ok(
    expectedBlockerIds.every(Boolean),
    `all dependency titles resolve for ${card.id}`,
  );
  assert.deepEqual(expectedBlockerIds, card.blockedBy);
}

const beforeTriage = structuredClone(cardsById.get("host"));
const afterTriage = {
  ...beforeTriage,
  triageState: "needs-info",
};
assert.equal(afterTriage.status, beforeTriage.status);
assert.notEqual(afterTriage.triageState, beforeTriage.triageState);

const canTransition = ({ from, humanQa, requested }) => {
  if (requested === "Completed") {
    return from === "In QA" && humanQa === "approved";
  }

  return (
    from === "In QA" &&
    humanQa === "rejected" &&
    requested === "In Progress"
  );
};

for (const transition of fixture.qaTransitions) {
  assert.equal(canTransition(transition), transition.allowed);
}

assert.deepEqual(fixture.checklistOwnership, {
  acceptanceCriteria: "agent-evidence-human-approval",
  automatedChecks: "agent",
  manualQa: "human",
  regressionChecks: "split",
});

assert.equal(fixture.migration.readBeforeWrite, true);
const migrationBefore = new Map(
  fixture.migration.cardsBefore.map((card) => [card.title, card]),
);
for (const cardAfter of fixture.migration.cardsAfter) {
  const cardBefore = migrationBefore.get(cardAfter.title);
  assert.ok(cardBefore, `migration source exists for ${cardAfter.title}`);
  assert.equal(cardAfter.status, cardBefore.status);
  assert.equal(cardAfter.contentHash, cardBefore.contentHash);

  const expectedBlockedBy =
    cardBefore.dependencies === "None"
      ? []
      : cardBefore.dependencies.split(";").map((title) => title.trim());
  assert.deepEqual(cardAfter.blockedBy, expectedBlockedBy);
}
for (const blocker of fixture.migration.cardsAfter) {
  const expectedBlocks = fixture.migration.cardsAfter
    .filter((candidate) => candidate.blockedBy.includes(blocker.title))
    .map((candidate) => candidate.title);
  assert.deepEqual(blocker.blocks, expectedBlocks);
}

const taskLocal = fixture.research.find(
  (scenario) => scenario.scope === "task-local",
);
assert.match(taskLocal.destination, /^docs\/research\/\d{4}-\d{2}-\d{2}-/);
assert.equal(taskLocal.authority, "repository");

const durable = fixture.research.find(
  (scenario) => scenario.scope === "durable-cross-feature",
);
assert.equal(durable.destination, "notion-research-notes");
assert.equal(durable.authority, "notion");
assert.deepEqual(durable.mirrorRequires, [
  "canonicalNotionUrl",
  "syncedAt",
]);

const expectedLifecycle = [
  ["create", "Not Started"],
  ["claim", "In Progress"],
  ["link-draft-pr", "In Progress"],
  ["qa-ready", "In QA"],
  ["qa-rejected", "In Progress"],
  ["qa-ready", "In QA"],
  ["qa-approved", "Completed"],
];

for (const scenario of fixture.lifecycleScenarios) {
  assert.deepEqual(
    scenario.events.map(({ event, status }) => [event, status]),
    expectedLifecycle,
  );
  assert.equal(scenario.events[0].triageState, "ready-for-agent");
  assert.equal(
    scenario.events.find(({ event }) => event === "link-draft-pr").draft,
    true,
  );

  const expectedBoundary =
    scenario.route === "project-work" ? "card" : "milestone";
  assert.equal(scenario.branchBoundary, expectedBoundary);
  assert.equal(scenario.pullRequestBoundary, expectedBoundary);

  if (scenario.route === "project-work") {
    assert.equal(scenario.closeout, null);
    continue;
  }

  assert.equal(scenario.closeout.acceptanceAudited, true);
  assert.equal(scenario.closeout.milestoneTestsPassed, true);
  assert.equal(scenario.closeout.codeReviewPassed, true);
  assert.equal(scenario.closeout.architectureScanned, true);
  assert.ok(scenario.closeout.followUpCardsCreated > 0);
  assert.equal(scenario.closeout.criticalCorrectnessRisks, 0);
  assert.equal(scenario.closeout.humanApprovedPrReady, true);
  assert.equal(scenario.closeout.merged, true);
  assert.match(scenario.closeout.mergeCommit, /^[a-f0-9]+$/);
  assert.equal(scenario.closeout.milestoneStatus, "Done");
}

console.log("Notion workflow fixtures are valid.");
