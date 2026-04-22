import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Animatable from "react-native-animatable";

const BookRide = () => {
  const [status, setStatus] = useState("searching");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStatus("found");
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-black items-center justify-center p-5">
      {status === "searching" ? (
        <View className="items-center justify-center">
          <Animatable.View
            animation="pulse"
            iterationCount="infinite"
            className="w-48 h-48 rounded-full bg-secondary/10 items-center justify-center border border-secondary/20"
          >
            <Animatable.View
              animation="pulse"
              iterationCount="infinite"
              delay={500}
              className="w-32 h-32 rounded-full bg-secondary/20 items-center justify-center border border-secondary/40"
            >
              <View className="w-16 h-16 rounded-full bg-secondary items-center justify-center shadow-lg shadow-blue-500">
                 <ActivityIndicator color="white" />
              </View>
            </Animatable.View>
          </Animatable.View>
          
          <Text className="text-white text-2xl font-JakartaBold mt-10 text-center">
            Finding your driver...
          </Text>
          <Text className="text-[#858585] text-center mt-3 mx-10">
            We're connecting you with the nearest premium driver for your luxury experience.
          </Text>

          <TouchableOpacity
            onPress={() => router.back()}
            className="mt-20 border border-[#222] px-10 py-4 rounded-full"
          >
            <Text className="text-white font-JakartaMedium">Cancel Ride</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View className="items-center justify-center w-full">
          <Animatable.View
            animation="zoomIn"
            className="bg-[#121212] w-full p-8 rounded-[40px] border border-[#222] items-center"
          >
            <View className="bg-accent/20 w-20 h-20 rounded-full items-center justify-center mb-5 border border-accent/40">
               <Text className="text-accent text-4xl">✓</Text>
            </View>
            <Text className="text-white text-3xl font-JakartaBold text-center mb-3">
              Driver Found!
            </Text>
            <Text className="text-[#858585] text-center mb-10">
              Your Uber Premium driver, <Text className="text-white font-bold">Alex</Text>, is 3 mins away in a <Text className="text-white font-bold">Black Tesla Model S</Text>.
            </Text>

            <TouchableOpacity
              onPress={() => router.replace("/(root)/(tabs)/home")}
              className="w-full bg-secondary p-5 rounded-full items-center justify-center"
            >
              <Text className="text-white text-lg font-JakartaBold">Track Ride</Text>
            </TouchableOpacity>
          </Animatable.View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default BookRide;
