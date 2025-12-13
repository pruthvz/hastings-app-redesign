import React, { createContext, useContext, useState, ReactNode } from 'react';

type TextSizeContextType = {
  textSize: number; // 0 = Small (A-), 0.5 = Medium, 1 = Large (A+)
  setTextSize: (size: number) => void;
  getTextSize: () => number; // Returns multiplier for font sizes
  getFontSize: (baseSize: number) => number; // Returns scaled font size
};

const TextSizeContext = createContext<TextSizeContextType>({
  textSize: 0.5,
  setTextSize: () => {},
  getTextSize: () => 1,
  getFontSize: (baseSize: number) => baseSize,
});

export const useTextSize = () => useContext(TextSizeContext);

interface TextSizeProviderProps {
  children: ReactNode;
}

const TextSizeProvider: React.FC<TextSizeProviderProps> = ({ children }) => {
  const [textSize, setTextSizeState] = useState(0.5); // Default to medium

  // Load saved text size on mount (using local state for now)
  React.useEffect(() => {
    // In a real app, load from AsyncStorage or secure storage
    // For now, using default value
  }, []);

  const setTextSize = (size: number) => {
    setTextSizeState(size);
    // In a real app, save to AsyncStorage
    // AsyncStorage.setItem('textSize', size.toString());
  };

  // Get text size multiplier (0.85 for small, 1.0 for medium, 1.2 for large)
  const getTextSize = () => {
    if (textSize < 0.33) return 0.85; // Small
    if (textSize < 0.66) return 1.0; // Medium
    return 1.2; // Large
  };

  // Get scaled font size
  const getFontSize = (baseSize: number) => {
    return baseSize * getTextSize();
  };

  return (
    <TextSizeContext.Provider value={{ textSize, setTextSize, getTextSize, getFontSize }}>
      {children}
    </TextSizeContext.Provider>
  );
};

export default TextSizeProvider;

