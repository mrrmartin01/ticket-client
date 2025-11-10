import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  TextInputProps,
} from "react-native";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import tw from "twrnc";
import { useColorScheme } from "@/hooks/use-color-scheme";
import ScreenWrapper from "@/components/screenWrapper";

export default function SignUp() {
  const theme = useColorScheme() ?? "light";
  const isDark = theme === "dark";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const fields: ({
    field: keyof typeof formData;
    placeholder: string;
  } & Pick<TextInputProps, "keyboardType" | "secureTextEntry">)[] = [
    { field: "firstName", placeholder: "First name" },
    { field: "lastName", placeholder: "Last name" },
    { field: "email", placeholder: "Email", keyboardType: "email-address" },
    { field: "password", placeholder: "Password", secureTextEntry: true },
  ];

  const inputStyle = [
    tw`rounded-2xl p-4 mb-4 text-base border`,
    isDark
      ? tw`border-slate-600 bg-slate-800 text-slate-50`
      : tw`border-slate-300 bg-white text-slate-900`,
    Platform.OS === "ios" ? tw`shadow-md` : { elevation: 3 },
  ];

  const textColor = isDark ? tw`text-slate-50` : tw`text-slate-900`;
  const subTextColor = isDark ? tw`text-slate-400` : tw`text-slate-600`;
  const accent = isDark ? tw`text-green-400` : tw`text-green-500`;

  return (
    <ScreenWrapper isDark={isDark}>
      <SafeAreaView style={tw`flex-1`}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={tw`flex-1`}
        >
          <ScrollView
            contentContainerStyle={tw`flex-grow justify-center items-center px-6 py-8`}
            keyboardShouldPersistTaps="handled"
          >
            <Text
              style={[tw`text-4xl font-extrabold mb-3`, textColor]}
              selectionColor={isDark ? "#f1f5f9" : "#0f172a"}
            >
              Create an Account
            </Text>

            <Text style={[tw`text-lg mb-10 font-medium`, subTextColor]}>
              Sign up to get started
            </Text>

            <View style={tw`w-full max-w-md`}>
              {fields.map(({ field, placeholder, ...rest }) => (
                <TextInput
                  key={field}
                  style={inputStyle}
                  placeholder={placeholder}
                  placeholderTextColor={isDark ? "#94a3b8" : "#475569"}
                  value={formData[field]}
                  onChangeText={(text) => handleChange(field, text)}
                  autoCapitalize="none"
                  autoCorrect={false}
                  {...rest}
                />
              ))}
            </View>

            <TouchableOpacity
              style={[
                tw`bg-teal-400 border-2 border-teal-500 rounded-3xl py-4 w-full max-w-md items-center mb-6`,
                Platform.OS === "ios" ? tw`shadow-md` : { elevation: 4 },
              ]}
              onPress={() => console.log("Submitting:", formData)}
              activeOpacity={0.8}
            >
              <Text style={tw`text-teal-900 text-lg font-semibold`}>
                Sign Up
              </Text>
            </TouchableOpacity>

            <View style={tw`flex-row justify-center mb-6`}>
              <Text style={[tw`text-base font-medium`, subTextColor]}>
                Already have an account?{" "}
              </Text>
              <Link href="/(auth)" asChild>
                <TouchableOpacity>
                  <Text style={[tw`text-base font-semibold underline`, accent]}>
                    Sign In
                  </Text>
                </TouchableOpacity>
              </Link>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ScreenWrapper>
  );
}