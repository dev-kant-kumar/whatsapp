import { Stack } from "expo-router";
const _layout = () => {
  return (
    <Stack>
      <Stack.Screen name="phone-input" options={{ headerShown: false }} />
      <Stack.Screen
        name="select-country"
        options={{
          title: "Choose a country",
          headerSearchBarOptions: true,
        }}
      />
    </Stack>
  );
};

export default _layout;
