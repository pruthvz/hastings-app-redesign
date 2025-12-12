import React from "react";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { useTheme } from "../context/ThemeContext";
import Badge from "./Badge";

type PolicyType = "car" | "home" | "travel" | "pet" | "van";

interface PolicyCardProps {
  id: string;
  title: string;
  policyNumber: string;
  renewal: string;
  type: PolicyType;
  status: "active" | "pending" | "expired";
  onPress: () => void;
  style?: any;
}

const getPolicyTypeIcon = (type: PolicyType) => {
  switch (type) {
    case "car":
      return "🚗";
    case "home":
      return "🏠";
    case "travel":
      return "🗺️";
    case "pet":
      return "🐕";
    case "van":
      return "🚛";
    default:
      return "🛡️";
  }
};

const getPolicyTypeColors = (type: PolicyType, theme: any) => {
  switch (type) {
    case "car":
      return [theme.colors.primary[600], theme.colors.primary[400]];
    case "home":
      return [theme.colors.secondary[600], theme.colors.secondary[400]];
    case "travel":
      return [theme.colors.accent[600], theme.colors.accent[400]];
    case "pet":
      return ["#FF7043", "#FFAB91"];
    case "van":
      return ["#5C6BC0", "#7986CB"];
    default:
      return [theme.colors.primary[600], theme.colors.primary[400]];
  }
};

const getStatusColor = (status: string, theme: any) => {
  switch (status) {
    case "active":
      return theme.colors.success[500];
    case "pending":
      return theme.colors.warning[500];
    case "expired":
      return theme.colors.error[500];
    default:
      return theme.colors.neutral[500];
  }
};

const PolicyCard: React.FC<PolicyCardProps> = ({
  id,
  title,
  policyNumber,
  renewal,
  type,
  status,
  onPress,
  style,
}) => {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    scale.value = withTiming(0.98, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 200 });
  };

  const policyColors = getPolicyTypeColors(type, theme);
  const iconName = getPolicyTypeIcon(type);
  const statusColor = getStatusColor(status, theme);

  return (
    <Animated.View
      style={[styles.cardContainer, animatedStyle, style]}
      entering={FadeIn.duration(400)}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.touchable}
      >
        <LinearGradient
          colors={policyColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientHeader}
        >
          <View style={styles.headerContent}>
            <Text style={styles.headerIcon}>{getPolicyTypeIcon(type)}</Text>
            <Text style={styles.headerTitle}>{title}</Text>
          </View>
        </LinearGradient>

        <View
          style={[styles.cardBody, { backgroundColor: theme.colors.surface }]}
        >
          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.colors.subtext }]}>
              Policy Number
            </Text>
            <Text style={[styles.value, { color: theme.colors.text }]}>
              {policyNumber}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={[styles.label, { color: theme.colors.subtext }]}>
              Renewal Date
            </Text>
            <Text style={[styles.value, { color: theme.colors.text }]}>
              {renewal}
            </Text>
          </View>

          <View style={styles.footer}>
            <Badge
              label={status.toUpperCase()}
              color={statusColor}
              textColor="white"
            />
            <Text
              style={[styles.chevron, { color: theme.colors.primary[500] }]}
            >
              ›
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: 16,
    marginVertical: 8,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  touchable: {
    flex: 1,
  },
  gradientHeader: {
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  headerTitle: {
    fontFamily: "Montserrat-Bold",
    fontSize: 18,
    color: "white",
  },
  cardBody: {
    padding: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  row: {
    marginBottom: 12,
  },
  label: {
    fontFamily: "Inter-Regular",
    fontSize: 12,
    marginBottom: 4,
  },
  value: {
    fontFamily: "Inter-SemiBold",
    fontSize: 16,
  },
  footer: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  chevron: {
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default PolicyCard;
