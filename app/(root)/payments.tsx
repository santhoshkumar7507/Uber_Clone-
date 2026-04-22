import { router } from "expo-router";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, CreditCard, Plus, CheckCircle2, Wallet, Receipt } from "lucide-react-native";

export default function Payments() {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex flex-row items-center p-5 border-b border-[#121212]">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-[#121212] rounded-full items-center justify-center border border-[#222]">
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-JakartaBold ml-5">Payments</Text>
      </View>

      <ScrollView className="flex-1 p-5">
        <View className="bg-secondary/20 rounded-[30px] p-6 mb-10 border border-secondary/30 relative overflow-hidden">
          <View className="absolute -right-10 -top-10 w-40 h-40 bg-secondary/20 rounded-full blur-2xl" />
          <View className="flex flex-row justify-between items-center mb-6">
            <Text className="text-white font-JakartaMedium text-lg">Elite Balance</Text>
            <Wallet size={24} color="#2563eb" />
          </View>
          <Text className="text-white text-5xl font-JakartaExtraBold mb-2">$145.50</Text>
          <Text className="text-secondary font-JakartaMedium">Available for your next ride</Text>
        </View>

        <Text className="text-white text-xl font-JakartaBold mb-5">Payment Methods</Text>
        
        <View className="bg-[#121212] rounded-[30px] border border-[#222] p-5 mb-5">
          <View className="flex flex-row items-center justify-between border-b border-[#222] pb-5 mb-5">
            <View className="flex flex-row items-center">
              <View className="w-12 h-12 bg-black rounded-full items-center justify-center border border-[#333]">
                <CreditCard size={20} color="#fff" />
              </View>
              <View className="ml-4">
                <Text className="text-white text-lg font-JakartaBold">•••• 4242</Text>
                <Text className="text-[#858585] text-sm">Visa • Expires 12/28</Text>
              </View>
            </View>
            <CheckCircle2 size={24} color="#10b981" />
          </View>

          <View className="flex flex-row items-center justify-between">
            <View className="flex flex-row items-center">
              <View className="w-12 h-12 bg-black rounded-full items-center justify-center border border-[#333]">
                <Text className="text-white font-JakartaBold">Pay</Text>
              </View>
              <View className="ml-4">
                <Text className="text-white text-lg font-JakartaBold">Apple Pay</Text>
                <Text className="text-[#858585] text-sm">Connected</Text>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity className="flex flex-row items-center justify-center bg-[#1a1a1a] p-5 rounded-full border border-[#333] border-dashed mb-10">
          <Plus size={20} color="#858585" className="mr-2" />
          <Text className="text-[#858585] font-JakartaBold text-lg">Add Payment Method</Text>
        </TouchableOpacity>

        <Text className="text-white text-xl font-JakartaBold mb-5">Recent Transactions</Text>
        
        {[1, 2].map((item) => (
          <View key={item} className="flex flex-row items-center justify-between bg-[#121212] p-4 rounded-2xl border border-[#222] mb-3">
            <View className="flex flex-row items-center">
              <View className="w-10 h-10 bg-black rounded-full items-center justify-center border border-[#333]">
                <Receipt size={16} color="#858585" />
              </View>
              <View className="ml-3">
                <Text className="text-white font-JakartaBold">Uber Premium</Text>
                <Text className="text-[#858585] text-xs">Yesterday</Text>
              </View>
            </View>
            <Text className="text-white font-JakartaBold">-$25.00</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
