import { MessageSquare, Phone, MoreVertical, Send } from "lucide-react-native";
import { useState, useRef } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Chat = () => {
  const flatListRef = useRef<FlatList>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your driver. I'm arriving at your location in 2 minutes.",
      sender: "driver",
      time: "10:00 AM",
    },
    {
      id: 2,
      text: "Great, I'll be there in a minute. I'm wearing a black jacket.",
      sender: "user",
      time: "10:01 AM",
    },
    {
      id: 3,
      text: "Perfect, I see you. I'm in the black sedan.",
      sender: "driver",
      time: "10:02 AM",
    },
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;
    const newMessage = {
      id: messages.length + 1,
      text: message,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMessage]);
    setMessage("");
  };

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex flex-row items-center justify-between p-5 border-b border-[#121212]">
        <View className="flex flex-row items-center">
          <View className="w-12 h-12 rounded-full bg-[#121212] items-center justify-center border border-[#222] mr-3 overflow-hidden">
             <Image source={{ uri: "https://i.pravatar.cc/100" }} className="w-full h-full" />
          </View>
          <View>
            <Text className="text-white font-JakartaBold text-lg">Alex (Driver)</Text>
            <Text className="text-accent text-xs font-JakartaMedium">Online • Tesla Model S</Text>
          </View>
        </View>
        <View className="flex flex-row items-center">
          <TouchableOpacity className="w-10 h-10 rounded-full bg-[#121212] items-center justify-center border border-[#222] mr-3">
            <Phone size={20} color="white" />
          </TouchableOpacity>
          <TouchableOpacity>
            <MoreVertical size={20} color="#858585" />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        className="flex-1 p-5"
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => (
          <View
            className={`mb-5 max-w-[80%] ${
              item.sender === "user" ? "self-end" : "self-start"
            }`}
          >
            <View
              className={`p-4 rounded-3xl ${
                item.sender === "user"
                  ? "bg-secondary rounded-tr-none"
                  : "bg-[#121212] border border-[#222] rounded-tl-none"
              }`}
            >
              <Text className="text-white font-JakartaMedium">{item.text}</Text>
            </View>
            <Text
              className={`text-[#666] text-[10px] mt-1 ${
                item.sender === "user" ? "text-right" : "text-left"
              }`}
            >
              {item.time}
            </Text>
          </View>
        )}
      />

      {Platform.OS === "web" ? (
        <View className="p-5 flex flex-row items-center bg-black border-t border-[#121212]">
          <View className="flex-1 bg-[#121212] border border-[#222] rounded-full px-5 py-2 mr-3">
            <TextInput
              placeholder="Type a message..."
              placeholderTextColor="#666"
              className="text-white h-10"
              value={message}
              onChangeText={setMessage}
              onSubmitEditing={sendMessage}
            />
          </View>
          <TouchableOpacity
            onPress={sendMessage}
            className="w-12 h-12 bg-secondary rounded-full items-center justify-center z-10"
          >
            <Send size={20} color="white" />
          </TouchableOpacity>
        </View>
      ) : (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={100}
        >
          <View className="p-5 flex flex-row items-center bg-black border-t border-[#121212]">
            <View className="flex-1 bg-[#121212] border border-[#222] rounded-full px-5 py-2 mr-3">
              <TextInput
                placeholder="Type a message..."
                placeholderTextColor="#666"
                className="text-white h-10"
                value={message}
                onChangeText={setMessage}
                onSubmitEditing={sendMessage}
              />
            </View>
            <TouchableOpacity
              onPress={sendMessage}
              className="w-12 h-12 bg-secondary rounded-full items-center justify-center"
            >
              <Send size={20} color="white" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
};

export default Chat;
