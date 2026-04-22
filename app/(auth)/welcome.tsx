import { router } from "expo-router";
import { useRef, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";

const onboarding = [
  {
    id: 1,
    title: "Premium Rides, On Demand",
    description: "Experience the ultimate comfort with our fleet of high-end luxury vehicles.",
    image: require("@/assets/onboarding_bg.png"),
  },
  {
    id: 2,
    title: "Safe & Professional",
    description: "Our top-rated drivers ensure you reach your destination safely and on time.",
    image: require("@/assets/uber_premium_car.png"),
  },
  {
    id: 3,
    title: "Global Reach",
    description: "Book a ride anywhere in the world with just a single tap.",
    image: require("@/assets/uber_xl_car.png"),
  },
];

const Welcome = () => {
  const swiperRef = useRef<Swiper>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const isLastSlide = activeIndex === onboarding.length - 1;

  return (
    <SafeAreaView className="flex h-full items-center justify-between bg-black">
      <TouchableOpacity
        onPress={() => {
          router.replace("/(auth)/sign-up");
        }}
        className="w-full flex justify-end items-end p-5"
      >
        <Text className="text-white text-md font-JakartaBold">Skip</Text>
      </TouchableOpacity>

      <Swiper
        ref={swiperRef}
        loop={false}
        dot={
          <View className="w-[32px] h-[4px] mx-1 bg-[#222] rounded-full" />
        }
        activeDot={
          <View className="w-[32px] h-[4px] mx-1 bg-secondary rounded-full" />
        }
        onIndexChanged={(index) => setActiveIndex(index)}
      >
        {onboarding.map((item) => (
          <View key={item.id} className="flex items-center justify-center p-5">
            <Image
              source={item.image}
              className="w-full h-[300px]"
              resizeMode="contain"
            />
            <View className="flex flex-row items-center justify-center w-full mt-10">
              <Text className="text-white text-3xl font-bold text-center mx-10">
                {item.title}
              </Text>
            </View>
            <Text className="text-md font-JakartaSemiBold text-center text-[#858585] mx-10 mt-3">
              {item.description}
            </Text>
          </View>
        ))}
      </Swiper>

      <TouchableOpacity
        onPress={() =>
          isLastSlide
            ? router.replace("/(auth)/sign-up")
            : swiperRef.current?.scrollBy(1)
        }
        className="w-11/12 bg-secondary p-5 rounded-full mb-10 items-center justify-center"
      >
        <Text className="text-white text-lg font-JakartaBold">
          {isLastSlide ? "Get Started" : "Next"}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Welcome;
