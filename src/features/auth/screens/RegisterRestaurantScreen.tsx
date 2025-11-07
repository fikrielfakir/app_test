import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
  Image,
  StyleSheet,
  Modal,
  TouchableWithoutFeedback,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft } from 'lucide-react-native'; // ✅ NEW ICON

interface RegisterRestaurantScreenProps {
  navigation?: any;
  onBackToWelcome?: () => void;
}

export const RegisterRestaurantScreen: React.FC<RegisterRestaurantScreenProps> = ({
  navigation,
  onBackToWelcome,
}) => {
  const [restaurantName, setRestaurantName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [type, setType] = useState('');
  const [cuisineType, setCuisineType] = useState('');
  const [description, setDescription] = useState('');
  const [typeModalVisible, setTypeModalVisible] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  const handleSubmit = () => {
    console.log('Submitting restaurant registration...');
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start(() => handleSubmit());
  };

  const restaurantTypes = ['Dine-In', 'Takeaway', 'Café', 'Bar', 'Fast Food', 'Fine Dining'];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#453063ff', '#2E214D', '#0A050F']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardAvoid}
          >
            

            {/* ✅ Header with Icon + Centered Logo */}
            <View style={styles.headerContainer}>
              <TouchableOpacity
                onPress={() => {
                  if (onBackToWelcome) {
                    onBackToWelcome();
                  } else {
                    navigation?.goBack();
                  }
                }}
                style={styles.backButton}
              >
                <ArrowLeft size={26} color="#FFFFFF" />
              </TouchableOpacity>

              <View style={styles.logoWrapper}>
                <Image
                  source={require('../../../../assets/img/logo.png')}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
            </View>

            {/* Title & Subtitle */}
            <Text style={styles.title}>Register Restaurant</Text>
            <Text style={styles.subtitle}>
              Enter your restaurant details to submit a request
            </Text>

            {/* Scrollable Form */}
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Restaurant Name */}
              <Text style={styles.label}>Restaurant Name</Text>
              <TextInput
                value={restaurantName}
                onChangeText={setRestaurantName}
                placeholder="eg Romanes"
                placeholderTextColor="#B8A8D6"
                style={styles.input}
              />

              {/* Email + Phone */}
              <View style={styles.row}>
                <View style={styles.halfWidth}>
                  <Text style={styles.label}>Email</Text>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="exemple@gmail.com"
                    placeholderTextColor="#B8A8D6"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={styles.input}
                  />
                </View>
                <View style={styles.halfWidth}>
                  <Text style={styles.label}>Phone</Text>
                  <TextInput
                    value={phone}
                    onChangeText={setPhone}
                    placeholder="+21261234567"
                    placeholderTextColor="#B8A8D6"
                    keyboardType="phone-pad"
                    style={styles.input}
                  />
                </View>
              </View>

              {/* Address */}
              <Text style={styles.label}>Address</Text>
              <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder="eg 123 Main st, City"
                placeholderTextColor="#B8A8D6"
                style={styles.input}
              />

              {/* Type Dropdown */}
              <Text style={styles.label}>Type</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setTypeModalVisible(true)}
              >
                <Text style={styles.dropdownText}>{type || 'Select Type'}</Text>
                <Text style={styles.dropdownIcon}>▼</Text>
              </TouchableOpacity>

              {/* Cuisine Type */}
              <Text style={styles.label}>Cuisine type</Text>
              <TextInput
                value={cuisineType}
                onChangeText={setCuisineType}
                placeholder="eg Italian, Mexican"
                placeholderTextColor="#B8A8D6"
                style={styles.input}
              />

              {/* About */}
              <Text style={styles.label}>About your business</Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Description your restaurant"
                placeholderTextColor="#B8A8D6"
                multiline
                numberOfLines={5}
                textAlignVertical="top"
                style={styles.textArea}
              />

              {/* Submit */}
              <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <TouchableWithoutFeedback
                  onPressIn={handlePressIn}
                  onPressOut={handlePressOut}
                >
                  <View style={styles.submitButton}>
                    <Text style={styles.submitText}>Submit</Text>
                  </View>
                </TouchableWithoutFeedback>
              </Animated.View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>

      {/* Type Modal */}
      <Modal visible={typeModalVisible} transparent animationType="fade">
        <TouchableOpacity
          activeOpacity={1}
          onPressOut={() => setTypeModalVisible(false)}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContainer}>
            {restaurantTypes.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.modalItem}
                onPress={() => {
                  setType(item);
                  setTypeModalVisible(false);
                }}
              >
                <Text style={styles.modalText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1 },
  safeArea: { flex: 1 },
  keyboardAvoid: { flex: 1 },

headerContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  paddingTop: 45,
  paddingBottom: 8,
  paddingHorizontal: 16,
  position: 'relative',
},

backButton: {
  position: 'absolute',
  left: 16,
  top: '50%',
  transform: [{ translateY: -12 }], // vertically center icon
   paddingTop: 42,
},

logoWrapper: {
  alignItems: 'center',
  justifyContent: 'center',
},

logo: {
  width: 100,
  height: 60,
},

  title: {
    fontSize: 22,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
    fontWeight: 'bold',
  },

  subtitle: {
    fontSize: 14,
    color: '#C5C5C5',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 24,
  },

  scrollView: { flex: 1, paddingHorizontal: 24 },
  scrollContent: { paddingBottom: 24 },

  label: {
    fontSize: 13,
    color: '#C5C5C5',
    marginBottom: 4,
    fontWeight: '500',
  },

  input: {
    fontSize: 14,
    height: 50,
    backgroundColor: '#3A245B',
    borderRadius: 10,
    color: '#FFFFFF',
    paddingHorizontal: 12,
    marginBottom: 14,
  },

  row: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  halfWidth: { flex: 1 },

  dropdown: {
    height: 50,
    backgroundColor: '#3A245B',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: { fontSize: 14, color: '#B8A8D6' },
  dropdownIcon: { fontSize: 12, color: '#B8A8D6' },

  textArea: {
    fontSize: 14,
    height: 100,
    backgroundColor: '#3A245B',
    borderRadius: 10,
    color: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 32,
  },

  submitButton: {
    backgroundColor: '#7D4EFF',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#7D4EFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  submitText: { fontSize: 16, color: '#FFFFFF', fontWeight: 'bold' },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#2E214D',
    borderRadius: 12,
    paddingVertical: 12,
  },
  modalItem: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  modalText: {
    color: '#FFFFFF',
    fontSize: 15,
  },
});
