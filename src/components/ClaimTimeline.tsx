import React from "react";
import { StyleSheet, View, Text, FlatList } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import { useTheme } from "../context/ThemeContext";

export type ClaimStatus =
  | "submitted"
  | "reviewing"
  | "more_info"
  | "approved"
  | "processing"
  | "completed"
  | "declined";

interface TimelineEvent {
  id: string;
  status: ClaimStatus;
  date: string;
  message: string;
  completed: boolean;
}

interface ClaimTimelineProps {
  events: TimelineEvent[];
}

const getStatusIcon = (status: ClaimStatus) => {
  switch (status) {
    case "submitted":
      return "📄";
    case "reviewing":
      return "🔍";
    case "more_info":
      return "❗";
    case "approved":
      return "✅";
    case "processing":
      return "⚙️";
    case "completed":
      return "✓";
    case "declined":
      return "❌";
    default:
      return "⚪";
  }
};

const getStatusColor = (status: ClaimStatus, theme: any) => {
  switch (status) {
    case "submitted":
    case "reviewing":
    case "processing":
      return theme.colors.primary[500];
    case "more_info":
      return theme.colors.warning[500];
    case "approved":
    case "completed":
      return theme.colors.success[500];
    case "declined":
      return theme.colors.error[500];
    default:
      return theme.colors.neutral[500];
  }
};

const ClaimTimeline: React.FC<ClaimTimelineProps> = ({ events }) => {
  const { theme } = useTheme();

  const renderItem = ({
    item,
    index,
  }: {
    item: TimelineEvent;
    index: number;
  }) => {
    const isLast = index === events.length - 1;
    const statusColor = getStatusColor(item.status, theme);

    return (
      <Animated.View
        style={styles.eventContainer}
        entering={FadeIn.delay(index * 100).duration(400)}
      >
        <View style={styles.timelineCol}>
          <View
            style={[styles.iconContainer, { backgroundColor: statusColor }]}
          >
            <Text style={styles.iconText}>{getStatusIcon(item.status)}</Text>
          </View>
          {!isLast && (
            <View
              style={[
                styles.timelineLine,
                {
                  backgroundColor: item.completed
                    ? statusColor
                    : theme.colors.neutral[300],
                },
              ]}
            />
          )}
        </View>

        <View style={styles.contentCol}>
          <Text style={[styles.eventDate, { color: theme.colors.subtext }]}>
            {item.date}
          </Text>
          <Text style={[styles.eventMessage, { color: theme.colors.text }]}>
            {item.message}
          </Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.title,
          {
            color: theme.colors.text,
            fontFamily: theme.fonts.heading.bold.fontFamily,
          },
        ]}
      >
        Claim Timeline
      </Text>
      <FlatList
        data={events}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  title: {
    fontSize: 18,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
  eventContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  timelineCol: {
    width: 40,
    alignItems: "center",
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 4,
  },
  contentCol: {
    flex: 1,
    paddingLeft: 12,
    paddingTop: 4,
  },
  eventDate: {
    fontSize: 12,
    fontFamily: "Inter-Medium",
    marginBottom: 4,
  },
  eventMessage: {
    fontSize: 14,
    fontFamily: "Inter-Regular",
    lineHeight: 20,
  },
  iconText: {
    fontSize: 14,
    color: "white",
  },
});

export default ClaimTimeline;
