import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View, Image } from "react-native";
import { useAuth } from "@/components/MockAuth";
import InputField from "@/components/InputField";
import CustomButton from "@/components/CustomButton";

const SignIn = () => {
  const { signIn } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const onSignInPress = async () => {
    signIn();
    router.replace("/(root)/(tabs)/home");
  };

  return (
    <ScrollView className="flex-1 bg-black">
      <View className="flex-1">
        <View className="relative w-full h-[250px]">
          <Image
            source={require("@/assets/onboarding_bg.png")}
            className="z-0 w-full h-[250px]"
          />
          <Text className="text-3xl text-white font-JakartaBold absolute bottom-5 left-5">
            Welcome Back
          </Text>
        </View>

        <View className="p-5 mt-5">
          <InputField
            label="Email"
            placeholder="Enter your email"
            value={form.email}
            onChangeText={(value) => setForm({ ...form, email: value })}
          />

          <InputField
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
            value={form.password}
            onChangeText={(value) => setForm({ ...form, password: value })}
          />

          <CustomButton
            title="Log In"
            onPress={onSignInPress}
            className="mt-10 shadow-lg shadow-blue-500/50"
          />

          <TouchableOpacity
            onPress={() => router.push("/(auth)/sign-up")}
            className="mt-10 items-center"
          >
            <Text className="text-[#858585]">
              Don't have an account?{" "}
              <Text className="text-secondary font-JakartaBold">Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default SignIn;

