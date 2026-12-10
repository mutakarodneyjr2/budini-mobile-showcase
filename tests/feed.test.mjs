import assert from "node:assert/strict";
import test from "node:test";
import { feedCards, filterFeed } from "../src/feedModel.ts";

const announcements = [
  {
    id: 1,
    title: "Welcome back",
    excerpt: "A community update.",
    cover_image: null,
  },
  { id: 2, title: "Membership", excerpt: "Join your set.", cover_image: null },
];
const campaigns = [
  {
    id: 1,
    title: "Welfare fund",
    purpose: "Member support.",
    purpose_type: "WELFARE",
    cover_image: null,
  },
];
const posts = [
  {
    id: 1,
    title: "Coding meetup",
    body: "Saturday in Kampala.",
    kind: "EVENT",
    cover: null,
  },
];

test("interleaves uneven sources in source order and keeps same-numbered items distinct", () => {
  assert.deepEqual(
    feedCards(announcements, campaigns, posts).map((card) => card.key),
    ["announcement:1", "campaign:1", "post:1", "announcement:2"],
  );
  assert.deepEqual(feedCards([], [], []), []);
});

test("uses the featured image for events and the first attachment for a memory", () => {
  const event = { ...posts[0], cover: "event-cover" };
  const memory = {
    ...event,
    id: 2,
    kind: "MEMORY",
    media: [{ thumbnail: "memory-thumbnail", image: "memory-image" }],
  };
  assert.deepEqual(
    feedCards([], [], [event, memory]).map((card) => card.image),
    ["event-cover", "memory-thumbnail"],
  );
});

test("combines the category filter with a trimmed, case-insensitive keyword search", () => {
  const cards = feedCards(announcements, campaigns, posts);
  assert.deepEqual(
    filterFeed(cards, "EVENT", "  KAMPALA ").map((card) => card.title),
    ["Coding meetup"],
  );
  assert.deepEqual(filterFeed(cards, "WELFARE", "Kampala"), []);
  assert.equal(filterFeed(cards, "ALL", "").length, 4);
});
