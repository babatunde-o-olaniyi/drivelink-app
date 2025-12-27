# Assets Required

## Current Status
The app is currently using `icon.png` as a placeholder for all logo images. Once you add the logo files below, update `/src/utils/images.ts` to use them.

## How to Update Images

1. Add your logo/image files to this `src/assets/` folder
2. Open `/src/utils/images.ts`
3. Update the require() paths to point to your new image files
4. The app will automatically use the new images

## Required Images

## Logo Files (Required)
- `logo-yellow.png` - The Drivelink logo with yellow rounded square background
  - Used for: App icon, splash screen, adaptive icon, favicon
  - Recommended size: 1024x1024 pixels (will be scaled automatically)
- `logo-white.png` - The Drivelink logo with white/outlined design (for second splash screen)
- `logo-blue.png` - The Drivelink logo with blue rounded square background (optional variant)
- `logo-dark.png` - The Drivelink logo with dark background (optional variant)

### App Icon Requirements
- **iOS**: 1024x1024 pixels (square, no transparency)
- **Android Adaptive Icon**: 1024x1024 pixels (foreground image, can have transparency)
- **Favicon**: 32x32 or 48x48 pixels (will be scaled from logo-yellow.png)

## Splash Screen
- `splash-waves.png` - The wave/glow effect at the bottom of the splash screen (optional)

## Onboarding Screens
- `onboarding-slide-1.png` - Person in chair illustration (Book Professional Drivers slide)
- `onboarding-slide-2.png` - Car with shield illustration (Safety slide)
- `onboarding-slide-3.png` - World map with verified drivers (Verified Drivers slide)

## How to Export from Figma

1. Select the element/illustration in Figma
2. Right-click and select "Export" or use the Export panel
3. Choose PNG format
4. Set the appropriate size (2x or 3x for retina displays)
5. Export and save to this `src/assets/` folder with the exact filenames listed above

## Notes
- Images should be exported at 2x or 3x resolution for better quality on mobile devices
- PNG format with transparency is recommended
- Make sure the filenames match exactly (case-sensitive)

