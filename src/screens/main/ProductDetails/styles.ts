import { StyleSheet, Dimensions } from 'react-native';
import { COLORS } from "../../../constants/colors";
const {
  width
} = Dimensions.get('window');
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#FFFFFF',
    backgroundColor: COLORS.HEX_121212
  },
  imageContainer: {
    width: width,
    height: width * 1.3,
    backgroundColor: COLORS.HEX_FFFFFF,
    overflow: 'hidden'
  },
  headerIcons: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10
  },
  iconButtonDark: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.HEX_1C1C1E,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconButtonLight: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.HEX_FFFFFF,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.HEX_000,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  image: {
    width: width,
    height: width * 1.3,
    resizeMode: 'contain'
  },
  pagination: {
    position: 'absolute',
    bottom: 45,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.HEX_999,
    marginHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center'
  },
  activeDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: COLORS.HEX_555,
    backgroundColor: 'transparent'
  },
  activeDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.HEX_333
  },
  detailsContainer: {
    paddingHorizontal: 24,
    paddingTop: 30,
    backgroundColor: COLORS.HEX_121212,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.HEX_FFFFFF,
    flex: 1,
    marginRight: 10
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.HEX_FFFFFF
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24
  },
  ratingText: {
    color: COLORS.HEX_888,
    fontSize: 12,
    marginLeft: 6
  },
  attributesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24
  },
  sectionSubTitle: {
    color: COLORS.HEX_888,
    fontSize: 12,
    marginBottom: 10
  },
  colorSection: {
    flex: 1
  },
  sizeSection: {
    flex: 1,
    alignItems: 'flex-start'
  },
  colorOptions: {
    flexDirection: 'row'
  },
  colorCircleWrapper: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  },
  colorCircleActive: {
    borderWidth: 1.5,
    borderColor: COLORS.HEX_FFFFFF
  },
  colorCircle: {
    width: 20,
    height: 20,
    borderRadius: 10
  },
  sizeOptions: {
    flexDirection: 'row'
  },
  sizeBox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.HEX_242424,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  },
  sizeBoxActive: {
    backgroundColor: COLORS.HEX_FFFFFF
  },
  sizeText: {
    color: COLORS.HEX_888,
    fontSize: 12,
    fontWeight: '600'
  },
  sizeTextActive: {
    color: COLORS.HEX_000
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.HEX_2A2A2A,
    marginVertical: 18
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10
  },
  accordionTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 16,
    fontWeight: '600'
  },
  descriptionText: {
    color: COLORS.HEX_999,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 8
  },
  readMore: {
    color: COLORS.HEX_3B7E68,
    fontSize: 13,
    fontWeight: '500'
  },
  reviewSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 15
  },
  reviewScoreBox: {
    flexDirection: 'row',
    alignItems: 'baseline'
  },
  reviewScore: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 36,
    fontWeight: '700',
    marginRight: 6
  },
  reviewOutOf: {
    color: COLORS.HEX_888,
    fontSize: 10
  },
  reviewBarsContainer: {
    alignItems: 'flex-end',
    justifyContent: 'center'
  },
  reviewStarsSummary: {
    flexDirection: 'row',
    marginBottom: 4
  },
  reviewCountRight: {
    color: COLORS.HEX_888,
    fontSize: 10
  },
  progressBars: {
    marginBottom: 20
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  progressStarText: {
    color: COLORS.HEX_888,
    fontSize: 12,
    width: 10
  },
  progressBarBg: {
    flex: 1,
    height: 4,
    backgroundColor: COLORS.HEX_333,
    borderRadius: 2,
    marginHorizontal: 10
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.HEX_3B7E68,
    borderRadius: 2
  },
  progressPct: {
    color: COLORS.HEX_888,
    fontSize: 12,
    width: 30,
    textAlign: 'right'
  },
  reviewActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  reviewCountLeft: {
    color: COLORS.HEX_888,
    fontSize: 12
  },
  writeReviewBtn: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  writeReviewText: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 12,
    fontWeight: '600'
  },
  reviewList: {
    marginBottom: 10
  },
  reviewItem: {
    marginBottom: 24
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
  reviewAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
    backgroundColor: 'pink'
  },
  reviewHeaderText: {
    flex: 1
  },
  reviewerName: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 14,
    fontWeight: '600'
  },
  reviewTime: {
    color: COLORS.HEX_666,
    fontSize: 12
  },
  reviewBody: {
    color: COLORS.HEX_999,
    fontSize: 13,
    lineHeight: 18
  },
  similarScroll: {
    marginBottom: 20,
    marginTop: 10,
    marginHorizontal: -24,
    paddingHorizontal: 24
  },
  similarCard: {
    width: 120,
    marginRight: 16
  },
  similarImg: {
    width: 120,
    height: 150,
    borderRadius: 12,
    marginBottom: 8,
    backgroundColor: COLORS.HEX_FAFAFA
  },
  similarTitle: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 4
  },
  similarPrice: {
    color: COLORS.HEX_FFFFFF,
    fontSize: 13,
    fontWeight: '700'
  },
  footerContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: 12
  },
  addToCartFloating: {
    flexDirection: 'row',
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.HEX_FFFFFF,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingBottom: 15
  },
  addToCartFloatingText: {
    color: COLORS.HEX_000000,
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 10
  }
});