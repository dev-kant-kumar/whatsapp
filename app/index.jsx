import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  return (
    <SafeAreaView className="flex-1 justify-between bg-[#131c22]">
      <View className="p-7 mt-60">
        <View className="my-5 flex-row justify-center">
          <FontAwesome name="whatsapp" size={80} color={"white"} />
        </View>
        <Text className="text-gray-300 text-2xl font-semibold text-center">
          WhatsApp Business
        </Text>
        <Text className="text-gray-400 my-2 tracking-wide">
          A simple, secure and reliable way for your business to connect with
          your customers
        </Text>
        <Text className="text-gray-400 text-sm my-4">
          To help improve experiences for you and your customers, WhatsApp's
          parent company Meta receives information like your business profile
          and catalog.
          <Text className="text-blue-500"> Learn more</Text>
        </Text>
      </View>

      <View className="p-7 my-10">
        <Text className="text-gray-400">
          Tap "Agree and continue" to accept the {""}
          <Text className="text-blue-500">
            WhatsApp Business Terms of Services.
          </Text>
        </Text>
        <Pressable
          className="bg-gray-200 rounded-full p-4 my-4"
          onPress={() => router.push("/phone-input")}
        >
          <Text className="text-center text-black text-xl font-semibold">
            Agree and continue
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Home;
