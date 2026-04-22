import { useAuth } from "@/components/MockAuth";
import { useLocationStore } from "@/store";
import { router } from "expo-router";
import { Search, Map as MapIcon, Bell, Menu } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Location from "expo-location";

const Home = () => {
  const { user } = useAuth();
  const { setUserLocation, setDestinationLocation } = useLocationStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const requestLocation = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLoading(false);
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      const address = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      let locationAddress = "Unknown Location";
      if (address && address.length > 0) {
        const first = address[0];
        const namePart = first.name || first.street || first.city || "";
        const regionPart = first.region || first.country || "";
        locationAddress = `${namePart}${namePart && regionPart ? ", " : ""}${regionPart}`;
        if (!locationAddress) locationAddress = "Unknown Location";
      }

      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        address: locationAddress,
      });
      setLoading(false);
    };

    requestLocation();
  }, []);

  return (
    <SafeAreaView className="bg-black flex-1">
      <View className="flex flex-row items-center justify-between p-5">
        <View className="flex flex-row items-center">
          <View className="w-12 h-12 rounded-full bg-secondary items-center justify-center">
            <Text className="text-white text-lg font-JakartaBold">
              {user?.firstName?.charAt(0)}
            </Text>
          </View>
          <View className="ml-3">
            <Text className="text-white text-lg font-JakartaBold">
              Hi, {user?.firstName} 👋
            </Text>
            <Text className="text-[#858585] text-sm">Where are you going?</Text>
          </View>
        </View>
        <TouchableOpacity className="w-10 h-10 rounded-full bg-[#121212] items-center justify-center border border-[#222]">
          <Bell size={20} color="white" />
        </TouchableOpacity>
      </View>

      <View className="px-5 mt-5">
        <TouchableOpacity
          onPress={() => router.push("/(root)/find-ride")}
          className="flex flex-row items-center bg-[#121212] p-4 rounded-2xl border border-[#222]"
        >
          <Search size={20} color="#858585" />
          <Text className="text-[#858585] ml-3 font-JakartaMedium">
            Search destination...
          </Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 p-5 mt-5">
        <View className="flex flex-row items-center justify-between mb-5">
          <Text className="text-white text-xl font-JakartaBold">Recent Rides</Text>
          <TouchableOpacity>
            <Text className="text-secondary font-JakartaBold">See All</Text>
          </TouchableOpacity>
        </View>

        <View className="flex-1 items-center justify-center">
          <MapIcon size={64} color="#222" />
          <Text className="text-[#858585] mt-3">No recent rides found</Text>
          <TouchableOpacity
             onPress={() => router.push("/(root)/find-ride")}
             className="mt-5 bg-secondary px-6 py-3 rounded-full"
          >
            <Text className="text-white font-JakartaBold">Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Home;
