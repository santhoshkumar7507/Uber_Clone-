import { MapPin, Calendar, Clock, DollarSign } from "lucide-react-native";
import { FlatList, Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const rideHistory = [
  {
    id: 1,
    destination: "Times Square, NY",
    date: "22 April 2026",
    time: "10:30 AM",
    price: "$25.00",
    status: "Completed",
    car: "Uber Premium",
    image: require("@/assets/uber_premium_car.png"),
  },
  {
    id: 2,
    destination: "Central Park, NY",
    date: "21 April 2026",
    time: "02:15 PM",
    price: "$15.50",
    status: "Completed",
    car: "Uber Economy",
    image: require("@/assets/uber_premium_car.png"),
  },
  {
    id: 3,
    destination: "JFK Airport, NY",
    date: "20 April 2026",
    time: "08:00 AM",
    price: "$55.00",
    status: "Completed",
    car: "Uber XL",
    image: require("@/assets/uber_xl_car.png"),
  },
];

const Rides = () => {
  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="p-5 flex-1">
        <Text className="text-white text-3xl font-JakartaBold mb-10">Ride History</Text>

        <FlatList
          data={rideHistory}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View className="bg-[#121212] border border-[#222] rounded-[30px] p-5 mb-5">
              <View className="flex flex-row items-center mb-5">
                <Image
                  source={item.image}
                  className="w-20 h-12 mr-4"
                  resizeMode="contain"
                />
                <View>
                  <Text className="text-white font-JakartaBold text-lg">{item.car}</Text>
                  <Text className="text-accent text-xs font-JakartaMedium">{item.status}</Text>
                </View>
              </View>

              <View className="flex flex-row items-center mb-3">
                <MapPin size={16} color="#858585" className="mr-3" />
                <Text className="text-white font-JakartaMedium flex-1" numberOfLines={1}>
                   {item.destination}
                </Text>
              </View>

              <View className="flex flex-row items-center justify-between border-t border-[#222] pt-4 mt-2">
                 <View className="flex flex-row items-center">
                    <Calendar size={14} color="#666" className="mr-1" />
                    <Text className="text-[#666] text-xs">{item.date}</Text>
                    <View className="w-1 h-1 rounded-full bg-[#333] mx-2" />
                    <Clock size={14} color="#666" className="mr-1" />
                    <Text className="text-[#666] text-xs">{item.time}</Text>
                 </View>
                 <Text className="text-white font-JakartaBold">{item.price}</Text>
              </View>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default Rides;
