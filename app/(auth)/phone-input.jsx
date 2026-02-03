import { Entypo, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PhoneInput = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [country, setCountry] = useState("India");

  return (
    <SafeAreaView className="flex-1 bg-[#131c22]">
      <View className="">
        <View className="flex-row justify-end my-2">
          <Entypo name="dots-three-vertical" size={20} color={"gray"} />
        </View>
        <View>
          <Text className="text-gray-200 text-2xl text-center">
            Enter your phone number
          </Text>
          <Text className="text-gray-400 p-7">
            Whatsapp will need to verify your phone number. Carrier charges may
            apply.
            <Text className="text-blue-500 font-semibold tracking-wide">
              {""} What's my number?
            </Text>
          </Text>

          <View className="p-7">
            <Pressable
              className="flex-row items-center justify-center border-b-2 border-gray-200"
              onPress={() => router.push("/select-country")}
            >
              <Text className="text-gray-400 text-center font-semibold text-xl my-4 p-2 border-b-2 border-gray-200">
                {country}
              </Text>
              <MaterialIcons name="arrow-drop-down" size={30} color="gray" />
            </Pressable>

            <View className="border flex-row gap-x-20">
              <TextInput
                className="border-b-2 border-gray-400 text-gray-200 text-xl"
                value={countryCode}
                onChangeText={setCountryCode}
                placeholder="+91"
                keyboardType="phone-pad"
                maxLength={4}
              />
              <TextInput
                className="border-b-2 border-gray-400 text-gray-200 text-xl"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                placeholder="Phone number"
                keyboardType="phone-pad"
                autoFocus
                maxLength={10}
              />
            </View>
          </View>
        </View>
      </View>

      <View className="p-7">
        <Pressable
          className="bg-gray-200 rounded-full p-4 my-4"
          onPress={() => router.push("/")}
        >
          <Text className="text-center text-black text-xl font-semibold">
            Next
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default PhoneInput;
