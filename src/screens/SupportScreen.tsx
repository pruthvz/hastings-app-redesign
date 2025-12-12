import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Animated, { FadeInUp } from "react-native-reanimated";

interface SupportScreenProps {
  navigation: any;
}

export default function SupportScreen({ navigation }: SupportScreenProps) {
  const handleCall = () => {
    Linking.openURL("tel:+441234567890");
  };

  const handleEmail = () => {
    Linking.openURL("mailto:support@hastingsdirect.com");
  };

  const handleChat = () => {
    // In a real app, this would open a chat interface
    alert("Chat feature coming soon!");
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
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#212121",
      marginBottom: 12,
    },
    contactOption: {
      flexDirection: "row",
      alignItems: "center",
      padding: 16,
      backgroundColor: "#FAFAFA",
      borderRadius: 8,
      marginBottom: 8,
    },
    contactText: {
      flex: 1,
      marginLeft: 12,
    },
    contactTitle: {
      fontSize: 16,
      fontWeight: "500",
      color: "#212121",
    },
    contactSubtitle: {
      fontSize: 14,
      color: "#757575",
      marginTop: 2,
    },
    faqItem: {
      marginBottom: 16,
    },
    faqQuestion: {
      fontSize: 16,
      fontWeight: "500",
      color: "#212121",
      marginBottom: 4,
    },
    faqAnswer: {
      fontSize: 14,
      color: "#757575",
      lineHeight: 20,
    },
    iconText: {
      fontSize: 24,
    },
    chevron: {
      fontSize: 20,
      color: "#BDBDBD",
      fontWeight: "bold",
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>

          <TouchableOpacity style={styles.contactOption} onPress={handleCall}>
            <Text style={styles.iconText}>📞</Text>
            <View style={styles.contactText}>
              <Text style={styles.contactTitle}>Phone Support</Text>
              <Text style={styles.contactSubtitle}>
                0123 456 7890 • Available 24/7
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactOption} onPress={handleEmail}>
            <Text style={styles.iconText}>✉️</Text>
            <View style={styles.contactText}>
              <Text style={styles.contactTitle}>Email Support</Text>
              <Text style={styles.contactSubtitle}>
                support@hastingsdirect.com
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactOption} onPress={handleChat}>
            <Text style={styles.iconText}>💬</Text>
            <View style={styles.contactText}>
              <Text style={styles.contactTitle}>Live Chat</Text>
              <Text style={styles.contactSubtitle}>
                Chat with our support team
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>How do I make a claim?</Text>
            <Text style={styles.faqAnswer}>
              You can submit a claim through the app by going to the Claims
              section and tapping "New Claim". Alternatively, you can call our
              24/7 claims hotline.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>How can I renew my policy?</Text>
            <Text style={styles.faqAnswer}>
              Go to "My Policies" and select the policy you want to renew.
              You'll see a "Renew" button which will guide you through the
              renewal process.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>
              Where can I find my policy documents?
            </Text>
            <Text style={styles.faqAnswer}>
              All your policy documents are available in the "Documents"
              section. You can view and download them anytime.
            </Text>
          </View>

          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>
              How do I update my personal details?
            </Text>
            <Text style={styles.faqAnswer}>
              Go to the Profile section where you can update your contact
              information, address, and other personal details.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
