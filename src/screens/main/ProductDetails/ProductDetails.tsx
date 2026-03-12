import React, { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { View, Text, Image, TouchableOpacity, ScrollView, Dimensions, StatusBar, ActivityIndicator, useColorScheme } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '../../../store/hooks';
import { addToCart } from '../../../store/slices/cartSlice';
import { BackIconDark, WishListIcon, StarIcon, CartIcon, ExpandDown, EditIcon } from '../../../assets/icons';
import { STRINGS } from "../../../constants/strings";
import { COLORS } from "../../../constants/colors";
const {
  width
} = Dimensions.get('window');
export default function ProductDetails() {
  const isDarkMode = useColorScheme() === 'dark';
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const {
    product: initialProduct
  } = route.params || {};
  const [product, setProduct] = useState<any>(initialProduct);
  const [isLoading, setIsLoading] = useState(!initialProduct);
  useEffect(() => {
    const fetchProductDetail = async () => {
      const productId = initialProduct?.id || product?.id || 1;
      try {
        const response = await fetch(`https://api.escuelajs.co/api/v1/products/${productId}`);
        const data = await response.json();
        console.log(`[API Response] https://api.escuelajs.co/api/v1/products/${productId}:`, data);
        if (data && !data.error) {
          setProduct(data);
        }
      } catch (error) {
        console.error('Error fetching product details:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProductDetail();
  }, [initialProduct?.id, product?.id]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReadMoreButton, setShowReadMoreButton] = useState(false);
  useEffect(() => {
    if (product?.colors?.length > 0 && !selectedColor) setSelectedColor(product.colors[0]);
    if (product?.sizes?.length > 0 && !selectedSize) setSelectedSize(product.sizes[0]);
  }, [product?.colors, product?.sizes, selectedColor, selectedSize]);
  const colors = product?.colors || [];
  const sizes = product?.sizes || [];
  useEffect(() => {
    setIsExpanded(false);
    setShowReadMoreButton(false);
  }, [product?.id]);
  const rawImages = product?.images || [];
  const images = rawImages.map((img: string) => img.replace(/^[["]+|[\]"]+$/g, ''));
  const handleAddToCart = () => {
    dispatch(addToCart(product));
    navigation.navigate('Main', {
      screen: 'CartStack'
    });
  };
  if (isLoading) {
    return <SafeAreaView style={[styles.container, {
      justifyContent: 'center',
      alignItems: 'center'
    }]}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ActivityIndicator size="large" color={COLORS.HEX_3B7E68} />
    </SafeAreaView>;
  }
  return <SafeAreaView style={styles.container}>
    <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{
      paddingBottom: 100
    }}>
      {/* Image Section */}
      <View style={styles.imageContainer}>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButtonDark} onPress={() => navigation.goBack()}>
            <BackIconDark width={24} height={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButtonLight}>
            <WishListIcon width={24} height={24} />
          </TouchableOpacity>
        </View>

        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} onScroll={e => {
          const slide = Math.round(e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width);
          if (slide !== activeIndex) {
            setActiveIndex(slide);
          }
        }} scrollEventThrottle={16}>
          {images.map((img: string, index: number) => <Image key={index} source={{
            uri: img
          }} style={styles.image} />)}
        </ScrollView>

        {/* Pagination */}
        <View style={styles.pagination}>
          {images.map((_: any, index: number) => <View key={index} style={[styles.dot, activeIndex === index && styles.activeDot]}>
            {activeIndex === index && <View style={styles.activeDotInner} />}
          </View>)}
        </View>
      </View>

      {/* Details Section */}
      <View style={styles.detailsContainer}>
        {/* Title & Price */}
        <View style={styles.titleRow}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>{'$'}{product.price.toFixed(2)}</Text>
        </View>

        {/* Ratings */}
        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} width={16} height={16} style={{
            marginRight: 2
          }} />)}
          <Text style={styles.ratingText}>{STRINGS.N_83}</Text>
        </View>

        {/* Color & Size */}
        {(colors.length > 0 || sizes.length > 0) && <View style={styles.attributesRow}>
          {colors.length > 0 && <View style={styles.colorSection}>
            <Text style={styles.sectionSubTitle}>{STRINGS.COLOR}</Text>
            <View style={styles.colorOptions}>
              {colors.map((color: string, index: number) => <TouchableOpacity key={index} onPress={() => setSelectedColor(color)} style={[styles.colorCircleWrapper, selectedColor === color && styles.colorCircleActive]}>
                <View style={[styles.colorCircle, {
                  backgroundColor: color
                }]} />
              </TouchableOpacity>)}
            </View>
          </View>}
          {sizes.length > 0 && <View style={styles.sizeSection}>
            <Text style={styles.sectionSubTitle}>{STRINGS.SIZE}</Text>
            <View style={styles.sizeOptions}>
              {sizes.map((size: string) => <TouchableOpacity key={size} onPress={() => setSelectedSize(size)} style={[styles.sizeBox, selectedSize === size && styles.sizeBoxActive]}>
                <Text style={[styles.sizeText, selectedSize === size && styles.sizeTextActive]}>{size}</Text>
              </TouchableOpacity>)}
            </View>
          </View>}
        </View>}

        {/* Description */}
        <View style={styles.divider} />
        <TouchableOpacity style={styles.accordionHeader}>
          <Text style={styles.accordionTitle}>{STRINGS.DESCRIPTION}</Text>
          <ExpandDown width={16} height={16} style={{
            marginRight: 2
          }} />
        </TouchableOpacity>
        <Text style={styles.descriptionText} numberOfLines={isExpanded ? undefined : 3} onTextLayout={e => {
          if (e.nativeEvent.lines.length > 3 && !isExpanded) {
            setShowReadMoreButton(true);
          }
        }}>
          {product.description}
        </Text>
        {showReadMoreButton && <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
          <Text style={styles.readMore}>{isExpanded ? 'Read less' : 'Read more'}</Text>
        </TouchableOpacity>}

        {/* Reviews Accordion */}
        <View style={styles.divider} />
        <TouchableOpacity style={styles.accordionHeader}>
          <Text style={styles.accordionTitle}>{STRINGS.REVIEWS}</Text>
          <ExpandDown width={16} height={16} style={{
            marginRight: 2
          }} />
        </TouchableOpacity>

        <View style={styles.reviewSummary}>
          <View style={styles.reviewScoreBox}>
            <Text style={styles.reviewScore}>{STRINGS.N_4_9}</Text>
            <Text style={styles.reviewOutOf}>{STRINGS.OUT_OF_5}</Text>
          </View>
          <View style={styles.reviewBarsContainer}>
            <View style={styles.reviewStarsSummary}>
              {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} width={10} height={10} style={{
                marginRight: 2
              }} />)}
            </View>
            <Text style={styles.reviewCountRight}>{STRINGS.N_83_RATINGS}</Text>
          </View>
        </View>

        <View style={styles.progressBars}>
          {[{
            star: 5,
            pct: '80%',
            flex: 0.8
          }, {
            star: 4,
            pct: '12%',
            flex: 0.12
          }, {
            star: 3,
            pct: '5%',
            flex: 0.05
          }, {
            star: 2,
            pct: '3%',
            flex: 0.03
          }, {
            star: 1,
            pct: '0%',
            flex: 0
          }].map(item => <View key={item.star} style={styles.progressRow}>
            <Text style={styles.progressStarText}>{item.star}{STRINGS.TEXT}</Text>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, {
                width: `${item.flex * 100}%`
              }]} />
            </View>
            <Text style={styles.progressPct}>{item.pct}</Text>
          </View>)}
        </View>

        <View style={styles.reviewActions}>
          <Text style={styles.reviewCountLeft}>{STRINGS.N_47_REVIEWS}</Text>
          <TouchableOpacity style={styles.writeReviewBtn}>
            <Text style={styles.writeReviewText}>{STRINGS.WRITE_A_REVIEW}</Text>
            <EditIcon width={12} height={12} style={{
              marginLeft: 6
            }} />
          </TouchableOpacity>
        </View>

        <View style={styles.reviewList}>
          <View style={styles.reviewItem}>
            <View style={styles.reviewHeader}>
              <View style={styles.reviewAvatar} />
              <View style={styles.reviewHeaderText}>
                <Text style={styles.reviewerName}>{STRINGS.JENNIFER_ROSE}</Text>
                <View style={{
                  flexDirection: 'row',
                  marginTop: 4
                }}>
                  {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} width={8} height={8} style={{
                    marginRight: 2
                  }} />)}
                </View>
              </View>
              <Text style={styles.reviewTime}>{STRINGS.N_5M_AGO}</Text>
            </View>
            <Text style={styles.reviewBody}>
              I love it. Awesome customer service!! Helped me out with adding an additional item to my order. Thanks again!
            </Text>
          </View>

          <View style={styles.reviewItem}>
            <View style={styles.reviewHeader}>
              <View style={styles.reviewAvatar} />
              <View style={styles.reviewHeaderText}>
                <Text style={styles.reviewerName}>{STRINGS.KELLY_RIHANA}</Text>
                <View style={{
                  flexDirection: 'row',
                  marginTop: 4
                }}>
                  {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} width={8} height={8} style={{
                    marginRight: 2
                  }} />)}
                </View>
              </View>
              <Text style={styles.reviewTime}>{STRINGS.N_5M_AGO}</Text>
            </View>
            <Text style={styles.reviewBody}>
              I'm very happy with order. It was delivered on and good quality. Recommended!
            </Text>
          </View>
        </View>

        {/* Similar Product */}
        <View style={styles.divider} />
        <TouchableOpacity style={styles.accordionHeader}>
          <Text style={styles.accordionTitle}>{STRINGS.SIMILAR_PRODUCT}</Text>
          <ExpandDown width={16} height={16} style={{
            marginRight: 2
          }} />
        </TouchableOpacity>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.similarScroll}>
          <TouchableOpacity style={styles.similarCard}>
            <Image source={{
              uri: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=600&q=80'
            }} style={styles.similarImg} />
            <Text style={styles.similarTitle}>{STRINGS.RISE_CROP_HOODIE}</Text>
            <Text style={styles.similarPrice}>{STRINGS.N_43_00}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.similarCard}>
            <Image source={{
              uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80'
            }} style={styles.similarImg} />
            <Text style={styles.similarTitle}>{STRINGS.GYM_CROP_TOP}</Text>
            <Text style={styles.similarPrice}>{STRINGS.N_39_99}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.similarCard}>
            <Image source={{
              uri: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?w=600&q=80'
            }} style={styles.similarImg} />
            <Text style={styles.similarTitle}>{STRINGS.SPORT_SWEATS}</Text>
            <Text style={styles.similarPrice}>{STRINGS.N_47_99}</Text>
          </TouchableOpacity>
        </ScrollView>

      </View>
    </ScrollView>

    {/* Bottom Add to Cart */}
    <View style={styles.footerContainer}>
      <TouchableOpacity style={styles.addToCartFloating} onPress={handleAddToCart}>
        <CartIcon width={20} height={20} fill={COLORS.HEX_000000} />
        <Text style={styles.addToCartFloatingText}>{STRINGS.ADD_TO_CART}</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>;
}