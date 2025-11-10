import { View, TextInput } from "react-native";
import { style } from "twrnc";

type SearchTypes = {
  value: string;
  onChangeText: any;
  placeholder: string;
  theme: any;
};

export function SearchBar({
  value,
  onChangeText,
  placeholder,
  theme,
}: SearchTypes) {
  return (
    <View
      style={style(
        "rounded-full px-4 mb-3 border h-10",
        theme.card,
        theme.border
      )}
    >
      <TextInput
        placeholder={placeholder || "Search events..."}
        value={value}
        onChangeText={onChangeText}
        style={style("text-lg", theme.text)}
        placeholderTextColor={theme.placeholder}
      />
    </View>
  );
}
