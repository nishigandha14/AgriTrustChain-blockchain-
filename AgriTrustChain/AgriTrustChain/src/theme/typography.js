// src/theme/typography.js
export const typography = {
  xs:   11,
  sm:   13,
  base: 15,
  md:   17,
  lg:   20,
  xl:   24,
  '2xl': 28,
  '3xl': 34,

  regular:  '400',
  medium:   '500',
  semibold: '600',
  bold:     '700',
  extrabold:'800',
};

export const textStyles = {
  h1: { fontSize: 34, fontWeight: '800', letterSpacing: -0.8 },
  h2: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  h3: { fontSize: 24, fontWeight: '700' },
  h4: { fontSize: 20, fontWeight: '700' },
  body:      { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  bodyLarge: { fontSize: 17, fontWeight: '400', lineHeight: 26 },
  bodySmall: { fontSize: 13, fontWeight: '400', lineHeight: 18 },
  label:     { fontSize: 11, fontWeight: '700', letterSpacing: 0.8, textTransform: 'uppercase' },
  button:    { fontSize: 15, fontWeight: '600', letterSpacing: 0.2 },
  caption:   { fontSize: 11, fontWeight: '500' },
};

export default typography;
