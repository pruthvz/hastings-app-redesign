import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";

import Navigation from "./src/navigation";
import TextSizeProvider from "./src/context/TextSizeContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <TextSizeProvider>
        <NavigationContainer>
          <Navigation />
          <StatusBar />
        </NavigationContainer>
      </TextSizeProvider>
    </SafeAreaProvider>
  );
}
