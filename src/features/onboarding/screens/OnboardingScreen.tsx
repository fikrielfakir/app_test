import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  useWindowDimensions,
  PanResponder,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft } from 'lucide-react-native';
import { useUIStore } from '@/store/uiStore';

interface OnboardingData {
  id: number;
  title: string;
  image: any;
  containerStyle: any;
}

const onboardingData: OnboardingData[] = [
  {
    id: 1,
    title: 'Discover the perfect vibe for every occasion',
    image: require('../../../../assets/illustration-dining.png'),
    containerStyle: { borderRadius: 150, width: '100%', height: '100%' },
  },
  {
    id: 2,
    title: 'Share your moments with reviews, photos, and videos',
    image: require('../../../../assets/illustration-reviews.png'),
    containerStyle: { borderRadius: 120, width: '100%', height: '100%' },
  },
  {
    id: 3,
    title: 'Easily grow and promote all your businesses',
    image: require('../../../../assets/illustration-business.png'),
    containerStyle: { borderRadius: 100, width: '100%', height: '100%' },
  },
  {
    id: 4,
    title: 'Book a table and create lasting memories',
    image: require('../../../../assets/illustration-booking.png'),
    containerStyle: { borderRadius: 150, width: '100%', height: '100%' },
  },
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { setOnboardingCompleted } = useUIStore();
  const { width } = useWindowDimensions();

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSkip = () => handleComplete();

  const handleComplete = () => {
    setOnboardingCompleted(true);
    onComplete();
  };

  const currentItem = onboardingData[currentIndex];

  // ✅ Fixed PanResponder with proper gesture detection
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gesture) => {
        // Only capture horizontal swipes
        return Math.abs(gesture.dx) > Math.abs(gesture.dy) && Math.abs(gesture.dx) > 10;
      },
      onPanResponderRelease: (_, gesture) => {
        // Swipe left → next
        if (gesture.dx < -50 && currentIndex < onboardingData.length - 1) {
          handleNext();
        }
        // Swipe right → back
        else if (gesture.dx > 50 && currentIndex > 0) {
          handleBack();
        }
      },
    })
  ).current;

  return (
    <View className="flex-1">
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#47306F', '#2E214D', '#0A050F']}
        locations={[0, 0.45, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        className="flex-1"
      >
        <SafeAreaView className="flex-1">

          {/* Header: Back (left) + Skip (right) */}
          <View className="flex-row justify-between items-center px-5 pt-2">
            <TouchableOpacity
              onPress={handleBack}
              disabled={currentIndex === 0}
              className="py-3 px-4"
              style={{ minWidth: 44, minHeight: 44, opacity: currentIndex === 0 ? 0.3 : 1 }}
            >
              <ArrowLeft color="#FFFFFF" size={24} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSkip}
              className="py-3 px-4"
              style={{ minWidth: 44, minHeight: 44 }}
            >
              <Text className="text-[16px] text-white font-medium">Skip</Text>
            </TouchableOpacity>
          </View>

          {/* Logo */}
          <View className="items-center" style={{ marginTop: 40 }}>
            <Image
              source={require('../../../../assets/img/logo.png')}
              style={{ width: 120, height: 50 }}
              resizeMode="contain"
            />
          </View>

          {/* Title */}
          <View className="items-center px-10" style={{ marginTop: 20 }}>
            <Text
              className="text-white font-bold text-center"
              style={{ fontSize: 24, lineHeight: 31.2, maxWidth: width * 0.8 }}
            >
              {currentItem.title}
            </Text>
          </View>

          {/* ✅ Swipeable Illustration Area */}
          <View 
            className="flex-1 justify-center items-center" 
            style={{ marginTop: 40 }}
            {...panResponder.panHandlers}
          >
            <View
              className="justify-center items-center"
              style={{ width: 240, height: 240, ...currentItem.containerStyle }}
            >
              <Image
                source={currentItem.image}
                style={{ width: '85%', height: '85%' }}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Pagination + Next Button */}
          <View className="items-center" style={{ marginBottom: 40 }}>
            {/* Pagination Dots */}
            <View className="flex-row justify-center mb-8">
              {onboardingData.map((_, index) => (
                <View
                  key={index}
                  style={{
                    width: index === currentIndex ? 8 : 6,
                    height: index === currentIndex ? 8 : 6,
                    borderRadius: 4,
                    backgroundColor:
                      index === currentIndex ? '#A071FF' : 'rgba(197, 177, 247, 0.3)',
                    marginHorizontal: 4,
                  }}
                />
              ))}
            </View>

            {/* Next / Get Started Button */}
            <TouchableOpacity
              onPress={handleNext}
              className="items-center justify-center"
              style={{
                width: width * 0.85,
                height: 56,
                backgroundColor: '#7A45E5',
                borderRadius: 16,
              }}
            >
              <Text className="text-white font-semibold" style={{ fontSize: 18 }}>
                {currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
              </Text>
            </TouchableOpacity>
          </View>

        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};