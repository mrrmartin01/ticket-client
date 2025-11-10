import { LinearGradient } from "expo-linear-gradient";
import tw from "twrnc";

export default function ScreenWrapper({ isDark, children }: { isDark: boolean; children: React.ReactNode }) {
  return (
    <LinearGradient
      colors={isDark ? ["#0f172a", "#1e293b"] : ["#cefcdc", "#e0f2fe"]}
      start={{ x: 0, y: 0.6 }}
      end={{ x: 0, y: 0.1 }}
      style={tw`flex-1`}
    >
      {children}
    </LinearGradient>
  );
}