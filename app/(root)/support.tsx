import { router } from "expo-router";
import { View, Text, TouchableOpacity, ScrollView, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, MessageSquare, Phone, FileText, HelpCircle, ChevronRight, MapPin, CreditCard, Star, Accessibility } from "lucide-react-native";

export default function Support() {
  const topics = [
    { title: "Help with a trip", icon: MapPin },
    { title: "Account and Payment Options", icon: CreditCard },
    { title: "A Guide to Elite", icon: Star },
    { title: "Accessibility", icon: Accessibility },
  ];

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex flex-row items-center p-5 border-b border-[#121212]">
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 bg-[#121212] rounded-full items-center justify-center border border-[#222]">
          <ArrowLeft size={20} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-xl font-JakartaBold ml-5">Help & Support</Text>
      </View>

      <ScrollView className="flex-1 p-5">
        <View className="bg-[#121212] border border-[#222] rounded-2xl flex flex-row items-center px-4 py-3 mb-8">
           <HelpCircle size={20} color="#858585" />
           <TextInput 
             placeholder="Search for help..." 
             placeholderTextColor="#858585" 
             className="flex-1 ml-3 text-white font-JakartaMedium" 
           />
        </View>

        <Text className="text-white text-xl font-JakartaBold mb-4">Contact Us</Text>
        
        <View className="flex flex-row justify-between mb-8">
          <TouchableOpacity className="flex-1 bg-[#121212] border border-[#222] rounded-2xl p-4 mr-2 items-center">
             <MessageSquare size={24} color="#2563eb" mb={8} />
             <Text className="text-white font-JakartaBold mt-2">Chat Support</Text>
             <Text className="text-[#858585] text-xs mt-1">24/7 Available</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 bg-[#121212] border border-[#222] rounded-2xl p-4 ml-2 items-center">
             <Phone size={24} color="#10b981" mb={8} />
             <Text className="text-white font-JakartaBold mt-2">Call Us</Text>
             <Text className="text-[#858585] text-xs mt-1">Direct Line</Text>
          </TouchableOpacity>
        </View>

        <Text className="text-white text-xl font-JakartaBold mb-4">All Topics</Text>
        
        <View className="bg-[#121212] rounded-[30px] border border-[#222] p-2 mb-10">
          {["Help with a trip", "Account and Payment", "A Guide to Elite", "Accessibility", "Safety Policies"].map((item, index) => (
             <TouchableOpacity key={index} className={`flex flex-row items-center justify-between p-4 ${index !== 4 ? 'border-b border-[#222]' : ''}`}>
               <Text className="text-white font-JakartaMedium text-lg">{item}</Text>
               <ChevronRight size={20} color="#666" />
             </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
