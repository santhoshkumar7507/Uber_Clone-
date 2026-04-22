import { router } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Animatable from "react-native-animatable";
import { ArrowLeft, Settings, Shield, User, CreditCard, HelpCircle } from "lucide-react-native";

export default function DummyPage() {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex flex-row items-center p-5 border-b border-[#121212]">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-[#121212] rounded-full items-center justify-center border border-[#222]">
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-JakartaBold ml-5">Feature Preview</Text>
      </View>

      <Animatable.View animation="fadeInUp" className="flex-1 items-center justify-center p-5">
        <Animatable.View animation="pulse" iterationCount="infinite" className="w-32 h-32 bg-secondary/10 rounded-full items-center justify-center border-4 border-secondary/20 mb-10">
          <Settings size={48} color="#2563eb" />
        </Animatable.View>

        <Text className="text-white text-3xl font-JakartaBold text-center mb-3">
          Coming Soon
        </Text>
        <Text className="text-[#858585] text-center text-lg max-w-[300px] mb-10">
          This premium feature is currently being polished for the final production release. Check back later!
        </Text>

        <TouchableOpacity
          onPress={() => router.back()}
          className="w-full bg-secondary p-5 rounded-full items-center justify-center shadow-xl shadow-blue-500/30"
        >
          <Text className="text-white font-JakartaBold text-lg">Go Back</Text>
        </TouchableOpacity>
      </Animatable.View>
    </SafeAreaView>
  );
}
