import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeInUp,
  FadeOutDown,
  Layout,
} from "react-native-reanimated";

const AIAssistant = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const suggestions = [
    "How do I submit a claim?",
    "When does my policy expire?",
    "Update my address",
    "Get a quote for home insurance",
  ];

  const styles = StyleSheet.create({
    container: {
      backgroundColor: "#FFFFFF",
      borderRadius: 16,
      padding: 16,
      margin: 16,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 12,
      elevation: 5,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 12,
    },
    icon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: "#E3F2FD",
      alignItems: "center",
      justifyContent: "center",
      marginRight: 12,
    },
    title: {
      fontSize: 18,
      fontWeight: "600",
      color: "#212121",
      flex: 1,
    },
    expandButton: {
      padding: 4,
    },
    subtitle: {
      fontSize: 14,
      color: "#757575",
      marginBottom: 16,
    },
    suggestion: {
      backgroundColor: "#F5F5F5",
      borderRadius: 8,
      padding: 12,
      marginBottom: 8,
      flexDirection: "row",
      alignItems: "center",
    },
    suggestionText: {
      fontSize: 14,
      color: "#212121",
      flex: 1,
    },
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => setIsExpanded(!isExpanded)}
        activeOpacity={0.7}
      >
        <View style={styles.icon}>
          {/* Feather icon will be removed as per the instructions */}
        </View>
        <Text style={styles.title}>AI Assistant</Text>
        <TouchableOpacity style={styles.expandButton}>
          {/* Feather icon will be removed as per the instructions */}
        </TouchableOpacity>
      </TouchableOpacity>

      {isExpanded && (
        <>
          <Text style={styles.subtitle}>
            Hi! I'm here to help. Try asking me about:
          </Text>
          {suggestions.map((suggestion, index) => (
            <TouchableOpacity
              key={index}
              style={styles.suggestion}
              activeOpacity={0.7}
            >
              <Text style={styles.suggestionText}>{suggestion}</Text>
              {/* Feather icon will be removed as per the instructions */}
            </TouchableOpacity>
          ))}
        </>
      )}
    </View>
  );
};

export default AIAssistant;
