import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from "../../../constants/colors";
const {
  width,
  height
} = Dimensions.get('window');
export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.HEX_1A1C24
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.HEX_1A1C24
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.HEX_2A2D36,
    alignItems: 'center',
    justifyContent: 'center'
  },
  headerTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1
  },
  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 25,
    paddingVertical: 20
  },
  categoryIconWrapper: {
    alignItems: 'center'
  },
  iconOuterCircleActive: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
    borderColor: COLORS.HEX_FFFFFF,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8
  },
  iconOuterCircleInactive: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8
  },
  iconInnerCircleActive: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.HEX_FFFFFF,
    alignItems: 'center',
    justifyContent: 'center'
  },
  iconInnerCircleInactive: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.HEX_2A2D36,
    alignItems: 'center',
    justifyContent: 'center'
  },
  categoryText: {
    color: COLORS.HEX_7A7B82,
    fontSize: 12,
    fontWeight: '500'
  },
  categoryTextActive: {
    color: COLORS.HEX_FFFFFF
  },
  heroBannerContainer: {
    marginHorizontal: 20,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 30,
    backgroundColor: COLORS.HEX_2A2D36
  },
  heroBannerImage: {
    width: '100%',
    height: '100%',
    opacity: 0.9
  },
  heroBannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'flex-end'
  },
  heroBannerText: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 30,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: {
      width: 0,
      height: 1
    },
    textShadowRadius: 4
  },
  paginationDots: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center'
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.4)',
    marginHorizontal: 4
  },
  dotActive: {
    backgroundColor: COLORS.HEX_FFFFFF
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
    marginTop: 10
  },
  sectionTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 18,
    fontWeight: '700'
  },
  showAllText: {
    color: COLORS.HEX_9E9EA6,
    fontSize: 14
  },
  featureCard: {
    width: 140,
    marginRight: 15
  },
  featureImageContainer: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.HEX_E5E5E5,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10
  },
  featureImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover'
  },
  featureTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4
  },
  featurePrice: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 15,
    fontWeight: '700'
  },
  promoAdBlock: {
    marginHorizontal: 20,
    marginVertical: 30,
    backgroundColor: COLORS.HEX_232631,
    height: 140,
    borderRadius: 16,
    flexDirection: 'row',
    overflow: 'hidden'
  },
  promoAdContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'center'
  },
  promoAdLine: {
    width: 2,
    height: 12,
    backgroundColor: COLORS.HEX_5C5E66,
    position: 'absolute',
    left: 20,
    top: 24
  },
  promoAdSub: {
    color: COLORS.HEX_9E9EA6,
    fontSize: 11,
    marginBottom: 8,
    paddingLeft: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  promoAdTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 26
  },
  promoAdImageMask: {
    width: 150,
    height: 150,
    borderRadius: 75,
    position: 'absolute',
    right: -20,
    top: -5
  },
  recommendedCard: {
    width: 240,
    backgroundColor: COLORS.HEX_2A2D36,
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15
  },
  recommendedImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: COLORS.HEX_FFFFFF
  },
  recommendedDetails: {
    flex: 1
  },
  recommendedTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6
  },
  recommendedPrice: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 15,
    fontWeight: '700'
  },
  topCollectionBanner: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: COLORS.HEX_21242D,
    height: 160,
    borderRadius: 16,
    flexDirection: 'row',
    overflow: 'hidden'
  },
  topCollectionCircleImage: {
    width: 160,
    height: 160,
    borderRadius: 80,
    position: 'absolute',
    right: -20,
    top: 0
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20
  },
  gridCard: {
    width: (width - 55) / 2,
    height: 200,
    borderRadius: 16,
    backgroundColor: COLORS.HEX_2A2D36,
    overflow: 'hidden'
  },
  gridImageOpacity: {
    opacity: 0.6,
    resizeMode: 'cover'
  },
  gridContent: {
    padding: 16,
    flex: 1,
    justifyContent: 'flex-end'
  },
  gridSub: {
    color: COLORS.HEX_A0A2A8,
    fontSize: 12,
    marginBottom: 6
  },
  gridTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 22
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end'
  },
  modalContent: {
    backgroundColor: COLORS.HEX_1A1C24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingTop: 16,
    minHeight: '60%',
    shadowColor: COLORS.HEX_000,
    shadowOffset: {
      width: 0,
      height: -5
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 20
  },
  modalDragHandle: {
    width: 48,
    height: 4,
    backgroundColor: COLORS.HEX_333642,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  modalTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 20,
    fontWeight: 'bold'
  },
  modalCloseBtn: {
    padding: 6,
    backgroundColor: 'white',
    borderRadius: 20
  },
  inputGroup: {
    // marginBottom removed in favor of flexbox gap
  },
  filterScrollContainer: {
    gap: height * 0.025,
    paddingBottom: height * 0.03
  },
  inputLabel: {
    color: COLORS.HEX_A0A2A8,
    fontSize: 14,
    marginBottom: 8
  },
  inputField: {
    backgroundColor: COLORS.HEX_2A2D36,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: COLORS.HEX_FFFFFF,
    fontSize: 15,
    borderWidth: 1,
    borderColor: 'transparent'
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.HEX_2A2D36,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    borderWidth: 1,
    borderColor: 'transparent'
  },
  inputIcon: {
    marginRight: 10
  },
  currencySymbol: {
    color: COLORS.HEX_7A7B82,
    fontSize: 15,
    marginRight: 6,
    fontWeight: '500'
  },
  inputFieldWithIcon: {
    flex: 1,
    color: COLORS.HEX_FFFFFF,
    fontSize: 15,
    padding: 0
  },
  priceRangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  priceRangeInput: {
    flex: 1
  },
  filterButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20
  },
  filterResetBtn: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: COLORS.HEX_2A2D36,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginRight: 10
  },
  filterResetText: {
    color: COLORS.HEX_FFFFFF,
    fontWeight: '600'
  },
  filterApplyBtn: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'white',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginLeft: 10
  },
  filterApplyText: {
    color: 'black',
    fontWeight: 'bold'
  },
  filterCategoryChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.HEX_2A2D36,
    marginBottom: 8
  },
  filterChipActive: {
    backgroundColor: COLORS.HEX_FFFFFF
  },
  filterChipText: {
    color: COLORS.HEX_7A7B82,
    fontSize: 14
  },
  filterChipTextActive: {
    color: COLORS.HEX_111,
    fontWeight: '600'
  }
});