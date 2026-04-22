import { useLocationStore } from "@/store";
import { router } from "expo-router";
import { Check, Info } from "lucide-react-native";
import { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const rideTypes = [
  {
    id: "uber-economy",
    title: "Uber Economy",
    price: "$12.50",
    time: "5 min",
    image: require("@/assets/uber_premium_car.png"), // Using same image for demo
  },
  {
    id: "uber-premium",
    title: "Uber Premium",
    price: "$25.00",
    time: "3 min",
    image: require("@/assets/uber_premium_car.png"),
  },
  {
    id: "uber-xl",
    title: "Uber XL",
    price: "$35.00",
    time: "7 min",
    image: require("@/assets/uber_xl_car.png"),
  },
];

const ConfirmRide = () => {
  const [selectedRide, setSelectedRide] = useState("uber-premium");

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="p-5 flex-1">
        <View className="flex flex-row items-center mb-10">
          <TouchableOpacity onPress={() => router.back()}>
            <Text className="text-white text-3xl">←</Text>
          </TouchableOpacity>
          <Text className="text-white text-2xl font-JakartaBold ml-5">
            Choose a ride
          </Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {rideTypes.map((ride) => (
            <TouchableOpacity
              key={ride.id}
              onPress={() => setSelectedRide(ride.id)}
              className={`flex flex-row items-center p-5 mb-5 rounded-3xl border-2 ${
                selectedRide === ride.id
                  ? "bg-secondary/10 border-secondary"
                  : "bg-[#121212] border-[#222]"
              }`}
            >
              <Image
                source={ride.image}
                className="w-24 h-16 mr-5"
                resizeMode="contain"
              />
              <View className="flex-1">
                <View className="flex flex-row items-center justify-between">
                  <Text className="text-white text-lg font-JakartaBold">
                    {ride.title}
                  </Text>
                  <Text className="text-white text-lg font-JakartaBold">
                    {ride.price}
                  </Text>
                </View>
                <View className="flex flex-row items-center mt-1">
                  <Text className="text-[#858585] text-sm">{ride.time} away</Text>
                  <View className="w-1 h-1 rounded-full bg-[#858585] mx-2" />
                  <Text className="text-[#858585] text-sm">4 seats</Text>
                </View>
              </View>
              {selectedRide === ride.id && (
                <View className="ml-3 bg-secondary rounded-full p-1">
                  <Check size={16} color="white" />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View className="mt-5">
           <View className="flex flex-row items-center justify-between mb-5 bg-[#121212] p-4 rounded-2xl border border-[#222]">
             <View className="flex flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-secondary/20 items-center justify-center mr-3">
                   <Text className="text-secondary font-bold">P</Text>
                </View>
                <Text className="text-white font-JakartaMedium">Personal • • • • 4242</Text>
             </View>
             <Info size={20} color="#858585" />
           </View>

          <TouchableOpacity
            onPress={() => router.push("/(root)/book-ride")}
            className="w-full bg-secondary p-5 rounded-full items-center justify-center shadow-lg shadow-blue-500/50"
          >
            <Text className="text-white text-lg font-JakartaBold">
              Confirm {rideTypes.find((r) => r.id === selectedRide)?.title}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ConfirmRide;
