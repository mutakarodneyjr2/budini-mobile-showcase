type Entry = { id: number; title: string };

export type Announcement = Entry & {
  excerpt: string;
  cover_image: string | null;
};
export type Campaign = Entry & {
  purpose: string;
  purpose_type: "WELFARE" | "CAMPAIGN";
  cover_image: string | null;
};
export type Post = Entry & {
  body: string;
  kind: "EVENT" | "OPPORTUNITY" | "UPDATE" | "MEMORY";
  cover: string | null;
  media?: { thumbnail: string | null; image: string | null }[];
};
type Kind = "ANNOUNCEMENT" | Campaign["purpose_type"] | Post["kind"];

export type FeedCard = {
  key: string;
  kind: Kind;
  title: string;
  body: string;
  image: string | null;
  source: Announcement | Campaign | Post;
};

// Keep the order within each feed source while interleaving the three sources.
export function feedCards(
  announcements: Announcement[],
  campaigns: Campaign[],
  posts: Post[],
): FeedCard[] {
  const lanes: FeedCard[][] = [
    announcements.map((item) => ({
      key: `announcement:${item.id}`,
      kind: "ANNOUNCEMENT",
      title: item.title,
      body: item.excerpt,
      image: item.cover_image,
      source: item,
    })),
    campaigns.map((item) => ({
      key: `campaign:${item.id}`,
      kind: item.purpose_type,
      title: item.title,
      body: item.purpose,
      image: item.cover_image,
      source: item,
    })),
    posts.map((item) => {
      const media =
        item.kind === "MEMORY" || item.kind === "UPDATE"
          ? item.media?.[0]
          : undefined;
      return {
        key: `post:${item.id}`,
        kind: item.kind,
        title: item.title,
        body: item.body,
        image: media ? media.thumbnail || media.image : item.cover,
        source: item,
      };
    }),
  ];

  const result: FeedCard[] = [];
  const longestLane = Math.max(...lanes.map((lane) => lane.length));
  for (let index = 0; index < longestLane; index++) {
    for (const lane of lanes) {
      const card = lane[index];
      if (card) result.push(card);
    }
  }
  return result;
}

export function filterFeed(
  cards: FeedCard[],
  kind: Kind | "ALL",
  search: string,
): FeedCard[] {
  const query = search.trim().toLowerCase();
  return cards.filter((card) => {
    return (
      (kind === "ALL" || card.kind === kind) &&
      `${card.title} ${card.body}`.toLowerCase().includes(query)
    );
  });
}
