import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
import { Button } from '../components';
import { Images } from '../utils/images';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface OnboardingScreenProps {
  navigation: any;
}

interface OnboardingSlide {
  title: string;
  subtitle: string;
  description: string;
}

const slides: OnboardingSlide[] = [
  {
    title: 'Book Professional Drivers For Your Seamless Rides',
    subtitle: '',
    description:
      'Your car, our driver - safety, comfort, and convenience whenever you need it.',
  },
  {
    title: 'Verified Drivers, Anytime, Anywhere!',
    subtitle: '',
    description:
      'Be a verified and efficient driver to drive car owners from any location to wherever they are going!',
  },
  {
    title: 'Guaranteed Safety For You And Your Car!',
    subtitle: '',
    description:
      'Your safety and that of your car is guaranteed with our professional drivers.',
  },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      const nextSlide = currentSlide + 1;
      setCurrentSlide(nextSlide);
      scrollViewRef.current?.scrollTo({
        x: nextSlide * SCREEN_WIDTH,
        animated: true,
      });
    } else {
      navigation.navigate('UserTypeSelection');
    }
  };

  const handleGetStarted = () => {
    navigation.navigate('UserTypeSelection');
  };

  const handleSkip = () => {
    navigation.navigate('UserTypeSelection');
  };

  const handleLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <View style={styles.logoContainer}>
          <Image
            source={Images.logoYellow}
            style={styles.headerLogo}
            resizeMode="contain"
          />
        </View>
        <TouchableOpacity onPress={handleSkip}>
          <Text style={styles.skipButton}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const slideIndex = Math.round(
            event.nativeEvent.contentOffset.x / event.nativeEvent.layoutMeasurement.width
          );
          setCurrentSlide(slideIndex);
        }}
        scrollEnabled={true}
        style={styles.scrollView}
      >
        {slides.map((slide, index) => (
          <View key={index} style={styles.slide}>
            {/* Illustration area */}
            <View style={styles.illustrationContainer}>
              {index === 0 ? (
                <View style={styles.slide1Container}>
                  {/* Background images - all three layered with different opacities for subtle blending */}
                  {Images.onboardingSlide1Background1 && (
                    <Image
                      source={Images.onboardingSlide1Background1}
                      style={[styles.slide1BackgroundImage, styles.slide1BackgroundImage1]}
                      resizeMode="contain"
                    />
                  )}
                  {Images.onboardingSlide1Background2 && (
                    <Image
                      source={Images.onboardingSlide1Background2}
                      style={[styles.slide1BackgroundImage, styles.slide1BackgroundImage2]}
                      resizeMode="contain"
                    />
                  )}
                  {Images.onboardingSlide1Background3 && (
                    <Image
                      source={Images.onboardingSlide1Background3}
                      style={[styles.slide1BackgroundImage, styles.slide1BackgroundImage3]}
                      resizeMode="contain"
                    />
                  )}
                  {/* Main illustration on top */}
                  {Images.onboardingSlide1 ? (
                    <Image
                      source={Images.onboardingSlide1}
                      style={styles.illustrationImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <View style={styles.slide1Illustration}>
                    {/* Person in chair illustration */}
                    <View style={styles.personContainer}>
                      <View style={styles.chair}>
                        <View style={styles.person}>
                          <View style={styles.personHead} />
                          <View style={styles.personBody}>
                            <View style={styles.personJacket} />
                            <View style={styles.personPhone} />
                          </View>
                        </View>
                      </View>
                      {/* Network icons in background */}
                      <View style={styles.networkIcons}>
                        <View style={[styles.networkDot, { top: 50, left: 20 }]} />
                        <View style={[styles.networkDot, { top: 80, right: 30 }]} />
                        <View style={[styles.networkDot, { top: 120, left: 40 }]} />
                        <View style={[styles.networkDot, { top: 150, right: 20 }]} />
                        <View style={[styles.networkLine, { top: 60, left: 25, width: 30 }]} />
                        <View style={[styles.networkLine, { top: 90, right: 35, width: 25 }]} />
                      </View>
                    </View>
                    </View>
                  )}
                </View>
              ) : null}
              {index === 1 ? (
                <View style={styles.slide2Container}>
                  {/* Map background */}
                  {Images.mapBackground && (
                    <Image
                      source={Images.mapBackground}
                      style={styles.mapBackgroundImage}
                      resizeMode="cover"
                    />
                  )}
                  {/* Verified driver image on top */}
                  {Images.onboardingSlide2 ? (
                    <Image
                      source={Images.onboardingSlide2}
                      style={styles.illustrationImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <View style={styles.slide2Illustration}>
                    {/* Car with shield illustration */}
                    <View style={styles.shieldContainer}>
                      <View style={styles.shield}>
                        <Text style={styles.checkmark}>✓</Text>
                      </View>
                    </View>
                    <View style={styles.carContainer}>
                      <View style={styles.car}>
                        <View style={styles.carWindow}>
                          <View style={styles.driver} />
                          <View style={styles.passenger} />
                        </View>
                      </View>
                    </View>
                    <View style={styles.buildingsContainer}>
                      <View style={[styles.building, { left: 20, height: 60 }]} />
                      <View style={[styles.building, { right: 20, height: 80 }]} />
                    </View>
                    <View style={styles.treesContainer}>
                      <View style={[styles.tree, { left: 10 }]} />
                      <View style={[styles.tree, { right: 10 }]} />
                    </View>
                    </View>
                  )}
                </View>
              ) : null}
              {index === 2 ? (
                Images.onboardingSlide3 ? (
                  <Image
                    source={Images.onboardingSlide3}
                    style={styles.illustrationImage}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={styles.slide3Illustration}>
                  {/* World map with verified drivers */}
                  <View style={styles.mapContainer}>
                    <View style={styles.mapGrid} />
                    <View style={[styles.verifiedAvatarContainer, { top: 40, left: 30 }]}>
                      <View style={styles.verifiedAvatar}>
                        <View style={styles.avatarFace} />
                      </View>
                      <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedCheck}>✓</Text>
                      </View>
                    </View>
                    <View style={[styles.verifiedAvatarContainer, { top: 80, right: 40 }]}>
                      <View style={styles.verifiedAvatar}>
                        <View style={styles.avatarFace} />
                      </View>
                      <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedCheck}>✓</Text>
                      </View>
                    </View>
                    <View style={[styles.verifiedAvatarContainer, { top: 120, left: 50 }]}>
                      <View style={styles.verifiedAvatar}>
                        <View style={styles.avatarFace} />
                      </View>
                      <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedCheck}>✓</Text>
                      </View>
                    </View>
                    <View style={[styles.verifiedAvatarContainer, { top: 160, right: 30 }]}>
                      <View style={styles.verifiedAvatar}>
                        <View style={styles.avatarFace} />
                      </View>
                      <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedCheck}>✓</Text>
                      </View>
                    </View>
                    <View style={[styles.verifiedAvatarContainer, { top: 200, left: 70 }]}>
                      <View style={styles.verifiedAvatar}>
                        <View style={styles.avatarFace} />
                      </View>
                      <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedCheck}>✓</Text>
                      </View>
                    </View>
                    <View style={[styles.verifiedAvatarContainer, { top: 240, right: 60 }]}>
                      <View style={styles.verifiedAvatar}>
                        <View style={styles.avatarFace} />
                      </View>
                      <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedCheck}>✓</Text>
                      </View>
                    </View>
                  </View>
                  </View>
                )
              ) : null}
            </View>

            {/* Content Card */}
            <View style={styles.contentCard}>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.description}>{slide.description}</Text>

              {/* Pagination */}
              <View style={styles.pagination}>
                {slides.map((_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.paginationDot,
                      i === currentSlide && styles.paginationDotActive,
                    ]}
                  />
                ))}
              </View>

              {/* Action Buttons */}
              <View style={index === slides.length - 1 ? styles.buttonContainerLast : styles.buttonContainer}>
                {index < slides.length - 1 ? (
                  <>
                    <Button
                      title="Next →"
                      onPress={handleNext}
                      variant="outline"
                      style={styles.nextButton}
                    />
                    <Button
                      title="Get Started"
                      onPress={handleGetStarted}
                      variant="primary"
                      style={styles.getStartedButton}
                    />
                  </>
                ) : (
                  <Button
                    title="Get Started"
                    onPress={handleGetStarted}
                    variant="primary"
                    fullWidth
                  />
                )}
              </View>

              {/* Login Link */}
              <TouchableOpacity onPress={handleLogin} style={styles.loginLink}>
                <Text style={styles.loginText}>
                  Already have an account?{' '}
                  <Text style={styles.loginLinkText}>Log in</Text>
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A2B4D',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  logoContainer: {
    alignItems: 'center',
  },
  headerLogo: {
    width: 40,
    height: 40,
  },
  logoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFD700',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A2B4D',
  },
  skipButton: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 0,
    paddingTop: 20,
    paddingBottom: 20,
    position: 'relative',
  },
  illustrationImage: {
    width: SCREEN_WIDTH,
    height: '100%',
    flex: 1,
    maxHeight: 500,
    zIndex: 2,
    position: 'relative',
  },
  // Slide 1 - Background with illustration
  slide1Container: {
    width: '100%',
    height: '100%',
    position: 'relative',
    flex: 1,
  },
  slide1BackgroundImage: {
    position: 'absolute',
    width: '55%',
    height: '55%',
    zIndex: 0,
  },
  slide1BackgroundImage1: {
    top: '-15%',
    left: '0%',
    opacity: 0.8,
  },
  slide1BackgroundImage2: {
    top: '-10%',
    right: '0%',
    opacity: 0.8,
  },
  slide1BackgroundImage3: {
    top: '0%',
    left: '10%',
    opacity: 0.8,
  },
  slide1Illustration: {
    width: '100%',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  personContainer: {
    width: 200,
    height: 250,
    position: 'relative',
  },
  chair: {
    width: 120,
    height: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: -60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  person: {
    position: 'absolute',
    bottom: 20,
    left: '50%',
    marginLeft: -40,
    alignItems: 'center',
  },
  personHead: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#8B4513',
    marginBottom: 5,
  },
  personBody: {
    width: 60,
    height: 80,
    position: 'relative',
  },
  personJacket: {
    width: 60,
    height: 50,
    backgroundColor: '#FF4444',
    borderRadius: 8,
  },
  personPhone: {
    width: 20,
    height: 30,
    backgroundColor: '#000000',
    borderRadius: 4,
    position: 'absolute',
    left: 5,
    top: 10,
  },
  networkIcons: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  networkDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563EB',
    position: 'absolute',
  },
  networkLine: {
    height: 2,
    backgroundColor: '#2563EB',
    position: 'absolute',
    opacity: 0.5,
  },
  // Slide 2 - Map background with verified driver
  slide2Container: {
    width: '100%',
    height: '100%',
    position: 'relative',
    flex: 1,
  },
  mapBackgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.3,
  },
  slide2Illustration: {
    width: '100%',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  shieldContainer: {
    position: 'absolute',
    top: 20,
    zIndex: 10,
  },
  shield: {
    width: 60,
    height: 70,
    backgroundColor: '#22C55E',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  checkmark: {
    fontSize: 30,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  carContainer: {
    marginTop: 40,
  },
  car: {
    width: 180,
    height: 100,
    backgroundColor: '#2563EB',
    borderRadius: 20,
    position: 'relative',
  },
  carWindow: {
    width: 160,
    height: 60,
    backgroundColor: '#1E40AF',
    borderRadius: 15,
    marginTop: 10,
    marginLeft: 10,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  driver: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#8B4513',
  },
  passenger: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFB6C1',
  },
  buildingsContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  building: {
    width: 40,
    backgroundColor: '#2563EB',
    opacity: 0.6,
    borderRadius: 4,
    position: 'absolute',
    bottom: 0,
  },
  treesContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 30,
  },
  tree: {
    width: 30,
    height: 50,
    backgroundColor: '#22C55E',
    borderRadius: 15,
    position: 'absolute',
    bottom: 0,
  },
  // Slide 3 - World map with verified drivers
  slide3Illustration: {
    width: '100%',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
  },
  mapGrid: {
    width: '100%',
    height: '100%',
    backgroundColor: '#1A2B4D',
    opacity: 0.3,
    borderWidth: 1,
    borderColor: '#2563EB',
    borderStyle: 'dashed',
  },
  verifiedAvatarContainer: {
    position: 'absolute',
  },
  verifiedAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  avatarFace: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#8B4513',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#22C55E',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  verifiedCheck: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  contentCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
    paddingTop: 32,
    minHeight: 350,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A2B4D',
    marginBottom: 12,
    textAlign: 'center',
    lineHeight: 32,
  },
  description: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    marginBottom: 24,
    textAlign: 'center',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    gap: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E0E0E0',
  },
  paginationDotActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563EB',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  buttonContainerLast: {
    marginBottom: 16,
  },
  nextButton: {
    flex: 1,
  },
  getStartedButton: {
    flex: 1,
  },
  loginLink: {
    alignItems: 'center',
    marginTop: 8,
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
