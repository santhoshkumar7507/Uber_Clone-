import { useLocationStore } from "@/store";
import { router } from "expo-router";
import { MapPin, Search } from "lucide-react-native";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FindRide = () => {
  const { userAddress, destinationAddress, setDestinationLocation } =
    useLocationStore();

  const handleDestinationPress = (location: any) => {
    // Mocking destination selection
    setDestinationLocation({
      latitude: 40.7128,
      longitude: -74.0060,
      address: "Times Square, NY",
    });
    router.push("/(root)/confirm-ride");
  };

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="p-5">
        <View className="flex flex-row items-center mb-10">
          <TouchableOpacity onPress={() => router.back()}>
            <Text className="text-white text-3xl">←</Text>
          </TouchableOpacity>
          <Text className="text-white text-2xl font-JakartaBold ml-5">
            Plan your ride
          </Text>
        </View>

        <View className="bg-[#121212] p-5 rounded-3xl border border-[#222]">
          <View className="flex flex-row items-center mb-5">
            <View className="w-4 h-4 rounded-full bg-secondary mr-3" />
            <View className="flex-1 border-b border-[#222] pb-3">
              <Text className="text-[#858585] text-xs uppercase mb-1">From</Text>
              <Text className="text-white font-JakartaMedium">
                {userAddress || "Current Location"}
              </Text>
            </View>
          </View>

          <View className="flex flex-row items-center">
            <MapPin size={16} color="#ef4444" className="mr-3" />
            <View className="flex-1">
              <Text className="text-[#858585] text-xs uppercase mb-1">To</Text>
              <TouchableOpacity onPress={() => handleDestinationPress({})}>
                 <Text className="text-[#666] font-JakartaMedium">
                   {destinationAddress || "Enter destination"}
                 </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View className="mt-10">
          <Text className="text-white text-xl font-JakartaBold mb-5">
            Recent Destinations
          </Text>
          {[
            { id: 1, title: "Home", sub: "123 Main St, Springfield" },
            { id: 2, title: "Work", sub: "456 Tech Park, Metropolis" },
          ].map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleDestinationPress(item)}
              className="flex flex-row items-center mb-5 bg-[#121212] p-4 rounded-2xl border border-[#222]"
            >
              <View className="w-10 h-10 rounded-full bg-[#222] items-center justify-center mr-4">
                <MapPin size={20} color="#858585" />
              </View>
              <View>
                <Text className="text-white font-JakartaBold">{item.title}</Text>
                <Text className="text-[#858585] text-sm">{item.sub}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default FindRide;
