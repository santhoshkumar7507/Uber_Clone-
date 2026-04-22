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
  Platform,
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
          <Text className="text-white text-xl font-JakartaBold">Your Location</Text>
        </View>

        <View className="flex-1 rounded-[30px] overflow-hidden border border-[#222]">
           {Platform.OS === "web" ? (
             <View className="flex-1 bg-[#1a1a1a] items-center justify-center relative">
               <View className="absolute inset-0 bg-[#000000] opacity-50 z-10" />
               <View className="z-20 items-center justify-center">
                  <MapIcon size={48} color="#2563eb" />
                  <Text className="text-white mt-4 font-JakartaMedium text-lg">Map View (Native Only)</Text>
                  <Text className="text-[#858585] mt-2 text-center max-w-[250px]">
                    Use the Expo Go app on your phone to view the interactive live map.
                  </Text>
               </View>
             </View>
           ) : (() => {
             const MapView = require("react-native-maps").default;
             return (
               <MapView 
                  style={{ flex: 1 }}
                  initialRegion={{
                    latitude: 37.78825,
                    longitude: -122.4324,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                  }}
                  userInterfaceStyle="dark"
                  showsUserLocation={true}
               />
             );
           })()}
           
           <View className="absolute bottom-5 left-5 right-5 z-30">
              <TouchableOpacity
                 onPress={() => router.push("/(root)/find-ride")}
                 className="bg-secondary p-5 rounded-full shadow-xl shadow-blue-500/30 flex flex-row justify-center items-center"
              >
                <Text className="text-white font-JakartaBold text-lg">Book a Ride Now</Text>
              </TouchableOpacity>
           </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Home;
