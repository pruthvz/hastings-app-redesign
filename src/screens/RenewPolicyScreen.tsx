import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Animated, { FadeInUp } from "react-native-reanimated";

interface RenewPolicyScreenProps {
  navigation: any;
  route?: any;
}

export default function RenewPolicyScreen({
  navigation,
  route,
}: RenewPolicyScreenProps) {
  const policy = route?.params?.policy || {
    number: "POL-2024-001",
    type: "Car Insurance",
    expiryDate: "15/12/2024",
    premium: 485.99,
  };

  const [selectedOption, setSelectedOption] = useState("same");

  const handleRenewal = () => {
    Alert.alert(
      "Renewal Initiated",
      "Your policy renewal has been initiated. You will receive an email confirmation shortly.",
      [{ text: "OK", onPress: () => navigation.goBack() }]
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#FAFAFA",
    },
    scrollView: {
      flex: 1,
      padding: 16,
    },
    section: {
      backgroundColor: "#FFFFFF",
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#212121",
      marginBottom: 12,
    },
    policyInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
    },
    policyLabel: {
      fontSize: 16,
      fontWeight: "500",
      color: "#757575",
    },
    policyValue: {
      fontSize: 16,
      fontWeight: "500",
      color: "#212121",
    },
    premiumValue: {
      fontSize: 18,
      fontWeight: "600",
      color: "#2196F3",
    },
    optionButton: {
      borderWidth: 1,
      borderColor: "#E0E0E0",
      borderRadius: 8,
      padding: 12,
      marginBottom: 8,
      flexDirection: "row",
      alignItems: "center",
    },
    optionButtonSelected: {
      borderColor: "#2196F3",
      backgroundColor: "#E0F2FE",
    },
    optionText: {
      fontSize: 16,
      fontWeight: "500",
      color: "#212121",
      marginLeft: 8,
      flex: 1,
    },
    renewButton: {
      backgroundColor: "#2196F3",
      borderRadius: 8,
      padding: 16,
      alignItems: "center",
      marginTop: 24,
    },
    renewButtonText: {
      fontSize: 18,
      fontWeight: "600",
      color: "#FFFFFF",
    },
    warningBox: {
      backgroundColor: "#FEF3CD",
      borderColor: "#FDE68A",
      borderWidth: 1,
      borderRadius: 8,
      padding: 12,
      flexDirection: "row",
      alignItems: "center",
    },
    warningText: {
      fontSize: 14,
      color: "#92400E",
      marginLeft: 8,
      flex: 1,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Policy Details</Text>

          <View style={styles.policyInfo}>
            <Text style={styles.policyLabel}>Policy Number:</Text>
            <Text style={styles.policyValue}>{policy.number}</Text>
          </View>

          <View style={styles.policyInfo}>
            <Text style={styles.policyLabel}>Policy Type:</Text>
            <Text style={styles.policyValue}>{policy.type}</Text>
          </View>

          <View style={styles.policyInfo}>
            <Text style={styles.policyLabel}>Expiry Date:</Text>
            <Text style={styles.policyValue}>{policy.expiryDate}</Text>
          </View>

          <View style={styles.policyInfo}>
            <Text style={styles.policyLabel}>Current Premium:</Text>
            <Text style={styles.premiumValue}>£{policy.premium}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Renewal Options</Text>

          <TouchableOpacity
            style={[
              styles.optionButton,
              selectedOption === "same" && styles.optionButtonSelected,
            ]}
            onPress={() => setSelectedOption("same")}
          >
            <Text style={styles.optionText}>
              Renew with same coverage (£{policy.premium})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionButton,
              selectedOption === "modify" && styles.optionButtonSelected,
            ]}
            onPress={() => setSelectedOption("modify")}
          >
            <Text style={styles.optionText}>
              Modify coverage and renew (Contact required)
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionButton,
              selectedOption === "quote" && styles.optionButtonSelected,
            ]}
            onPress={() => setSelectedOption("quote")}
          >
            <Text style={styles.optionText}>
              Get new quote and compare (May take 1-2 days)
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.warningBox}>
          <Text style={styles.warningText}>
            Your current policy expires on {policy.expiryDate}. Renew before
            this date to avoid any gaps in coverage.
          </Text>
        </View>

        <TouchableOpacity style={styles.renewButton} onPress={handleRenewal}>
          <Text style={styles.renewButtonText}>Continue with Renewal</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
