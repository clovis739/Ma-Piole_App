import React from 'react';
import { FlatList, View } from 'react-native';
import { CheckCircle, AlertCircle, XCircle, Calendar, Clock, MapPin, User, Phone, Star } from 'lucide-react-native';
import { Visit, VisitStatus } from '@/types/visit';
import LoadingSpinner from '../ui/LoadingSpinner';
import ErrorMessage from '../ui/ErrorMessage';
import EmptyState from '../ui/EmptyState';
import { responsive } from '@/utils/responsive';

interface VisitsListProps {
  visits: Visit[];
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onVisitPress?: (visit: Visit) => void;
  onReschedule?: (visit: Visit) => void;
  onCancel?: (visit: Visit) => void;
  onBookAgain?: (visit: Visit) => void;
  type: 'upcoming' | 'past';
}

export default function VisitsList({
  visits,
  loading = false,
  error = null,
  onRetry,
  onVisitPress,
  onReschedule,
  onCancel,
  onBookAgain,
  type
}: VisitsListProps) {
  const getStatusIcon = (status: VisitStatus) => {
    switch (status) {
      case VisitStatus.CONFIRMED:
        return <CheckCircle size={responsive.fontSize.sm} color="#10B981" />;
      case VisitStatus.PENDING:
        return <AlertCircle size={responsive.fontSize.sm} color="#F59E0B" />;
      case VisitStatus.COMPLETED:
        return <CheckCircle size={responsive.fontSize.sm} color="#10B981" />;
      case VisitStatus.CANCELLED:
        return <XCircle size={responsive.fontSize.sm} color="#EF4444" />;
      default:
        return <Clock size={responsive.fontSize.sm} color="#6B7280" />;
    }
  };

  const getStatusColor = (status: VisitStatus) => {
    switch (status) {
      case VisitStatus.CONFIRMED:
        return "text-green-600";
      case VisitStatus.PENDING:
        return "text-yellow-600";
      case VisitStatus.COMPLETED:
        return "text-green-600";
      case VisitStatus.CANCELLED:
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const renderVisit = ({ item }: { item: Visit }) => (
    <View className="mb-4 bg-white border border-gray-100 shadow-sm rounded-xl">
      <View className="p-4">
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-1 mr-3">
            <Text className="text-lg font-semibold text-gray-900 mb-1">
              {item.property?.title || 'Property Visit'}
            </Text>
            <View className="flex-row items-center mb-1">
              <MapPin size={responsive.fontSize.sm} color="#666" />
              <Text className="ml-1 text-sm text-gray-600">
                {item.property?.location || 'Location'}
              </Text>
            </View>
            <Text className="text-base font-bold" style={{ color: "#0044EA" }}>
              {item.property?.price ? `${new Intl.NumberFormat('fr-CM', { style: 'currency', currency: 'XAF' }).format(item.property.price)}/mo` : 'Price on request'}
            </Text>
          </View>
          <View
            className="w-20 h-20 rounded-lg bg-gray-200"
            style={{
              backgroundImage: item.property?.images?.[0]?.url ? `url(${item.property.images[0].url})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        </View>

        <View className="p-3 mb-3 bg-gray-50 rounded-lg">
          <View className="flex-row items-center justify-between mb-2">
            <View className="flex-row items-center">
              <Calendar size={responsive.fontSize.sm} color="#666" />
              <Text className="ml-2 text-sm font-medium text-gray-700">
                {item.date}
              </Text>
            </View>
            <View className="flex-row items-center">
              <Clock size={responsive.fontSize.sm} color="#666" />
              <Text className="ml-2 text-sm font-medium text-gray-700">
                {item.time}
              </Text>
            </View>
          </View>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              {getStatusIcon(item.status)}
              <Text className={`ml-2 text-sm font-medium ${getStatusColor(item.status)}`}>
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </Text>
            </View>
            <View className="px-2 py-1" style={{ backgroundColor: "#E6F0FF" }}>
              <Text className="text-xs font-medium" style={{ color: "#0044EA" }}>
                {item.visitType.replace('_', ' ')}
              </Text>
            </View>
          </View>
        </View>

        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-row items-center">
            <User size={responsive.fontSize.sm} color="#666" />
            <Text className="ml-2 text-sm text-gray-700">
              {item.landlord?.name || 'Landlord'}
            </Text>
          </View>
          {item.landlord?.phoneNumber && (
            <View className="flex-row items-center">
              <Phone size={responsive.fontSize.sm} color="#0044EA" />
              <Text className="ml-1 text-sm font-medium" style={{ color: "#0044EA" }}>
                {item.landlord.phoneNumber}
              </Text>
            </View>
          )}
        </View>

        {item.status === VisitStatus.COMPLETED && item.rating && (
          <View className="p-3 mb-3 bg-green-50 rounded-lg">
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-sm font-medium text-green-800">
                Your Rating
              </Text>
              <View className="flex-row items-center">
                <Star size={responsive.fontSize.sm} color="#F59E0B" fill="#F59E0B" />
                <Text className="ml-1 text-sm font-medium text-gray-700">
                  {item.rating}
                </Text>
              </View>
            </View>
            {item.feedback && (
              <Text className="text-sm text-green-700">{item.feedback}</Text>
            )}
          </View>
        )}

        {item.status === VisitStatus.CANCELLED && item.cancelReason && (
          <View className="p-3 mb-3 bg-red-50 rounded-lg">
            <Text className="text-sm font-medium text-red-800 mb-1">
              Cancellation Reason
            </Text>
            <Text className="text-sm text-red-700">{item.cancelReason}</Text>
          </View>
        )}

        <View className="flex-row space-x-2">
          <TouchableOpacity
            className="flex-1 py-2"
            style={{ backgroundColor: "#0044EA" }}
            onPress={() => onVisitPress?.(item)}
          >
            <Text className="text-sm font-medium text-center text-white">
              View Details
            </Text>
          </TouchableOpacity>
          
          {type === 'upcoming' && (
            <>
              <TouchableOpacity
                className="flex-1 py-2 border border-gray-300 rounded-lg"
                onPress={() => onReschedule?.(item)}
              >
                <Text className="text-sm font-medium text-center text-gray-700">
                  Reschedule
                </Text>
              </TouchableOpacity>
            </>
          )}
          
          {type === 'past' && item.status === VisitStatus.COMPLETED && (
            <TouchableOpacity
              className="flex-1 py-2"
              style={{ backgroundColor: "#0044EA" }}
              onPress={() => onBookAgain?.(item)}
            >
              <Text className="text-sm font-medium text-center text-white">
                Book Again
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );

  if (loading && visits.length === 0) {
    return <LoadingSpinner message="Loading visits..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (!loading && visits.length === 0) {
    return (
      <EmptyState
        type="visits"
        title={type === 'upcoming' ? 'No Upcoming Visits' : 'No Visit History'}
        description={
          type === 'upcoming'
            ? 'Schedule your first property visit to find your perfect home'
            : 'Your completed and cancelled visits will appear here'
        }
        actionText={type === 'upcoming' ? 'Browse Properties' : undefined}
        onAction={onRetry}
      />
    );
  }

  return (
    <FlatList
      data={visits}
      renderItem={renderVisit}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      scrollEnabled={false}
    />
  );
}
