import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp, FadeInRight } from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

interface Document {
  id: string;
  title: string;
  type: string;
  date: string;
  size: string;
  category: "policy" | "claim" | "payment" | "other";
}

export default function DocumentScreen() {
  const navigation = useNavigation<any>();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const documents: Document[] = [
    {
      id: "1",
      title: "Car Insurance Policy Certificate",
      type: "PDF",
      date: "15/11/2024",
      size: "2.3 MB",
      category: "policy",
    },
    {
      id: "2",
      title: "Home Insurance Policy Schedule",
      type: "PDF",
      date: "10/11/2024",
      size: "1.8 MB",
      category: "policy",
    },
    {
      id: "3",
      title: "Claim Form - Accident Report",
      type: "PDF",
      date: "05/11/2024",
      size: "945 KB",
      category: "claim",
    },
    {
      id: "4",
      title: "Payment Receipt - November 2024",
      type: "PDF",
      date: "01/11/2024",
      size: "256 KB",
      category: "payment",
    },
    {
      id: "5",
      title: "Car Insurance Renewal Notice",
      type: "PDF",
      date: "28/10/2024",
      size: "1.2 MB",
      category: "policy",
    },
    {
      id: "6",
      title: "Payment Receipt - October 2024",
      type: "PDF",
      date: "12/10/2024",
      size: "248 KB",
      category: "payment",
    },
  ];

  const categories = [
    { id: null, label: "All Documents", icon: "folder" },
    { id: "policy", label: "Policies", icon: "file-text" },
    { id: "claim", label: "Claims", icon: "exclamation-triangle" },
    { id: "payment", label: "Payments", icon: "credit-card" },
  ];

  const filteredDocuments = selectedCategory
    ? documents.filter((doc) => doc.category === selectedCategory)
    : documents;

  const getDocumentIcon = (category: string) => {
    switch (category) {
      case "policy":
        return "file-text";
      case "claim":
        return "exclamation-triangle";
      case "payment":
        return "credit-card";
      default:
        return "file-pdf-o";
    }
  };

  const getDocumentColor = (category: string) => {
    switch (category) {
      case "policy":
        return { icon: "#2563EB", bg: "#EFF6FF" };
      case "claim":
        return { icon: "#DC2626", bg: "#FEF2F2" };
      case "payment":
        return { icon: "#059669", bg: "#ECFDF5" };
      default:
        return { icon: "#6B7280", bg: "#F3F4F6" };
    }
  };

  const handleDownload = (document: Document) => {
    Alert.alert(
      "Download Document",
      `Would you like to download "${document.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Download",
          onPress: () => {
            Alert.alert("Success", "Document downloaded successfully!");
          },
        },
      ]
    );
  };

  const handleShare = (document: Document) => {
    Alert.alert(
      "Share Document",
      `Share "${document.title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Share",
          onPress: () =>
            Alert.alert("Info", "Sharing feature coming soon!"),
        },
      ]
    );
  };

  const handleUpload = () => {
    Alert.alert(
      "Upload Document",
      "Choose a document to upload",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Choose File",
          onPress: () =>
            Alert.alert("Info", "File picker will open here"),
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      <SafeAreaView className="flex-1" edges={["top"]}>
        {/* Top Navigation Bar */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-10 h-10 items-center justify-center"
          >
            <FontAwesome name="arrow-left" size={20} color="#2563EB" />
          </TouchableOpacity>

          <Text className="text-xl font-bold text-gray-900">My Documents</Text>

          <TouchableOpacity
            onPress={handleUpload}
            className="w-10 h-10 items-center justify-center"
          >
            <FontAwesome name="plus" size={20} color="#2563EB" />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {/* Header Section */}
          <Animated.View entering={FadeInUp.duration(600)} className="px-6 pt-6 pb-4">
            <View className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
              <View className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-3xl font-light text-gray-900 mb-2">
                    My Documents
                  </Text>
                  <Text className="text-base text-gray-500">
                    {filteredDocuments.length}{" "}
                    {filteredDocuments.length === 1 ? "document" : "documents"} available
                  </Text>
                </View>
                <TouchableOpacity
                  className="w-12 h-12 bg-blue-100 rounded-full items-center justify-center"
                  onPress={handleUpload}
                >
                  <FontAwesome name="upload" size={18} color="#2563EB" />
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>

          {/* Category Filters */}
          <Animated.View
            entering={FadeInUp.delay(200).duration(600)}
            className="px-6 mb-6 mt-4"
          >
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 24 }}
            >
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id || "all"}
                  className={`px-4 py-3 rounded-xl mr-3 ${
                    selectedCategory === category.id
                      ? "bg-blue-600"
                      : "bg-white/95 backdrop-blur-sm border border-gray-200"
                  }`}
                  style={{
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity:
                      selectedCategory === category.id ? 0.2 : 0.05,
                    shadowRadius: 8,
                    elevation: selectedCategory === category.id ? 6 : 2,
                  }}
                  onPress={() => setSelectedCategory(category.id)}
                >
                  <View className="flex-row items-center">
                    <FontAwesome
                      name={category.icon as any}
                      size={16}
                      color={
                        selectedCategory === category.id ? "#FFFFFF" : "#6B7280"
                      }
                    />
                    <Text
                      className={`font-medium ml-2 ${
                        selectedCategory === category.id
                          ? "text-white"
                          : "text-gray-700"
                      }`}
                    >
                      {category.label}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Documents List */}
          <Animated.View
            entering={FadeInUp.delay(300).duration(600)}
            className="px-6"
          >
            {filteredDocuments.length > 0 ? (
              filteredDocuments.map((document, index) => {
                const colors = getDocumentColor(document.category);
                const iconName = getDocumentIcon(document.category);

                return (
                  <Animated.View
                    key={document.id}
                    entering={FadeInRight.delay(400 + index * 100).duration(400)}
                    className="mb-4"
                  >
                    <View
                      className="bg-white rounded-2xl p-5"
                      style={{
                        shadowColor: "#000",
                        shadowOffset: { width: 0, height: 2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 12,
                        elevation: 4,
                      }}
                    >
                      <View className="flex-row items-start">
                        {/* Document Icon */}
                        <View
                          className="w-14 h-14 rounded-xl items-center justify-center mr-4"
                          style={{ backgroundColor: colors.bg }}
                        >
                          <FontAwesome
                            name={iconName as any}
                            size={24}
                            color={colors.icon}
                          />
                        </View>

                        {/* Document Info */}
                        <View className="flex-1">
                          <Text className="text-lg font-semibold text-gray-900 mb-2">
                            {document.title}
                          </Text>
                          <View className="flex-row items-center flex-wrap">
                            <View className="flex-row items-center mr-4 mb-2">
                              <FontAwesome
                                name="file-pdf-o"
                                size={12}
                                color="#6B7280"
                              />
                              <Text className="text-gray-500 text-sm ml-1.5">
                                {document.type}
                              </Text>
                            </View>
                            <View className="flex-row items-center mr-4 mb-2">
                              <FontAwesome
                                name="calendar"
                                size={12}
                                color="#6B7280"
                              />
                              <Text className="text-gray-500 text-sm ml-1.5">
                                {document.date}
                              </Text>
                            </View>
                            <View className="flex-row items-center mb-2">
                              <FontAwesome
                                name="hdd-o"
                                size={12}
                                color="#6B7280"
                              />
                              <Text className="text-gray-500 text-sm ml-1.5">
                                {document.size}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </View>

                      {/* Action Buttons */}
                      <View className="flex-row items-center justify-end mt-4 pt-4 border-t border-gray-100">
                        <TouchableOpacity
                          className="flex-row items-center mr-4 px-4 py-2 rounded-lg bg-gray-100"
                          onPress={() => handleShare(document)}
                          activeOpacity={0.7}
                        >
                          <FontAwesome
                            name="share-alt"
                            size={14}
                            color="#6B7280"
                          />
                          <Text className="text-gray-700 font-medium text-sm ml-2">
                            Share
                          </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                          className="flex-row items-center px-4 py-2 rounded-lg"
                          style={{ backgroundColor: colors.icon }}
                          onPress={() => handleDownload(document)}
                          activeOpacity={0.8}
                        >
                          <FontAwesome name="download" size={14} color="#FFFFFF" />
                          <Text className="text-white font-semibold text-sm ml-2">
                            Download
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Animated.View>
                );
              })
            ) : (
              <Animated.View
                entering={FadeInUp.delay(400).duration(600)}
                className="items-center py-16"
              >
                <View className="w-20 h-20 bg-gray-100 rounded-full items-center justify-center mb-4">
                  <FontAwesome name="folder-open" size={36} color="#9CA3AF" />
                </View>
                <Text className="text-xl font-semibold text-gray-900 mb-2">
                  No documents found
                </Text>
                <Text className="text-gray-500 text-center text-sm">
                  {selectedCategory
                    ? `No ${categories.find((c) => c.id === selectedCategory)?.label.toLowerCase()} documents available`
                    : "Your policy documents and receipts will appear here when available."}
                </Text>
                <TouchableOpacity
                  className="mt-6 bg-blue-600 rounded-xl px-6 py-3"
                  onPress={handleUpload}
                  activeOpacity={0.8}
                >
                  <Text className="text-white font-semibold">Upload Document</Text>
                </TouchableOpacity>
              </Animated.View>
            )}
          </Animated.View>
        </ScrollView>

        {/* Floating Upload Button */}
        {filteredDocuments.length > 0 && (
          <TouchableOpacity
            className="absolute bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full items-center justify-center"
            onPress={handleUpload}
            activeOpacity={0.8}
            style={{
              shadowColor: "#2563EB",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 12,
              elevation: 8,
            }}
          >
            <FontAwesome name="upload" size={20} color="white" />
          </TouchableOpacity>
        )}
      </SafeAreaView>
    </View>
  );
}
