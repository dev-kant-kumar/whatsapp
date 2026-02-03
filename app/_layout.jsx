import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "../global.css";

const RootLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Home", headerShown: false }}
      />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <StatusBar />
    </Stack>
  );
};

export default RootLayout;
