// src/theme/spacing.js
export const spacing = {
  1: 4, 2: 8, 3: 12, 4: 16, 5: 20,
  6: 24, 7: 28, 8: 32, 10: 40, 12: 48,
  14: 56, 16: 64,
};

export const radii = {
  sm: 6, md: 10, lg: 14, xl: 18, '2xl': 24, full: 9999,
};

export const shadows = {
  sm: { shadowColor:'#000', shadowOffset:{width:0,height:1}, shadowOpacity:0.05, shadowRadius:3, elevation:1 },
  md: { shadowColor:'#000', shadowOffset:{width:0,height:2}, shadowOpacity:0.08, shadowRadius:8, elevation:3 },
  lg: { shadowColor:'#000', shadowOffset:{width:0,height:4}, shadowOpacity:0.12, shadowRadius:16, elevation:6 },
  xl: { shadowColor:'#000', shadowOffset:{width:0,height:8}, shadowOpacity:0.16, shadowRadius:24, elevation:10 },
};

export default { spacing, radii, shadows };
