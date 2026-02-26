import React from "react";
import { View, Text, StyleSheet, Image, Pressable, Linking } from "react-native";
import { WikiSummary } from "../types/wikipedia";

type Props = {
  summary: WikiSummary;
};

export default function ResultCard({ summary }: Props) {
  const imageUrl = summary.thumbnail?.source ?? summary.originalimage?.source ?? null;
  const url = summary.content_urls?.desktop?.page ?? null;

  const openLink = () => {
    if (url) Linking.openURL(url);
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        {imageUrl ? <Image source={{ uri: imageUrl }} style={styles.thumb} /> : null}
        <View style={styles.headerText}>
          <Text style={styles.title}>{summary.title}</Text>
          {summary.description ? (
            <Text style={styles.subtitle}>{summary.description}</Text>
          ) : null}
        </View>
      </View>

      {summary.extract ? <Text style={styles.body}>{summary.extract}</Text> : null}

      {url ? (
        <Pressable onPress={openLink} style={({ pressed }) => [styles.linkBtn, pressed ? styles.pressed : null]}>
          <Text style={styles.linkText}>Open in Wikipedia</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 14,
    padding: 12,
    gap: 10,
  },
  header: { flexDirection: "row", gap: 12, alignItems: "center" },
  thumb: { width: 64, height: 64, borderRadius: 10, backgroundColor: "#f3f4f6" },
  headerText: { flex: 1, gap: 2 },
  title: { fontSize: 18, fontWeight: "800" },
  subtitle: { fontSize: 13, color: "#374151" },
  body: { fontSize: 14, lineHeight: 20, color: "#111827" },
  linkBtn: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#f3f4f6",
  },
  pressed: { opacity: 0.85 },
  linkText: { fontWeight: "700" },
});