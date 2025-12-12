import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Animated, { FadeInDown } from "react-native-reanimated";

interface NewClaimScreenProps {
  navigation: any;
}

export default function NewClaimScreen({ navigation }: NewClaimScreenProps) {
  const [formData, setFormData] = useState({
    policyNumber: "",
    incidentDate: "",
    description: "",
    location: "",
    contactNumber: "",
  });

  const handleSubmit = () => {
    if (!formData.policyNumber || !formData.description) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    Alert.alert(
      "Claim Submitted",
      "Your claim has been submitted successfully. You will receive a confirmation email shortly.",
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
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#212121",
      marginBottom: 12,
    },
    inputContainer: {
      marginBottom: 12,
    },
    label: {
      fontSize: 16,
      fontWeight: "500",
      color: "#212121",
      marginBottom: 6,
    },
    input: {
      borderWidth: 1,
      borderColor: "#E0E0E0",
      borderRadius: 8,
      padding: 12,
      backgroundColor: "#FFFFFF",
      fontSize: 16,
      color: "#212121",
    },
    textArea: {
      minHeight: 100,
      textAlignVertical: "top",
    },
    submitButton: {
      backgroundColor: "#2196F3",
      borderRadius: 8,
      padding: 16,
      alignItems: "center",
      marginTop: 24,
    },
    submitButtonText: {
      fontSize: 18,
      fontWeight: "600",
      color: "#FFFFFF",
    },
    icon: {
      marginRight: 8,
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Claim Information</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Policy Number *</Text>
            <TextInput
              style={styles.input}
              value={formData.policyNumber}
              onChangeText={(text) =>
                setFormData({ ...formData, policyNumber: text })
              }
              placeholder="Enter your policy number"
              placeholderTextColor="#BDBDBD"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Incident Date</Text>
            <TextInput
              style={styles.input}
              value={formData.incidentDate}
              onChangeText={(text) =>
                setFormData({ ...formData, incidentDate: text })
              }
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#BDBDBD"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Location of Incident</Text>
            <TextInput
              style={styles.input}
              value={formData.location}
              onChangeText={(text) =>
                setFormData({ ...formData, location: text })
              }
              placeholder="Where did the incident occur?"
              placeholderTextColor="#BDBDBD"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Description *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={formData.description}
              onChangeText={(text) =>
                setFormData({ ...formData, description: text })
              }
              placeholder="Please describe what happened..."
              placeholderTextColor="#BDBDBD"
              multiline
              numberOfLines={4}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Contact Number</Text>
            <TextInput
              style={styles.input}
              value={formData.contactNumber}
              onChangeText={(text) =>
                setFormData({ ...formData, contactNumber: text })
              }
              placeholder="Your phone number"
              placeholderTextColor="#BDBDBD"
              keyboardType="phone-pad"
            />
          </View>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Submit Claim</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
