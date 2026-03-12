import { StyleSheet } from 'react-native';
import { COLORS } from "../../../constants/colors";
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.HEX_151515
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    justifyContent: 'space-between'
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.HEX_1C1C1E,
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.HEX_FFFFFF
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    paddingHorizontal: 40
  },
  stepDots: {
    flexDirection: 'row',
    marginHorizontal: 12
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: COLORS.HEX_555,
    marginHorizontal: 3
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 150
  },
  stepSubtitle: {
    color: COLORS.HEX_888,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    marginBottom: 4
  },
  stepTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 30
  },
  methodTabs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40
  },
  methodTabBtn: {
    flex: 1,
    height: 80,
    backgroundColor: COLORS.HEX_2A2A35,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4
  },
  methodTabBtnActive: {
    backgroundColor: COLORS.HEX_FFFFFF
  },
  tabIcon: {
    marginBottom: 8
  },
  methodTabText: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 12,
    fontWeight: '500'
  },
  methodTabTextActive: {
    color: COLORS.HEX_111111
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30
  },
  chooseCardText: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 16,
    fontWeight: '600'
  },
  addNewText: {
    color: COLORS.HEX_D13232,
    fontSize: 12,
    fontWeight: '500'
  },
  orCheckOutText: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 16
  },
  providersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginHorizontal: 12
  },
  providerBox: {
    width: 50,
    height: 34,
    borderWidth: 1,
    borderColor: COLORS.HEX_333,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.HEX_111
  },
  providerText: {
    fontWeight: 'bold',
    fontSize: 11
  },
  mcCircles: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  mcCircle: {
    width: 14,
    height: 14,
    borderRadius: 7
  },
  summaryContainer: {
    backgroundColor: COLORS.HEX_111111,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  summaryLabel: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 14,
    fontWeight: '400'
  },
  summaryValue: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 14,
    fontWeight: '600'
  },
  summaryTotalValue: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 20,
    fontWeight: '700'
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.HEX_2A2A2A,
    marginBottom: 20
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: COLORS.HEX_555,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  },
  checkboxActive: {
    backgroundColor: COLORS.HEX_4ECA77,
    borderColor: COLORS.HEX_4ECA77
  },
  termsText: {
    color: COLORS.HEX_CCC,
    fontSize: 14
  },
  termsLink: {
    textDecorationLine: 'underline'
  },
  checkoutButton: {
    backgroundColor: COLORS.HEX_FFFFFF,
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: 'center'
  },
  checkoutButtonText: {
    color: COLORS.HEX_000000,
    fontSize: 16,
    fontWeight: '700'
  }
});