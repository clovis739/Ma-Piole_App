import React from 'react';
import { View, ViewStyle } from 'react-native';
import { isTablet, isSmallScreen } from '@/utils/responsive';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  tabletStyle?: ViewStyle;
  smallScreenStyle?: ViewStyle;
  className?: string;
  tabletClassName?: string;
  smallScreenClassName?: string;
}

export default function ResponsiveContainer({
  children,
  style,
  tabletStyle,
  smallScreenStyle,
  className = '',
  tabletClassName = '',
  smallScreenClassName = '',
}: ResponsiveContainerProps) {
  const getContainerStyle = (): ViewStyle => {
    let containerStyle = { ...style };
    
    if (isTablet() && tabletStyle) {
      containerStyle = { ...containerStyle, ...tabletStyle };
    }
    
    if (isSmallScreen() && smallScreenStyle) {
      containerStyle = { ...containerStyle, ...smallScreenStyle };
    }
    
    return containerStyle;
  };

  const getContainerClassName = (): string => {
    let finalClassName = className;
    
    if (isTablet()) {
      finalClassName += ` ${tabletClassName}`;
    }
    
    if (isSmallScreen()) {
      finalClassName += ` ${smallScreenClassName}`;
    }
    
    return finalClassName.trim();
  };

  return (
    <View style={getContainerStyle()} className={getContainerClassName()}>
      {children}
    </View>
  );
}
