import { StyleSheet } from 'react-native';
import { COLORS } from "../../constants/colors";
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.HEX_17181A // Dark aesthetic to match the logo screenshot
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  footer: {
    paddingHorizontal: '6%',
    paddingBottom: '10%'
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.HEX_FFFFFF,
    paddingVertical: '5%',
    paddingHorizontal: '6%',
    borderRadius: 35,
    shadowColor: COLORS.HEX_000,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5
  },
  primaryButtonText: {
    color: COLORS.HEX_4A4C56,
    fontSize: 17,
    fontWeight: '700'
  }
});