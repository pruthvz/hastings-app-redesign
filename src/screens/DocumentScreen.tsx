import React from "react";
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
import { LinearGradient } from "expo-linear-gradient";
import { FontAwesome } from "@expo/vector-icons";
import Animated, { FadeInUp, FadeInRight } from "react-native-reanimated";

interface DocumentScreenProps {
  navigation: any;
}

interface Document {
  id: string;
  title: string;
  type: string;
  date: string;
  size: string;
}

export default function DocumentScreen({ navigation }: DocumentScreenProps) {
  const documents: Document[] = [
    {
      id: "1",
      title: "Car Insurance Policy Certificate",
      type: "PDF",
      date: "15/11/2024",
      size: "2.3 MB",
    },
    {
      id: "2",
      title: "Home Insurance Policy Schedule",
      type: "PDF",
      date: "10/11/2024",
      size: "1.8 MB",
    },
    {
      id: "3",
      title: "Claim Form - Accident Report",
      type: "PDF",
      date: "05/11/2024",
      size: "945 KB",
    },
    {
      id: "4",
      title: "Payment Receipt - November",
      type: "PDF",
      date: "01/11/2024",
      size: "256 KB",
    },
  ];

  const handleDownload = (document: Document) => {
    Alert.alert(
      "Download Document",
      `Would you like to download "${document.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Download",
          onPress: () => {
            // In a real app, this would trigger the actual download
            Alert.alert("Success", "Document downloaded successfully!");
          },
        },
      ]
    );
  };

  const handleShare = (document: Document) => {
    Alert.alert(
      "Share Document",
      `Share "${document.title}" via email or messaging?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Email",
          onPress: () =>
            Alert.alert("Info", "Email sharing feature coming soon!"),
        },
        {
          text: "Message",
          onPress: () =>
            Alert.alert("Info", "Message sharing feature coming soon!"),
        },
      ]
    );
  };

  const getDocumentIcon = (type: string, title: string) => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes("policy") || titleLower.includes("certificate")) {
      return "file-text-o";
    } else if (titleLower.includes("claim") || titleLower.includes("accident")) {
      return "exclamation-triangle";
    } else if (titleLower.includes("receipt") || titleLower.includes("payment")) {
      return "credit-card";
    } else if (titleLower.includes("schedule")) {
      return "calendar";
    } else if (type.toLowerCase() === "pdf") {
      return "file-pdf-o";
    }
    return "file-text-o";
  };

  const getDocumentColor = (type: string, title: string) => {
    const titleLower = title.toLowerCase();
    if (titleLower.includes("policy") || titleLower.includes("certificate")) {
      return "#2563EB"; // Blue
    } else if (titleLower.includes("claim") || titleLower.includes("accident")) {
      return "#DC2626"; // Red
    } else if (titleLower.includes("receipt") || titleLower.includes("payment")) {
      return "#059669"; // Green
    } else if (titleLower.includes("schedule")) {
      return "#7C3AED"; // Purple
    }
    return "#6B7280"; // Gray
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#F8FAFC",
    },
    scrollView: {
      flex: 1,
    },
    header: {
      paddingHorizontal: 24,
      paddingTop: 16,
      paddingBottom: 24,
    },
    headerTitle: {
      fontSize: 32,
      fontWeight: "300",
      color: "#1E293B",
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 16,
      color: "#64748B",
    },
    section: {
      paddingHorizontal: 24,
      paddingBottom: 24,
    },
    documentItem: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#FFFFFF",
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 3,
    },
    documentIconContainer: {
      width: 56,
      height: 56,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 16,
    },
    documentInfo: {
      flex: 1,
      minWidth: 0,
      marginRight: 12,
    },
    documentTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: "#1E293B",
      marginBottom: 6,
    },
    documentMeta: {
      flexDirection: "row",
      alignItems: "center",
      flexWrap: "wrap",
    },
    metaItem: {
      marginRight: 12,
      marginBottom: 4,
      flexDirection: "row",
      alignItems: "center",
    },
    metaText: {
      fontSize: 13,
      color: "#64748B",
    },
    documentActions: {
      flexDirection: "row",
      alignItems: "center",
      flexShrink: 0,
    },
    actionButton: {
      width: 40,
      height: 40,
      borderRadius: 10,
      backgroundColor: "#F1F5F9",
      alignItems: "center",
      justifyContent: "center",
    },
    emptyState: {
      alignItems: "center",
      padding: 48,
      marginTop: 60,
    },
    emptyIconContainer: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: "#F1F5F9",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 20,
    },
    emptyText: {
      fontSize: 18,
      fontWeight: "600",
      color: "#475569",
      textAlign: "center",
      marginBottom: 8,
    },
    emptySubtext: {
      fontSize: 14,
      color: "#94A3B8",
      textAlign: "center",
      lineHeight: 20,
    },
  });

  return (
    <View style={styles.container}>
      {/* Subtle gradient overlay */}
      <LinearGradient
        colors={["#f8fafc", "#f1f5f9", "#e2e8f0"]}
        style={StyleSheet.absoluteFill}
      />

      <SafeAreaView style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Header */}
          <Animated.View entering={FadeInUp.duration(600)} style={styles.header}>
            <Text style={styles.headerTitle}>My Documents</Text>
            <Text style={styles.headerSubtitle}>
              {documents.length} {documents.length === 1 ? "document" : "documents"} available
            </Text>
          </Animated.View>

          {/* Documents List */}
          <View style={styles.section}>
            {documents.length > 0 ? (
              documents.map((document, index) => {
                const iconName = getDocumentIcon(document.type, document.title);
                const iconColor = getDocumentColor(document.type, document.title);
                const bgColor = iconColor + "15"; // 15% opacity

                return (
                  <Animated.View
                    key={document.id}
                    entering={FadeInRight.delay(index * 100).duration(400)}
                  >
                    <TouchableOpacity
                      style={styles.documentItem}
                      activeOpacity={0.7}
                      onPress={() => handleDownload(document)}
                    >
                      {/* Document Icon */}
                      <View
                        style={[
                          styles.documentIconContainer,
                          { backgroundColor: bgColor },
                        ]}
                      >
                        <FontAwesome name={iconName as any} size={24} color={iconColor} />
                      </View>

                      {/* Document Info */}
                      <View style={styles.documentInfo}>
                        <Text style={styles.documentTitle} numberOfLines={2}>
                          {document.title}
                        </Text>
                        <View style={styles.documentMeta}>
                          <View style={styles.metaItem}>
                            <FontAwesome
                              name="file-pdf-o"
                              size={12}
                              color="#64748B"
                              style={{ marginRight: 4 }}
                            />
                            <Text style={styles.metaText}>{document.type}</Text>
                          </View>
                          <View style={styles.metaItem}>
                            <FontAwesome
                              name="calendar"
                              size={12}
                              color="#64748B"
                              style={{ marginRight: 4 }}
                            />
                            <Text style={styles.metaText}>{document.date}</Text>
                          </View>
                          <View style={styles.metaItem}>
                            <FontAwesome
                              name="hdd-o"
                              size={12}
                              color="#64748B"
                              style={{ marginRight: 4 }}
                            />
                            <Text style={styles.metaText} numberOfLines={1}>
                              {document.size}
                            </Text>
                          </View>
                        </View>
                      </View>

                      {/* Action Buttons */}
                      <View style={styles.documentActions}>
                        <TouchableOpacity
                          style={[styles.actionButton, { marginRight: 8 }]}
                          onPress={() => handleShare(document)}
                          activeOpacity={0.7}
                        >
                          <FontAwesome name="share-alt" size={16} color="#475569" />
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={[
                            styles.actionButton,
                            { backgroundColor: "#2563EB" },
                          ]}
                          onPress={() => handleDownload(document)}
                          activeOpacity={0.7}
                        >
                          <FontAwesome name="download" size={16} color="#FFFFFF" />
                        </TouchableOpacity>
                      </View>
                    </TouchableOpacity>
                  </Animated.View>
                );
              })
            ) : (
              <Animated.View
                entering={FadeInUp.delay(200).duration(600)}
                style={styles.emptyState}
              >
                <View style={styles.emptyIconContainer}>
                  <FontAwesome name="folder-open" size={36} color="#94A3B8" />
                </View>
                <Text style={styles.emptyText}>No documents available</Text>
                <Text style={styles.emptySubtext}>
                  Your policy documents and receipts{"\n"}
                  will appear here when available.
                </Text>
              </Animated.View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
