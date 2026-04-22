import { useAuth } from "@/components/MockAuth";
import { router } from "expo-router";
import { LogOut, Settings, User, CreditCard, Shield, HelpCircle } from "lucide-react-native";
import { ScrollView, Text, TouchableOpacity, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  const { user, signOut } = useAuth();

  const handleSignOut = () => {
    signOut();
    router.replace("/(auth)/welcome");
  };

  const sections = [
    { id: 1, title: "Personal Info", icon: User, color: "#2563eb", route: "/(root)/personal-info" },
    { id: 2, title: "Payments", icon: CreditCard, color: "#10b981", route: "/(root)/payments" },
    { id: 3, title: "Safety", icon: Shield, color: "#f59e0b", route: "/(root)/safety" },
    { id: 4, title: "Support", icon: HelpCircle, color: "#6366f1", route: "/(root)/support" },
    { id: 5, title: "Settings", icon: Settings, color: "#858585", route: "/(root)/settings" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-black">
      <ScrollView className="p-5">
        <View className="items-center mt-10 mb-10">
          <View className="w-24 h-24 rounded-full bg-secondary items-center justify-center border-4 border-[#121212] shadow-xl">
             <Text className="text-white text-4xl font-JakartaBold">
               {user?.firstName?.charAt(0)}
             </Text>
          </View>
          <Text className="text-white text-2xl font-JakartaBold mt-5">
            {user?.firstName} {user?.lastName}
          </Text>
          <Text className="text-[#858585] text-md">{user?.email}</Text>
        </View>

        <View className="bg-[#121212] rounded-[30px] border border-[#222] p-5">
          {sections.map((section, index) => (
            <TouchableOpacity
              key={section.id}
              onPress={() => router.push(section.route as any)}
              className={`flex flex-row items-center justify-between py-5 ${
                index !== sections.length - 1 ? "border-b border-[#222]" : ""
              }`}
            >
              <View className="flex flex-row items-center">
                <View
                  className="w-10 h-10 rounded-2xl items-center justify-center mr-4"
                  style={{ backgroundColor: `${section.color}20` }}
                >
                  <section.icon size={20} color={section.color} />
                </View>
                <Text className="text-white text-lg font-JakartaMedium">
                  {section.title}
                </Text>
              </View>
              <Text className="text-[#666] text-xl">→</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={handleSignOut}
          className="mt-10 flex flex-row items-center justify-center bg-red-500/10 p-5 rounded-3xl border border-red-500/20"
        >
          <LogOut size={20} color="#ef4444" />
          <Text className="text-red-500 font-JakartaBold text-lg ml-3">
            Sign Out
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
