import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface BadgeProps {
  label: string;
  color: string;
  textColor: string;
  size?: 'small' | 'medium' | 'large';
}

const Badge: React.FC<BadgeProps> = ({ 
  label, 
  color, 
  textColor, 
  size = 'medium' 
}) => {
  const sizeStyles = {
    small: {
      paddingVertical: 2,
      paddingHorizontal: 6,
      borderRadius: 4,
      fontSize: 10,
    },
    medium: {
      paddingVertical: 4,
      paddingHorizontal: 8,
      borderRadius: 6,
      fontSize: 12,
    },
    large: {
      paddingVertical: 6,
      paddingHorizontal: 12,
      borderRadius: 8,
      fontSize: 14,
    },
  };

  return (
    <View 
      style={[
        styles.container, 
        { 
          backgroundColor: color,
          paddingVertical: sizeStyles[size].paddingVertical,
          paddingHorizontal: sizeStyles[size].paddingHorizontal,
          borderRadius: sizeStyles[size].borderRadius,
        }
      ]}
    >
      <Text 
        style={[
          styles.text, 
          { 
            color: textColor,
            fontSize: sizeStyles[size].fontSize,
          }
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: 'Inter-SemiBold',
    textAlign: 'center',
  },
});

export default Badge;