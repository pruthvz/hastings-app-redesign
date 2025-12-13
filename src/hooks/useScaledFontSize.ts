import { useTextSize } from '../context/TextSizeContext';

/**
 * Hook to get scaled font sizes for accessibility
 * Usage: const fontSize = useScaledFontSize();
 * Then use: style={{ fontSize: fontSize(16) }} or fontSize.base, fontSize.sm, etc.
 */
export const useScaledFontSize = () => {
  const { getFontSize } = useTextSize();

  return {
    // Scale a specific font size
    scale: (size: number) => getFontSize(size),
    // Common font sizes (scaled)
    xs: getFontSize(12),
    sm: getFontSize(14),
    base: getFontSize(16),
    lg: getFontSize(18),
    xl: getFontSize(20),
    '2xl': getFontSize(24),
    '3xl': getFontSize(30),
    '4xl': getFontSize(36),
  };
};

