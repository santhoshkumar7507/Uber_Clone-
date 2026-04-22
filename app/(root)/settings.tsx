import { router } from "expo-router";
import { View, Text, TouchableOpacity, ScrollView, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Bell, Moon, Map, Languages, Lock, ChevronRight } from "lucide-react-native";

export default function Settings() {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex flex-row items-center p-5 border-b border-[#121212]">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-[#121212] rounded-full items-center justify-center border border-[#222]">
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-JakartaBold ml-5">Settings</Text>
      </View>

      <ScrollView className="flex-1 p-5">
        <Text className="text-[#858585] font-JakartaBold uppercase tracking-widest text-xs mb-3 ml-2">Preferences</Text>
        
        <View className="bg-[#121212] rounded-[30px] border border-[#222] p-5 mb-8">
          <View className="flex flex-row items-center justify-between border-b border-[#222] pb-5 mb-5">
            <View className="flex flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-blue-500/10 items-center justify-center mr-3">
                <Bell size={20} color="#2563eb" />
              </View>
              <Text className="text-white text-lg font-JakartaMedium">Push Notifications</Text>
            </View>
            <Switch value={true} trackColor={{ false: "#222", true: "#2563eb" }} />
          </View>

          <View className="flex flex-row items-center justify-between border-b border-[#222] pb-5 mb-5">
            <View className="flex flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-purple-500/10 items-center justify-center mr-3">
                <Moon size={20} color="#a855f7" />
              </View>
              <Text className="text-white text-lg font-JakartaMedium">Dark Mode</Text>
            </View>
            <Switch value={true} trackColor={{ false: "#222", true: "#2563eb" }} />
          </View>

          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-emerald-500/10 items-center justify-center mr-3">
                <Languages size={20} color="#10b981" />
              </View>
              <Text className="text-white text-lg font-JakartaMedium">Language</Text>
            </View>
            <View className="flex flex-row items-center">
              <Text className="text-[#858585] font-JakartaMedium mr-2">English</Text>
              <ChevronRight size={16} color="#666" />
            </View>
          </View>
        </View>

        <Text className="text-[#858585] font-JakartaBold uppercase tracking-widest text-xs mb-3 ml-2">Account Security</Text>
        
        <View className="bg-[#121212] rounded-[30px] border border-[#222] p-5 mb-10">
          <TouchableOpacity className="flex flex-row items-center justify-between border-b border-[#222] pb-5 mb-5">
            <View className="flex flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-amber-500/10 items-center justify-center mr-3">
                <Lock size={20} color="#f59e0b" />
              </View>
              <Text className="text-white text-lg font-JakartaMedium">Change Password</Text>
            </View>
            <ChevronRight size={16} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center">
              <View className="w-10 h-10 rounded-xl bg-red-500/10 items-center justify-center mr-3">
                <Map size={20} color="#ef4444" />
              </View>
              <Text className="text-red-500 text-lg font-JakartaMedium">Delete Account</Text>
            </View>
            <ChevronRight size={16} color="#666" />
          </TouchableOpacity>
        </View>

        <Text className="text-center text-[#666] font-JakartaMedium text-sm mb-10">Uber Elite v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
