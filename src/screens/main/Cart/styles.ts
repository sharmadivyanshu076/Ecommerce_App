import { StyleSheet } from 'react-native';
import { COLORS } from "../../../constants/colors";
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.HEX_222227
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 400
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100
  },
  emptyText: {
    color: COLORS.HEX_888,
    fontSize: 16
  },
  cartItemContainer: {
    backgroundColor: COLORS.HEX_151515,
    borderRadius: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    height: 110,
    padding: 4
  },
  imageContainer: {
    width: 100,
    height: '100%',
    backgroundColor: COLORS.HEX_FFF,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    overflow: 'hidden'
  },
  itemImage: {
    width: '100%',
    height: '100%'
  },
  itemDetails: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: '100%',
    justifyContent: 'space-between'
  },
  itemTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  itemTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
    marginRight: 8
  },
  checkboxContainer: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: COLORS.HEX_3B7E68,
    justifyContent: 'center',
    alignItems: 'center'
  },
  checkboxActive: {
    backgroundColor: COLORS.HEX_5A9C86,
    borderColor: COLORS.HEX_5A9C86
  },
  itemPrice: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 16,
    fontWeight: '700',
    marginVertical: 4
  },
  itemBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  itemAttributes: {
    color: COLORS.HEX_888,
    fontSize: 10
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.HEX_555,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4
  },
  qtyBtn: {
    paddingHorizontal: 4
  },
  qtyText: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 12,
    fontWeight: '600',
    marginHorizontal: 10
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
  divider: {
    height: 1,
    backgroundColor: COLORS.HEX_2A2A2A,
    marginBottom: 20
  },
  summaryTotalLabel: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 16,
    fontWeight: '500'
  },
  summaryTotalValue: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 20,
    fontWeight: '700'
  },
  checkoutButton: {
    backgroundColor: COLORS.HEX_FFFFFF,
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 12
  },
  checkoutButtonText: {
    color: COLORS.HEX_000000,
    fontSize: 16,
    fontWeight: '700'
  }
});