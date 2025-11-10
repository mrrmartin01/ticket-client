import { useState, useMemo } from "react";
import { View, FlatList, Text } from "react-native";
import { style } from "twrnc";
import { mockEvents } from "../../data/mockEvents";
import { SearchBar } from "@/components/searchBar";
import { FilterBar } from "@/components/filterBar";
import { EventCard } from "@/components/eventsCard";
import { useThemeColors } from "@/hooks/useThemeColors";
import {router} from 'expo-router'

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const theme = useThemeColors();

  const filteredEvents = useMemo(() => {
    return mockEvents.filter((e) => {
      const matchesFilter = filter === "All" || e.city === filter;
      const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [search, filter]);

  return (
    <View style={style("flex-1 px-4 pt-12", theme.background)}>
      <Text style={style("text-2xl font-bold mb-4", theme.text)}>
        Discover Events
      </Text>

      <SearchBar value={search} onChangeText={setSearch} theme={theme} placeholder="Search for events"/>
      <FilterBar activeFilter={filter} onSelect={setFilter} theme={theme} />

      <FlatList
        data={filteredEvents}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EventCard
            event={item}
            theme={theme}
            onPress={() => {
              console.log("Tapped:", item.name);
              router.push("../modal")
            }}
          />
        )}
        ListEmptyComponent={
          <Text style={style("text-center mt-10", theme.mutedText)}>
            No events found.
          </Text>
        }
      />
    </View>
  );
}
