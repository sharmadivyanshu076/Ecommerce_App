import { StyleSheet } from 'react-native';
import { COLORS } from "../../../constants/colors";
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.HEX_222227,
    justifyContent: 'center'
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 30,
    flex: 1,
    justifyContent: 'center',
    paddingBottom: 100
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.HEX_FFFFFF,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: COLORS.HEX_000,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10
  },
  successTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16
  },
  successSubTitle: {
    color: COLORS.HEX_888888,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22
  },
  summaryContainer: {
    backgroundColor: COLORS.HEX_111111,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 32,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0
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