import { router } from "expo-router";
import { View, Text, TouchableOpacity, ScrollView, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Shield, AlertTriangle, UserPlus, PhoneCall, ShieldAlert } from "lucide-react-native";

export default function Safety() {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex flex-row items-center p-5 border-b border-[#121212]">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-[#121212] rounded-full items-center justify-center border border-[#222]">
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-JakartaBold ml-5">Safety Features</Text>
      </View>

      <ScrollView className="flex-1 p-5">
        <View className="items-center mb-8 mt-5">
          <View className="w-20 h-20 bg-amber-500/10 rounded-full items-center justify-center border-2 border-amber-500/20 mb-4">
            <ShieldAlert size={40} color="#f59e0b" />
          </View>
          <Text className="text-white text-2xl font-JakartaBold">Safety First</Text>
          <Text className="text-[#858585] text-center mt-2 px-5">
            Your safety is our priority. Configure your preferences to ride with peace of mind.
          </Text>
        </View>

        <View className="bg-[#121212] rounded-[30px] border border-[#222] p-5 mb-5">
          <View className="flex flex-row items-center justify-between border-b border-[#222] pb-5 mb-5">
            <View className="flex-1 pr-5">
              <View className="flex flex-row items-center mb-1">
                <Shield size={18} color="#10b981" className="mr-2" />
                <Text className="text-white text-lg font-JakartaBold">Verify Your Ride</Text>
              </View>
              <Text className="text-[#858585] text-xs">Use a PIN to make sure you get in the right car.</Text>
            </View>
            <Switch value={true} trackColor={{ false: "#222", true: "#2563eb" }} />
          </View>

          <View className="flex flex-row items-center justify-between border-b border-[#222] pb-5 mb-5">
            <View className="flex-1 pr-5">
              <View className="flex flex-row items-center mb-1">
                <AlertTriangle size={18} color="#f59e0b" className="mr-2" />
                <Text className="text-white text-lg font-JakartaBold">RideCheck</Text>
              </View>
              <Text className="text-[#858585] text-xs">Get notifications if your ride goes off course or stops unexpectedly.</Text>
            </View>
            <Switch value={true} trackColor={{ false: "#222", true: "#2563eb" }} />
          </View>

          <View className="flex flex-row items-center justify-between">
            <View className="flex-1 pr-5">
              <View className="flex flex-row items-center mb-1">
                <UserPlus size={18} color="#858585" className="mr-2" />
                <Text className="text-white text-lg font-JakartaBold">Trusted Contacts</Text>
              </View>
              <Text className="text-[#858585] text-xs">Automatically share your trip status with family or friends.</Text>
            </View>
            <TouchableOpacity className="bg-secondary/20 px-3 py-1.5 rounded-full">
              <Text className="text-secondary font-JakartaBold text-xs">Manage</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity className="flex flex-row items-center justify-center bg-red-500/10 p-5 rounded-3xl border border-red-500/20 mb-10">
          <PhoneCall size={20} color="#ef4444" />
          <Text className="text-red-500 font-JakartaBold text-lg ml-3">Emergency Assistance</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
