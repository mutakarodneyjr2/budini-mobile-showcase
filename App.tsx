import React, { useState } from "react";
import { Pressable, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  HeartHandshake,
  Lightbulb,
} from "lucide-react-native";
import { filterFeed, type FeedCard } from "./src/feedModel";
import { sampleFeed } from "./src/sampleFeed";
import { Action, EmptyState, Field, Screen } from "./src/ui/Primitives";
import { colors, spacing } from "./src/ui/theme";

const filters = [
  { id: "ALL", label: "All posts" },
  { id: "EVENT", label: "Events" },
  { id: "OPPORTUNITY", label: "Opportunities" },
  { id: "CAMPAIGN", label: "Campaigns" },
] as const;

const categories = {
  ANNOUNCEMENT: { label: "Announcement", icon: Bell },
  CAMPAIGN: { label: "Campaign", icon: HeartHandshake },
  WELFARE: { label: "Welfare", icon: HeartHandshake },
  EVENT: { label: "Event", icon: CalendarDays },
  OPPORTUNITY: { label: "Opportunity", icon: Lightbulb },
  UPDATE: { label: "Update", icon: Bell },
  MEMORY: { label: "Memory", icon: Bell },
} satisfies Record<FeedCard["kind"], { label: string; icon: typeof Bell }>;

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <CommunityFeed />
    </SafeAreaProvider>
  );
}

function CommunityFeed() {
  const [kind, setKind] = useState<(typeof filters)[number]["id"]>("ALL");
  const [query, setQuery] = useState("");
  const [going, setGoing] = useState<string[]>([]);
  const cards = filterFeed(sampleFeed, kind, query);

  function toggleRsvp(key: string) {
    setGoing((current) =>
      current.includes(key)
        ? current.filter((id) => id !== key)
        : [...current, key],
    );
  }

  return (
    <Screen>
      <View style={styles.layout}>
        <View style={styles.intro}>
          <Text accessibilityRole="header" style={styles.title}>
            Budini Alumni
          </Text>
          <Text style={styles.summary}>
            Explore the community feed with sample posts.
          </Text>
        </View>

        <Field
          label="Search posts"
          value={query}
          onChangeText={setQuery}
          placeholder="Search the feed"
        />
        <View accessibilityRole="tablist" style={styles.filters}>
          {filters.map((filter) => (
            <Pressable
              key={filter.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: filter.id === kind }}
              onPress={() => setKind(filter.id)}
              style={[
                styles.filter,
                filter.id === kind && styles.selectedFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterLabel,
                  filter.id === kind && styles.selectedLabel,
                ]}
              >
                {filter.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {cards.length === 0 && (
          <EmptyState
            title="No posts match"
            message="Try another search or choose All posts."
            action={
              <Action
                title="Clear filters"
                onPress={() => {
                  setKind("ALL");
                  setQuery("");
                }}
                variant="secondary"
              />
            }
          />
        )}
        {cards.map((card) => {
          const { label, icon: Icon } = categories[card.kind];
          const isGoing = going.includes(card.key);
          return (
            <View key={card.key} style={styles.card}>
              <View style={styles.category}>
                <Icon size={16} color={colors.primary} />
                <Text style={styles.categoryLabel}>{label}</Text>
              </View>
              <Text accessibilityRole="header" style={styles.cardTitle}>
                {card.title}
              </Text>
              <Text style={styles.body}>{card.body}</Text>
              {card.kind === "EVENT" && (
                <View style={styles.rsvp}>
                  <Action
                    title={isGoing ? "Cancel RSVP" : "RSVP for this event"}
                    onPress={() => toggleRsvp(card.key)}
                    variant={isGoing ? "secondary" : "primary"}
                  />
                  {isGoing && (
                    <Text
                      accessibilityLiveRegion="polite"
                      style={styles.confirmed}
                    >
                      You’re going
                    </Text>
                  )}
                </View>
              )}
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: {
    width: "100%",
    maxWidth: 620,
    alignSelf: "center",
    gap: spacing.md,
  },
  intro: { gap: spacing.xs, paddingBottom: spacing.sm },
  title: {
    fontSize: 31,
    fontWeight: "700",
    color: colors.ink,
    letterSpacing: -0.7,
  },
  summary: { fontSize: 16, color: colors.muted, lineHeight: 23 },
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
    alignItems: "center",
  },
  filter: {
    borderRadius: 8,
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    justifyContent: "center",
  },
  selectedFilter: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
    borderWidth: 1,
  },
  filterLabel: { fontSize: 14, color: colors.text },
  selectedLabel: { color: colors.primary, fontWeight: "700" },
  card: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: 12,
    gap: spacing.sm,
    padding: spacing.md,
  },
  category: { flexDirection: "row", alignItems: "center", gap: spacing.xs },
  categoryLabel: { color: colors.primary, fontSize: 14, fontWeight: "600" },
  cardTitle: { color: colors.ink, fontWeight: "700", fontSize: 20 },
  body: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  rsvp: { gap: spacing.xs, alignItems: "flex-start" },
  confirmed: { color: colors.success, fontSize: 14, fontWeight: "600" },
});
