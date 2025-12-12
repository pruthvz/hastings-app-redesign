import React from 'react';
import { StyleSheet, TouchableOpacity, View, Text, ImageBackground } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { 
  useAnimatedStyle, 
  useSharedValue, 
  withTiming,
  FadeIn,
  interpolate
} from 'react-native-reanimated';

import { useTheme } from '../context/ThemeContext';

interface GlassmorphicCardProps {
  title: string;
  subtitle?: string;
  content?: React.ReactNode;
  icon?: React.ReactNode;
  backgroundImage?: any;
  onPress?: () => void;
  style?: any;
  elevation?: 'flat' | 'raised' | 'elevated';
}

const GlassmorphicCard: React.FC<GlassmorphicCardProps> = ({
  title,
  subtitle,
  content,
  icon,
  backgroundImage,
  onPress,
  style,
  elevation = 'raised',
}) => {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);
  const brightness = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const animatedBrightness = useAnimatedStyle(() => {
    const opacity = interpolate(brightness.value, [0.97, 1], [0.7, 0]);
    return {
      backgroundColor: `rgba(0, 0, 0, ${opacity})`,
    };
  });

  const handlePressIn = () => {
    scale.value = withTiming(0.98, { duration: 100 });
    brightness.value = withTiming(0.97, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withTiming(1, { duration: 200 });
    brightness.value = withTiming(1, { duration: 200 });
  };

  const blurIntensity = isDark ? 20 : 10;
  const tintColor = isDark ? 'rgba(30, 30, 30, 0.7)' : 'rgba(255, 255, 255, 0.7)';

  // Set elevation based on prop
  let cardElevation = theme.shadows.light;
  switch (elevation) {
    case 'flat':
      cardElevation = {};
      break;
    case 'raised':
      cardElevation = theme.shadows.medium;
      break;
    case 'elevated':
      cardElevation = theme.shadows.dark;
      break;
  }

  const renderContent = () => (
    <View style={styles.innerContent}>
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <View style={styles.textContainer}>
        <Text style={[
          styles.title, 
          { 
            color: isDark ? theme.colors.neutral[0] : theme.colors.neutral[900],
            fontFamily: theme.fonts.heading.medium.fontFamily,
          }
        ]}>
          {title}
        </Text>
        {subtitle && (
          <Text style={[
            styles.subtitle, 
            { 
              color: isDark ? theme.colors.neutral[200] : theme.colors.neutral[700],
              fontFamily: theme.fonts.body.regular.fontFamily,
            }
          ]}>
            {subtitle}
          </Text>
        )}
      </View>
      {content && <View style={styles.content}>{content}</View>}
    </View>
  );

  return (
    <Animated.View 
      style={[
        styles.container, 
        cardElevation,
        animatedStyle,
        style
      ]}
      entering={FadeIn.duration(400)}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.touchable}
        disabled={!onPress}
      >
        {backgroundImage ? (
          <ImageBackground
            source={backgroundImage}
            style={styles.backgroundImage}
          >
            <Animated.View style={[styles.overlay, animatedBrightness]} />
            <BlurView intensity={blurIntensity} tint={isDark ? 'dark' : 'light'} style={styles.blurView}>
              {renderContent()}
            </BlurView>
          </ImageBackground>
        ) : (
          <BlurView intensity={blurIntensity} tint={isDark ? 'dark' : 'light'} style={styles.blurView}>
            {renderContent()}
          </BlurView>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    marginVertical: 8,
  },
  touchable: {
    flex: 1,
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
  blurView: {
    flex: 1,
    padding: 16,
  },
  innerContent: {
    flex: 1,
  },
  iconContainer: {
    marginBottom: 12,
  },
  textContainer: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  content: {
    flex: 1,
  },
});

export default GlassmorphicCard;