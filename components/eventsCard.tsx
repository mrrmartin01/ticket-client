import { View, Text, Image, Pressable } from "react-native";
import tw, { style } from "twrnc";

export function EventCard({
  event,
  onPress,
  theme,
}: {
  event: any;
  onPress: any;
  theme: any;
}) {
  const eventDate = new Date(event.date).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <Pressable
      onPress={onPress}
      style={style(
        "rounded-xl shadow p-4 mb-3 flex-row items-center",
        theme.card
      )}
    >
      <Image
        source={{
          uri:
            event.image ||
            "https://via.placeholder.com/100x100.png?text=No+Image",
        }}
        style={tw`w-20 h-20 rounded-lg mr-4`}
      />
      <View style={tw`flex-1`}>
        <Text
          style={style("text-lg font-semibold", theme.text)}
          numberOfLines={1}
        >
          {event.name}
        </Text>
        <Text style={style("text-sm", theme.mutedText)}>{eventDate}</Text>
        <Text style={style("text-sm mt-1", theme.text)}>{event.venue}</Text>
      </View>
    </Pressable>
  );
}
