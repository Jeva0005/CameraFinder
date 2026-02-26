import React, { useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet, ScrollView } from "react-native";
import SearchBar from "../components/SearchBar";
import ResultCard from "../components/ResultCard";
import { fetchBestWikipediaSummary } from "../services/wikipedia";
import { WikiSummary } from "../types/wikipedia";

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WikiSummary | null>(null);

  const onSearch = async () => {
    const trimmed = query.trim();
    if (!trimmed) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const summary = await fetchBestWikipediaSummary(trimmed);
      if (!summary) {
        setError("No results found.");
      } else {
        setResult(summary);
      }
    } catch (e) {
      setError("Failed to fetch data. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Camera Finder</Text>

      <SearchBar
        value={query}
        onChangeText={setQuery}
        onSubmit={onSearch}
        disabled={loading}
      />

      <ScrollView contentContainerStyle={styles.content}>
        {loading ? <ActivityIndicator size="large" /> : null}
        {error ? <Text style={styles.error}>{error}</Text> : null}
        {result ? <ResultCard summary={result} /> : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  content: { paddingVertical: 12, gap: 12 },
  error: { color: "#b00020", fontSize: 14 },
});