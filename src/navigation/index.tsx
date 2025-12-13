import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import { View, Text, StyleSheet } from "react-native";
import Animated, {
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { FontAwesome } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import HomeScreen from "../screens/HomeScreen";
import MyPoliciesScreen from "../screens/MyPoliciesScreen";
import ClaimsScreen from "../screens/ClaimsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import PolicyDetailScreen from "../screens/PolicyDetailScreen";
import HomeInsurancePolicyDetailScreen from "../screens/HomeInsurancePolicyDetailScreen";
import ClaimDetailScreen from "../screens/ClaimDetailScreen";
import NewClaimScreen from "../screens/NewClaimScreen";
import RenewPolicyScreen from "../screens/RenewPolicyScreen";
import SupportScreen from "../screens/SupportScreen";
import DocumentScreen from "../screens/DocumentScreen";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const TabIcon = ({
  iconName,
  label,
  color,
  focused,
}: {
  iconName: React.ComponentProps<typeof FontAwesome>["name"];
  label: string;
  color: string;
  focused: boolean;
}) => {
  return (
    <View style={styles.tabIconContainer}>
      <FontAwesome
        name={iconName}
        size={focused ? 26 : 24}
        color={focused ? "#3B82F6" : color}
      />
      <Text
        style={[
          styles.tabLabel,
          {
            color: focused ? "#3B82F6" : color,
            fontWeight: focused ? "600" : "400",
          },
        ]}
      >
        {label}
      </Text>
      {focused && <View style={styles.activeIndicator} />}
    </View>
  );
};

function TabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          {
            height: 80 + insets.bottom,
            paddingBottom: insets.bottom + 8,
          },
        ],
        tabBarActiveTintColor: "#3B82F6",
        tabBarInactiveTintColor: "#64748B",
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              iconName="home"
              label="Home"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="My Policies"
        component={MyPoliciesScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              iconName="shield"
              label="Policies"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Claims"
        component={ClaimsScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              iconName="file-text-o"
              label="Claims"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              iconName="user"
              label="Profile"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function Navigation() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerStyle: {
          backgroundColor: "#FFFFFF",
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: "600",
          color: "#212121",
        },
        headerTintColor: "#2196F3",
        cardStyle: { backgroundColor: "#FAFAFA" },
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Main"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PolicyDetail"
        component={PolicyDetailScreen}
        options={({ route }: any) => ({
          headerShown: false,
          title: route.params?.title || "Policy Details",
        })}
      />
      <Stack.Screen
        name="HomeInsurancePolicyDetail"
        component={HomeInsurancePolicyDetailScreen}
        options={({ route }: any) => ({
          headerShown: false,
          title: route.params?.title || "Home Insurance Details",
        })}
      />
      <Stack.Screen
        name="ClaimDetail"
        component={ClaimDetailScreen}
        options={({ route }: any) => ({
          headerShown: false,
          title: route.params?.title || "Claim Details",
        })}
      />
      <Stack.Screen
        name="NewClaim"
        component={NewClaimScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="RenewPolicy"
        component={RenewPolicyScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Support"
        component={SupportScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Documents"
        component={DocumentScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 10,
    paddingBottom: 8,
    paddingHorizontal: 12,
    minHeight: 60,
  },
  tabLabel: {
    fontSize: 11,
    marginTop: 4,
    letterSpacing: 0.3,
  },
  activeIndicator: {
    position: "absolute",
    bottom: 0,
    width: 32,
    height: 2,
    backgroundColor: "#3B82F6",
    borderRadius: 1,
  },
  tabBar: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -1 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
});
