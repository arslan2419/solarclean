export const colors = {
  primary: '#0B6E4F',
  primaryDark: '#08543C',
  primaryLight: '#E6F4EF',
  accent: '#E8A838',
  accentSoft: '#FFF4DB',
  background: '#F3F6F4',
  surface: '#FFFFFF',
  surfaceMuted: '#EAF0EC',
  text: '#12231C',
  textSecondary: '#5B6B63',
  textMuted: '#8A968F',
  border: '#D5DED8',
  danger: '#C44536',
  dangerSoft: '#FBECEC',
  warning: '#D97706',
  warningSoft: '#FEF3C7',
  success: '#15803D',
  successSoft: '#DCFCE7',
  info: '#0369A1',
  infoSoft: '#E0F2FE',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(18, 35, 28, 0.45)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const typography = {
  hero: { fontSize: 28, fontWeight: '700' as const, lineHeight: 34 },
  title: { fontSize: 22, fontWeight: '700' as const, lineHeight: 28 },
  subtitle: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodyBold: { fontSize: 15, fontWeight: '600' as const, lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  label: { fontSize: 12, fontWeight: '600' as const, lineHeight: 16 },
};

export const shadows = {
  card: {
    shadowColor: '#12231C',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
};

export const severityColor = (severity: string) => {
  switch (severity) {
    case 'high':
      return colors.danger;
    case 'medium':
      return colors.warning;
    case 'low':
      return colors.accent;
    default:
      return colors.success;
  }
};

export const statusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return colors.warning;
    case 'confirmed':
      return colors.info;
    case 'completed':
      return colors.success;
    case 'rejected':
    case 'cancelled':
      return colors.danger;
    case 'needs_cleaning':
      return colors.warning;
    case 'needs_maintenance':
      return colors.danger;
    case 'healthy':
      return colors.success;
    default:
      return colors.textMuted;
  }
};
