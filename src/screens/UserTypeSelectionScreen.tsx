import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Button } from '../components';

interface UserTypeSelectionScreenProps {
  navigation: any;
}

export const UserTypeSelectionScreen: React.FC<UserTypeSelectionScreenProps> = ({
  navigation,
}) => {
  const [selectedType, setSelectedType] = useState<'passenger' | 'driver' | null>(null);

  const handleContinue = () => {
    if (selectedType === 'passenger') {
      navigation.navigate('Login', { userType: 'passenger' });
    } else if (selectedType === 'driver') {
      navigation.navigate('Login', { userType: 'driver' });
    }
  };

  const handleLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      {/* Header with Title */}
      <View style={styles.headerSection}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Choose An Option That Suits You</Text>
          <Text style={styles.subtitle}>What do you want to do on Drivelink?</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>

        {/* Options */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[
              styles.optionCard,
              selectedType === 'passenger' && styles.optionCardSelected,
            ]}
            onPress={() => setSelectedType('passenger')}
            activeOpacity={0.7}
          >
            <View style={styles.optionContent}>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>I need a Driver</Text>
                <Text style={styles.optionDescription}>
                  I have a car and in need of a driver
                </Text>
              </View>
              <View style={styles.optionIconContainer}>
                <Text style={styles.optionIcon}>👨‍✈️🚗</Text>
              </View>
            </View>
            <View
              style={[
                styles.radioButton,
                selectedType === 'passenger' && styles.radioButtonSelected,
              ]}
            >
              {selectedType === 'passenger' && (
                <View style={styles.radioButtonInner} />
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              selectedType === 'driver' && styles.optionCardSelected,
            ]}
            onPress={() => setSelectedType('driver')}
            activeOpacity={0.7}
          >
            <View style={styles.optionContent}>
              <View style={styles.optionTextContainer}>
                <Text style={styles.optionTitle}>I want to Drive</Text>
                <Text style={styles.optionDescription}>
                  I can use a car to drive around
                </Text>
              </View>
              <View style={styles.optionIconContainer}>
                <Text style={styles.optionIcon}>🚗✅</Text>
              </View>
            </View>
            <View
              style={[
                styles.radioButton,
                selectedType === 'driver' && styles.radioButtonSelected,
              ]}
            >
              {selectedType === 'driver' && (
                <View style={styles.radioButtonInner} />
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Continue Button */}
        <Button
          title="Continue"
          onPress={handleContinue}
          variant="primary"
          disabled={!selectedType}
          fullWidth
          style={styles.continueButton}
        />

        {/* Login Link */}
        <TouchableOpacity onPress={handleLogin} style={styles.loginLink}>
          <Text style={styles.loginText}>
            Already have an account?{' '}
            <Text style={styles.loginLinkText}>Log in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerSection: {
    backgroundColor: '#1A2B4D',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 24,
  },
  backButton: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: 16,
  },
  titleContainer: {
    marginTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 24,
    backgroundColor: '#FFFFFF',
  },
  optionsContainer: {
    gap: 16,
    marginBottom: 32,
  },
  optionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  optionCardSelected: {
    borderColor: '#2563EB',
    backgroundColor: '#F0F7FF',
  },
  optionContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A2B4D',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: '#666666',
  },
  optionIconContainer: {
    marginRight: 12,
  },
  optionIcon: {
    fontSize: 32,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: '#2563EB',
    backgroundColor: '#2563EB',
  },
  radioButtonInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
  continueButton: {
    marginBottom: 16,
  },
  loginLink: {
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    color: '#666666',
  },
  loginLinkText: {
    color: '#2563EB',
    fontWeight: '500',
  },
});

