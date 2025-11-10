import { View, ScrollView, Pressable, Text } from "react-native";
import tw, { style } from "twrnc";

const filters = ["All", "San Francisco", "Los Angeles", "New York"];

export function FilterBar({
  activeFilter,
  onSelect,
  theme,
}: {
  activeFilter: any;
  onSelect: any;
  theme: any;
}) {
  return (
    <View style={tw`w-screen`}> 
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={tw`h-10 mb-2`}
      >
        {filters.map((filter) => {
          const isActive = filter === activeFilter;
          return (
            <Pressable
              key={filter}
              onPress={() => onSelect(filter)}
              style={style(
                "px-4 py-1.5 rounded-full border mr-2 h-8",
                isActive
                  ? "bg-blue-500 border-green-300 "
                  : [theme.card, theme.border]
              )}
            >
              <Text
                style={style("text-sm ", isActive ? "text-white" : theme.text)}
              >
                {filter}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}