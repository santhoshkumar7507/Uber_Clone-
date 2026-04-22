import { router } from "expo-router";
import { View, Text, TouchableOpacity, ScrollView, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, User, Mail, Phone, MapPin, CheckCircle2 } from "lucide-react-native";
import { useAuth } from "@/components/MockAuth";

export default function PersonalInfo() {
  const { user } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex flex-row items-center p-5 border-b border-[#121212]">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-[#121212] rounded-full items-center justify-center border border-[#222]">
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-JakartaBold ml-5">Personal Info</Text>
      </View>

      <ScrollView className="flex-1 p-5">
        <View className="items-center mb-10 mt-5">
           <View className="relative">
             <View className="w-24 h-24 rounded-full bg-secondary items-center justify-center border-4 border-[#121212] shadow-xl">
               <Text className="text-white text-4xl font-JakartaBold">
                 {user?.firstName?.charAt(0) || 'U'}
               </Text>
             </View>
             <View className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 rounded-full border-4 border-black items-center justify-center">
               <CheckCircle2 size={16} color="white" />
             </View>
           </View>
           <Text className="text-white text-2xl font-JakartaBold mt-4">
             {user?.firstName} {user?.lastName}
           </Text>
           <Text className="text-accent font-JakartaMedium mt-1">Verified Member</Text>
        </View>

        <View className="bg-[#121212] rounded-[30px] border border-[#222] p-5 mb-10">
          <View className="mb-5 border-b border-[#222] pb-5">
            <View className="flex flex-row items-center mb-2">
              <User size={16} color="#858585" className="mr-2" />
              <Text className="text-[#858585] font-JakartaMedium">Full Name</Text>
            </View>
            <Text className="text-white text-lg font-JakartaSemiBold">{user?.firstName} {user?.lastName}</Text>
          </View>

          <View className="mb-5 border-b border-[#222] pb-5">
            <View className="flex flex-row items-center mb-2">
              <Mail size={16} color="#858585" className="mr-2" />
              <Text className="text-[#858585] font-JakartaMedium">Email Address</Text>
            </View>
            <Text className="text-white text-lg font-JakartaSemiBold">{user?.email}</Text>
          </View>

          <View className="mb-5 border-b border-[#222] pb-5">
            <View className="flex flex-row items-center mb-2">
              <Phone size={16} color="#858585" className="mr-2" />
              <Text className="text-[#858585] font-JakartaMedium">Phone Number</Text>
            </View>
            <Text className="text-white text-lg font-JakartaSemiBold">+1 (555) 123-4567</Text>
          </View>

          <View>
            <View className="flex flex-row items-center mb-2">
              <MapPin size={16} color="#858585" className="mr-2" />
              <Text className="text-[#858585] font-JakartaMedium">Home Address</Text>
            </View>
            <Text className="text-white text-lg font-JakartaSemiBold">123 Elite Avenue, NY</Text>
          </View>
        </View>

        <TouchableOpacity className="w-full bg-secondary p-5 rounded-full items-center justify-center shadow-xl shadow-blue-500/30 mb-10">
          <Text className="text-white font-JakartaBold text-lg">Edit Information</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
