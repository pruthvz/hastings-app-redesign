import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useTextSize } from '../context/TextSizeContext';

interface ScalableTextProps extends TextProps {
  baseSize?: number; // Base font size (will be scaled)
  className?: string;
}

export const ScalableText: React.FC<ScalableTextProps> = ({
  baseSize,
  style,
  className,
  children,
  ...props
}) => {
  const { getFontSize } = useTextSize();
  
  // Extract font size from style prop if baseSize not provided
  let fontSize = baseSize;
  if (!fontSize && style) {
    const flatStyle = StyleSheet.flatten(style);
    fontSize = flatStyle.fontSize as number || 14;
  }
  if (!fontSize) fontSize = 14;

  const scaledSize = getFontSize(fontSize);

  return (
    <Text
      style={[{ fontSize: scaledSize }, style]}
      className={className}
      {...props}
    >
      {children}
    </Text>
  );
};

