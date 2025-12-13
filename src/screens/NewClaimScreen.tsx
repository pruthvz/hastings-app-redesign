import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  Image,
  Platform,
  Keyboard,
  KeyboardAvoidingView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp, FadeInRight } from "react-native-reanimated";
import { FontAwesome } from "@expo/vector-icons";

const claimTypes = [
  {
    id: "accident",
    title: "Accident",
    description: "Collision or crash",
    icon: "car",
    color: "#DC2626",
    bgColor: "#FEF2F2",
  },
  {
    id: "theft",
    title: "Theft",
    description: "Stolen vehicle or parts",
    icon: "lock",
    color: "#7C3AED",
    bgColor: "#F3E8FF",
  },
  {
    id: "vandalism",
    title: "Vandalism",
    description: "Intentional damage",
    icon: "exclamation-triangle",
    color: "#F59E0B",
    bgColor: "#FFFBEB",
  },
  {
    id: "weather",
    title: "Weather Damage",
    description: "Storm, hail, flood",
    icon: "cloud",
    color: "#2563EB",
    bgColor: "#EFF6FF",
  },
  {
    id: "fire",
    title: "Fire Damage",
    description: "Fire or smoke damage",
    icon: "fire",
    color: "#DC2626",
    bgColor: "#FEF2F2",
  },
  {
    id: "other",
    title: "Other",
    description: "Other type of damage",
    icon: "file-text",
    color: "#6B7280",
    bgColor: "#F3F4F6",
  },
];

export default function NewClaimScreen() {
  const navigation = useNavigation<any>();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  const [formData, setFormData] = useState({
    claimType: "",
    incidentDate: "",
    incidentTime: "",
    location: "",
    description: "",
    policyNumber: "",
    otherParties: false,
    otherPartyDetails: "",
    witnesses: false,
    witnessDetails: "",
    photos: [] as string[],
    contactNumber: "",
    email: "",
  });

  const updateFormData = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    if (!formData.claimType || !formData.description || !formData.location) {
      Alert.alert("Missing Information", "Please complete all required fields");
      return;
    }

    Alert.alert(
      "Claim Submitted Successfully!",
      "Your claim has been submitted. You will receive a confirmation email shortly and our claims team will contact you within 24 hours.",
      [
        {
          text: "OK",
          onPress: () => navigation.navigate("Claims"),
        },
      ]
    );
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.claimType !== "";
      case 2:
        return formData.incidentDate !== "" && formData.location !== "";
      case 3:
        return formData.description !== "";
      case 4:
        return true; // Photos are optional
      case 5:
        return formData.contactNumber !== "";
      default:
        return false;
    }
  };

  const renderStepIndicator = () => {
    return (
      <View className="px-4 py-3 bg-white border-b border-gray-100">
        <View className="flex-row items-center justify-between">
          {[...Array(totalSteps)].map((_, index) => {
            const stepNum = index + 1;
            const isActive = stepNum === currentStep;
            const isCompleted = stepNum < currentStep;

            return (
              <React.Fragment key={stepNum}>
                <View className="items-center flex-1">
                  <View
                    className={`w-8 h-8 rounded-full items-center justify-center ${
                      isCompleted
                        ? "bg-green-500"
                        : isActive
                        ? "bg-blue-600"
                        : "bg-gray-200"
                    }`}
                  >
                    {isCompleted ? (
                      <FontAwesome name="check" size={12} color="white" />
                    ) : (
                      <Text
                        className={`text-xs font-semibold ${
                          isActive ? "text-white" : "text-gray-500"
                        }`}
                      >
                        {stepNum}
                      </Text>
                    )}
                  </View>
                  <Text
                    className={`text-[10px] mt-1 text-center ${
                      isActive ? "text-blue-600 font-semibold" : "text-gray-500"
                    }`}
                    numberOfLines={1}
                  >
                    {stepNum}
                  </Text>
                </View>
                {stepNum < totalSteps && (
                  <View
                    className={`h-0.5 flex-1 mx-1 ${
                      isCompleted ? "bg-green-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </View>
      </View>
    );
  };

  const renderStep1 = () => (
    <Animated.View entering={FadeInUp.duration(400)} className="px-6">
      <View className="mb-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          What happened?
        </Text>
        <Text className="text-base text-gray-600">
          Select the type of incident you're claiming for
        </Text>
      </View>

      <View className="space-y-3">
        {claimTypes.map((type, index) => (
          <Animated.View
            key={type.id}
            entering={FadeInRight.delay(index * 50).duration(300)}
          >
            <TouchableOpacity
              className={`rounded-2xl p-5 border-2 ${
                formData.claimType === type.id
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white"
              }`}
              onPress={() => updateFormData("claimType", type.id)}
              activeOpacity={0.7}
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: formData.claimType === type.id ? 0.15 : 0.05,
                shadowRadius: 8,
                elevation: formData.claimType === type.id ? 4 : 2,
              }}
            >
              <View className="flex-row items-center">
                <View
                  className="w-14 h-14 rounded-xl items-center justify-center mr-4"
                  style={{ backgroundColor: type.bgColor }}
                >
                  <FontAwesome
                    name={type.icon as any}
                    size={24}
                    color={type.color}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-gray-900">
                    {type.title}
                  </Text>
                  <Text className="text-sm text-gray-500">
                    {type.description}
                  </Text>
                </View>
                {formData.claimType === type.id && (
                  <View className="w-6 h-6 bg-blue-600 rounded-full items-center justify-center">
                    <FontAwesome name="check" size={12} color="white" />
                  </View>
                )}
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>
    </Animated.View>
  );

  const renderStep2 = () => (
    <Animated.View entering={FadeInUp.duration(400)} className="px-6">
      <View className="mb-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          When & Where?
        </Text>
        <Text className="text-base text-gray-600">
          Tell us when and where the incident occurred
        </Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Date of Incident <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="bg-white border-2 border-gray-200 rounded-xl px-4 py-4 text-base"
            placeholder="DD/MM/YYYY"
            value={formData.incidentDate}
            onChangeText={(text) => updateFormData("incidentDate", text)}
            style={{ fontSize: 16 }}
          />
        </View>

        <View>
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Time of Incident
          </Text>
          <TextInput
            className="bg-white border-2 border-gray-200 rounded-xl px-4 py-4 text-base"
            placeholder="HH:MM (e.g., 14:30)"
            value={formData.incidentTime}
            onChangeText={(text) => updateFormData("incidentTime", text)}
            style={{ fontSize: 16 }}
          />
        </View>

        <View>
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Location <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="bg-white border-2 border-gray-200 rounded-xl px-4 py-4 text-base"
            placeholder="Enter the address or location"
            value={formData.location}
            onChangeText={(text) => updateFormData("location", text)}
            multiline
            style={{ fontSize: 16, minHeight: 80, textAlignVertical: "top" }}
          />
          <TouchableOpacity className="mt-2 flex-row items-center">
            <FontAwesome name="map-marker" size={16} color="#2563EB" />
            <Text className="text-blue-600 font-medium ml-2">
              Use current location
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );

  const renderStep3 = () => (
    <Animated.View entering={FadeInUp.duration(400)} className="px-6">
      <View className="mb-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Tell us more
        </Text>
        <Text className="text-base text-gray-600">
          Describe what happened in detail
        </Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Description <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="bg-white border-2 border-gray-200 rounded-xl px-4 py-4 text-base"
            placeholder="Please provide a detailed description of what happened..."
            value={formData.description}
            onChangeText={(text) => updateFormData("description", text)}
            multiline
            numberOfLines={6}
            style={{
              fontSize: 16,
              minHeight: 150,
              textAlignVertical: "top",
            }}
          />
        </View>

        <View className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <View className="flex-row items-start">
            <FontAwesome
              name="lightbulb-o"
              size={20}
              color="#2563EB"
              style={{ marginTop: 2 }}
            />
            <View className="ml-3 flex-1">
              <Text className="text-blue-900 font-semibold mb-1">
                Helpful tip
              </Text>
              <Text className="text-blue-700 text-sm">
                Include details like weather conditions, road conditions, and any
                other relevant information that might help with your claim.
              </Text>
            </View>
          </View>
        </View>

        <View>
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Policy Number
          </Text>
          <TextInput
            className="bg-white border-2 border-gray-200 rounded-xl px-4 py-4 text-base"
            placeholder="Auto-filled from your account"
            value={formData.policyNumber}
            onChangeText={(text) => updateFormData("policyNumber", text)}
            style={{ fontSize: 16 }}
          />
        </View>
      </View>
    </Animated.View>
  );

  const renderStep4 = () => (
    <Animated.View entering={FadeInUp.duration(400)} className="px-6">
      <View className="mb-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Add photos
        </Text>
        <Text className="text-base text-gray-600">
          Photos help us process your claim faster (optional)
        </Text>
      </View>

      <View className="space-y-4">
        <View className="bg-blue-50 rounded-xl p-4 border border-blue-200 mb-4">
          <View className="flex-row items-start">
            <FontAwesome
              name="camera"
              size={20}
              color="#2563EB"
              style={{ marginTop: 2 }}
            />
            <View className="ml-3 flex-1">
              <Text className="text-blue-900 font-semibold mb-1">
                Photo tips
              </Text>
              <Text className="text-blue-700 text-sm">
                Take clear photos from multiple angles. Include close-ups of any
                damage and wider shots showing the overall scene.
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row flex-wrap">
          {formData.photos.map((photo, index) => (
            <View key={index} className="w-1/3 p-2">
              <View className="aspect-square bg-gray-100 rounded-xl items-center justify-center">
                <FontAwesome name="image" size={32} color="#9CA3AF" />
              </View>
            </View>
          ))}
          {formData.photos.length < 6 && (
            <TouchableOpacity className="w-1/3 p-2">
              <View className="aspect-square border-2 border-dashed border-blue-300 bg-blue-50 rounded-xl items-center justify-center">
                <FontAwesome name="plus" size={24} color="#2563EB" />
                <Text className="text-blue-600 text-xs mt-1">Add Photo</Text>
              </View>
            </TouchableOpacity>
          )}
        </View>

        <View className="mt-4">
          <Text className="text-sm font-semibold text-gray-700 mb-3">
            Other parties involved?
          </Text>
          <View className="flex-row space-x-3">
            <TouchableOpacity
              className={`flex-1 rounded-xl py-4 px-4 border-2 ${
                formData.otherParties
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white"
              }`}
              onPress={() => updateFormData("otherParties", !formData.otherParties)}
            >
              <Text
                className={`text-center font-semibold ${
                  formData.otherParties ? "text-blue-600" : "text-gray-600"
                }`}
              >
                Yes
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`flex-1 rounded-xl py-4 px-4 border-2 ${
                !formData.otherParties
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white"
              }`}
              onPress={() => updateFormData("otherParties", false)}
            >
              <Text
                className={`text-center font-semibold ${
                  !formData.otherParties ? "text-blue-600" : "text-gray-600"
                }`}
              >
                No
              </Text>
            </TouchableOpacity>
          </View>

          {formData.otherParties && (
            <View className="mt-4">
              <TextInput
                className="bg-white border-2 border-gray-200 rounded-xl px-4 py-4 text-base"
                placeholder="Enter details of other parties involved..."
                value={formData.otherPartyDetails}
                onChangeText={(text) =>
                  updateFormData("otherPartyDetails", text)
                }
                multiline
                blurOnSubmit={true}
                returnKeyType="done"
                onSubmitEditing={() => Keyboard.dismiss()}
                style={{
                  fontSize: 16,
                  minHeight: 100,
                  textAlignVertical: "top",
                }}
              />
            </View>
          )}
        </View>
      </View>
    </Animated.View>
  );

  const renderStep5 = () => (
    <Animated.View entering={FadeInUp.duration(400)} className="px-6">
      <View className="mb-6">
        <Text className="text-3xl font-bold text-gray-900 mb-2">
          Contact details
        </Text>
        <Text className="text-base text-gray-600">
          How can we reach you about this claim?
        </Text>
      </View>

      <View className="space-y-4">
        <View>
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Phone Number <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="bg-white border-2 border-gray-200 rounded-xl px-4 py-4 text-base"
            placeholder="+44 7XXX XXXXXX"
            value={formData.contactNumber}
            onChangeText={(text) => updateFormData("contactNumber", text)}
            keyboardType="phone-pad"
            style={{ fontSize: 16 }}
          />
        </View>

        <View>
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </Text>
          <TextInput
            className="bg-white border-2 border-gray-200 rounded-xl px-4 py-4 text-base"
            placeholder="your.email@example.com"
            value={formData.email}
            onChangeText={(text) => updateFormData("email", text)}
            keyboardType="email-address"
            autoCapitalize="none"
            style={{ fontSize: 16 }}
          />
        </View>

        <View className="bg-green-50 rounded-xl p-4 border border-green-200 mt-4">
          <View className="flex-row items-start">
            <FontAwesome
              name="check-circle"
              size={20}
              color="#059669"
              style={{ marginTop: 2 }}
            />
            <View className="ml-3 flex-1">
              <Text className="text-green-900 font-semibold mb-1">
                Almost done!
              </Text>
              <Text className="text-green-700 text-sm">
                Review your information and submit your claim. Our team will
                contact you within 24 hours.
              </Text>
            </View>
          </View>
        </View>
      </View>
    </Animated.View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      case 5:
        return renderStep5();
      default:
        return null;
    }
  };

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />

      {/* Light blue background */}
      <View className="absolute inset-0 bg-blue-50" />

      <SafeAreaView className="flex-1">
        {/* Top Navigation */}
        <View className="flex-row items-center justify-between px-6 py-4 bg-white">
          <TouchableOpacity
            className="w-10 h-10 bg-white rounded-full items-center justify-center"
            onPress={() => navigation.goBack()}
            style={{
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 2,
            }}
          >
            <FontAwesome name="arrow-left" size={18} color="#2563EB" />
          </TouchableOpacity>

          <Text className="text-xl font-bold text-gray-900">New Claim</Text>

          <View className="w-10" />
        </View>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Content */}
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
            keyboardShouldPersistTaps="handled"
          >
            {renderCurrentStep()}
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Navigation Buttons */}
        <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
          <View className="flex-row space-x-3">
            {currentStep > 1 && (
              <TouchableOpacity
                className="flex-1 bg-gray-100 rounded-xl py-4 items-center"
                onPress={prevStep}
              >
                <Text className="text-gray-700 font-semibold">Back</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              className={`flex-1 rounded-xl py-4 items-center ${
                canProceed() ? "bg-blue-600" : "bg-gray-300"
              }`}
              onPress={currentStep === totalSteps ? handleSubmit : nextStep}
              disabled={!canProceed()}
              style={{
                shadowColor: "#2563EB",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: canProceed() ? 0.3 : 0,
                shadowRadius: 8,
                elevation: canProceed() ? 6 : 0,
              }}
            >
              <Text className="text-white font-semibold text-base">
                {currentStep === totalSteps ? "Submit Claim" : "Continue"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
