export const COLORS = {
  // text color
  text: '#252F40',
  // base colors
  primary: '#CB0C9F',
  secondary: '#627594',
  tertiary: '#E8AE4C',
}

export const SIZES = {
  // global sizes
  base: 8,
  text: 14,
  radius: 4,
  padding: 20,
  // font sizes
  h1: 44,
  h2: 40,
  h3: 32,
  h4: 24,
  h5: 18,
  p: 16,
}

export const SPACING = {
  xs: SIZES.base * 0.5, // xs: 4px
  s: SIZES.base * 1, // s: 8px
  sm: SIZES.base * 2, // sm: 16px
  m: SIZES.base * 3, // m: 24px
  md: SIZES.base * 4, // md: 32px
  l: SIZES.base * 5, // l: 40px
  xl: SIZES.base * 6, // xl: 48px
  xxl: SIZES.base * 7, // xxl: 56px
}

export const ASSETS = {
  // images
  logo: require('../assets/images/splash.png'),
  splash: require('../assets/images/splash.png'),
  // icons
  home: require('../assets/icons/home.png'),
}

export const THEME = {
  colors: COLORS,
  sizes: { ...SIZES, ...SPACING },
  assets: ASSETS,
}

export const ScreenSize = {
  XS: 'MiniPhone',
  S: 'SmallPhone',
  M: 'MediumPhone',
  L: 'LargePhone',
  XL: 'Tablets',
}