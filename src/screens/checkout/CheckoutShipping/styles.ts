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
    paddingBottom: 50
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
  formContainer: {
    marginBottom: 40
  },
  inputContainer: {
    marginBottom: 20
  },
  inputLabel: {
    color: COLORS.HEX_AAA,
    fontSize: 12,
    marginBottom: 8
  },
  textInput: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.HEX_333,
    paddingVertical: 8,
    paddingHorizontal: 0
  },
  inputDropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.HEX_333,
    paddingVertical: 8,
    paddingHorizontal: 0
  },
  dropdownText: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 15
  },
  inputError: {
    borderBottomColor: COLORS.HEX_FF6B6B
  },
  errorText: {
    color: COLORS.HEX_FF6B6B,
    fontSize: 10,
    marginTop: 6
  },
  sectionTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20
  },
  shippingCard: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: 'transparent'
  },
  shippingCardSelected: {
    backgroundColor: COLORS.HEX_2A2A35
  },
  radioContainer: {
    marginRight: 16,
    marginTop: 2
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.HEX_555,
    justifyContent: 'center',
    alignItems: 'center'
  },
  radioCircleSelected: {
    borderColor: COLORS.HEX_5A9C86
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.HEX_5A9C86
  },
  shippingDetails: {
    flex: 1
  },
  shippingTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6
  },
  shippingSub: {
    color: COLORS.HEX_888,
    fontSize: 12
  },
  couponContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.HEX_2A2A35,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 40
  },
  couponInput: {
    flex: 1,
    color: COLORS.HEX_FFFFFF,
    fontSize: 14
  },
  validateButton: {
    paddingLeft: 16
  },
  validateText: {
    color: COLORS.HEX_5A9C86,
    fontSize: 14,
    fontWeight: '600'
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 40
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: COLORS.HEX_555,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },
  checkboxActive: {
    backgroundColor: COLORS.HEX_5A9C86,
    borderColor: COLORS.HEX_5A9C86
  },
  checkboxLabel: {
    color: COLORS.HEX_CCC,
    fontSize: 14
  },
  nextButton: {
    backgroundColor: COLORS.HEX_FFFFFF,
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 30
  },
  nextButtonText: {
    color: COLORS.HEX_000000,
    fontSize: 16,
    fontWeight: '700'
  }
});