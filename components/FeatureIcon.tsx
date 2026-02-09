import { Car, Droplets, Fan, Shield, TreePine, Wifi, Zap } from 'lucide-react-native';
import React from 'react';
import { Text } from 'react-native';

interface FeatureIconProps {
  feature: string;
  size?: number;
}

const FeatureIcon: React.FC<FeatureIconProps> = React.memo(({ feature, size = 12 }) => {
  switch (feature.toLowerCase()) {
    case 'electricity': return <Zap size={size} color="#10B981" />;
    case 'water': return <Droplets size={size} color="#3B82F6" />;
    case 'wifi': return <Wifi size={size} color="#8B5CF6" />;
    case 'parking': return <Car size={size} color="#6B7280" />;
    case 'pool': return <Text className="text-xs">🏊</Text>;
    case 'security': return <Shield size={size} color="#EF4444" />;
    case 'generator': return <Zap size={size} color="#F59E0B" />;
    case 'aircon': 
    case 'ac': return <Fan size={size} color="#06B6D4" />;
    case 'garden': return <TreePine size={size} color="#22C55E" />;
    default: return null;
  }
});

FeatureIcon.displayName = 'FeatureIcon';

export default FeatureIcon;

// Also export the function for backward compatibility
export const getFeatureIcon = (feature: string) => <FeatureIcon feature={feature} />;
