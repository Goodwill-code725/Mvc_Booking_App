import { StyleSheet } from 'react-native';
import { colors, spacing, typography, radii, shadow } from '../constants/theme';

const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  header: {
    ...typography.header,
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    padding: spacing.md,
    marginVertical: spacing.sm,
    borderRadius: radii.card,
    ...shadow,
  },
  cardDisabled: {
    backgroundColor: colors.disabled,
  },
  title: {
    ...typography.title,
    marginBottom: 5,
  },
  bodyMuted: {
    ...typography.body,
    color: colors.textMuted,
  },
  // new — from Home.js
  screenTitle: {
    ...typography.screenTitle,
    color: colors.textDark,
    marginBottom: spacing.lg,
    textAlign: 'left',
    alignSelf: 'flex-start',
  },
  sectionTitle: {
    ...typography.sectionTitle,
    marginBottom: spacing.sm,
    textAlign: 'left',
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.button,
    marginTop: spacing.lg,
    alignSelf: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  tableSection: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#F8F8F8',
    marginTop: spacing.lg,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  tableCell: {
    flex: 1,
    fontSize: 16,
    color: colors.textDark,
    textAlign: 'center',
  },
  statusAccepted: {
    color: colors.success,
    fontWeight: 'bold',
  },
  statusDeclined: {
    color: colors.danger,
    fontWeight: 'bold',
  },
  statusPending: {
    color: colors.warning,
    fontWeight: 'bold',
  },
  errorText: {
    color: colors.danger,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollViewContainer: {
  flexGrow: 1,
  },
  formHeader: {
  ...typography.header,
  marginBottom: spacing.lg,
  textAlign: 'center',
},
formContainer: {
  flex: 1,
  justifyContent: 'space-between',
  borderWidth: 2,
  borderColor: colors.accentGold,
  padding: spacing.md,
  borderRadius: radii.card,
  backgroundColor: colors.card,
},
formInput: {
  height: 40,
  borderColor: colors.inputBorder,
  borderWidth: 1,
  marginBottom: spacing.md,
  paddingHorizontal: 10,
  borderRadius: 5,
},
secondaryButton: {
  backgroundColor: colors.accentBrown,
  padding: 12,
  borderRadius: radii.card,
},
secondaryButtonText: {
  color: '#fff',
  textAlign: 'center',
  fontSize: 20,
},
});

export default globalStyles;