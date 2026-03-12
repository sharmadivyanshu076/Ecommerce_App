import { StyleSheet } from 'react-native';
import { COLORS } from "../../../constants/colors";
export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.HEX_151515 // Dark background as per design
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60
  },
  header: {
    marginBottom: 60
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.HEX_FFFFFF,
    lineHeight: 44
  },
  form: {
    flex: 1
  },
  inputContainer: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.HEX_555555,
    marginBottom: 30,
    paddingBottom: 8
  },
  input: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 16,
    height: 40
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 40
  },
  forgotPasswordText: {
    color: COLORS.HEX_3A3A3A,
    // Very dark grey, but readable
    fontSize: 12,
    fontWeight: '600'
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 10
  },
  errorText: {
    color: COLORS.HEX_FF6B6B,
    fontSize: 14,
    marginBottom: 16,
    textAlign: 'center'
  },
  loginButton: {
    backgroundColor: COLORS.HEX_FFFFFF,
    height: 50,
    width: 160,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loginButtonText: {
    color: COLORS.HEX_000000,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 32
  },
  footerText: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 14,
    fontWeight: '500'
  },
  signupText: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 14,
    fontWeight: '700',
    textDecorationLine: 'underline'
  }
});