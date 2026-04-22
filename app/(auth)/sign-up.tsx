import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View, Image } from "react-native";
import { useAuth } from "@/components/MockAuth";
import InputField from "@/components/InputField";
import CustomButton from "@/components/CustomButton";

const SignUp = () => {
  const { signIn } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onSignUpPress = async () => {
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
            Join Elite
          </Text>
        </View>

        <View className="p-5 mt-5">
          <InputField
            label="Name"
            placeholder="Enter your name"
            value={form.name}
            onChangeText={(value) => setForm({ ...form, name: value })}
          />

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
            title="Sign Up"
            onPress={onSignUpPress}
            className="mt-10 shadow-lg shadow-blue-500/50"
          />

          <TouchableOpacity
            onPress={() => router.push("/(auth)/sign-in")}
            className="mt-10 items-center"
          >
            <Text className="text-[#858585]">
              Already have an account?{" "}
              <Text className="text-secondary font-JakartaBold">Log In</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default SignUp;

