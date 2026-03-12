import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator, Dimensions, StatusBar, FlatList, useColorScheme, StyleSheet, Modal, TextInput } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { fetchProducts, fetchCategories, setSelectedCategoryId } from '../../../store/slices/productSlice';
import { useNavigation } from '@react-navigation/native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { AccessoryInactiveIcon, BeautyInactiveIcon, MenInActiveIcon, WomenActiveIcon } from '../../../assets/icons';
import { STRINGS } from "../../../constants/strings";
import { COLORS } from "../../../constants/colors";
const {
    width
} = Dimensions.get('window');
const ICONS = [WomenActiveIcon, MenInActiveIcon, AccessoryInactiveIcon, BeautyInactiveIcon];
export default function Home() {
    const dispatch = useAppDispatch();
    const isDarkMode = useColorScheme() === 'dark';
    const navigation = useNavigation<any>();
    const {
        products,
        categories,
        status,
        selectedCategoryId
    } = useAppSelector(state => state.products);
    const [isFilterVisible, setFilterVisible] = useState(false);
    const [filterTitle, setFilterTitle] = useState('');
    const [filterPrice, setFilterPrice] = useState('');
    const [filterPriceMin, setFilterPriceMin] = useState('');
    const [filterPriceMax, setFilterPriceMax] = useState('');
    const [tempCategoryId, setTempCategoryId] = useState<number | null>(null);
    useEffect(() => {
        if (isFilterVisible) {
            setTempCategoryId(selectedCategoryId);
        }
    }, [isFilterVisible, selectedCategoryId]);
    const applyFilters = () => {
        dispatch(setSelectedCategoryId(tempCategoryId));
        const params: any = {};
        if (tempCategoryId) params.categoryId = tempCategoryId;
        if (filterTitle.trim()) params.title = filterTitle;
        if (filterPrice) params.price = Number(filterPrice);
        if (filterPriceMin) params.price_min = Number(filterPriceMin);
        if (filterPriceMax) params.price_max = Number(filterPriceMax);
        dispatch(fetchProducts(params));
        setFilterVisible(false);
    };
    const resetFilters = () => {
        setTempCategoryId(null);
        setFilterTitle('');
        setFilterPrice('');
        setFilterPriceMin('');
        setFilterPriceMax('');
        dispatch(setSelectedCategoryId(null));
        dispatch(fetchProducts());
        setFilterVisible(false);
    };
    useEffect(() => {
        dispatch(fetchProducts());
        if (categories.length === 0) {
            dispatch(fetchCategories());
        }
    }, [dispatch, categories.length]);
    const featureProducts = products.slice(0, 4);
    const recommendedProducts = products.slice(4, 9);
    const renderHeader = () => <View style={styles.header}>
        <Text style={styles.headerTitle}>{STRINGS.STYLINX}</Text>
        <TouchableOpacity onPress={() => setFilterVisible(true)}>
            <Text style={{
                fontSize: 16,
                color: 'white',
                fontWeight: "700"
            }}>{"Apply Filter"}</Text>
        </TouchableOpacity>
    </View>;
    const renderCategories = () => <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
        {categories.slice(0, 8).map((cat, index) => {
            const IconComponent = ICONS[index % ICONS.length];
            const isActive = selectedCategoryId === cat.id;
            return <TouchableOpacity key={cat.id} style={[styles.categoryIconWrapper, {
                marginRight: 25
            }]} onPress={() => {
                dispatch(setSelectedCategoryId(cat.id));
                dispatch(fetchProducts({
                    categoryId: cat.id
                })); // Hitting the API
                // Stay on Home tab and let the list or some component update
            }}>
                <View style={isActive ? styles.iconOuterCircleActive : styles.iconOuterCircleInactive}>
                    <View style={isActive ? styles.iconInnerCircleActive : styles.iconInnerCircleInactive}>
                        <IconComponent width={26} height={26} />
                    </View>
                </View>
                <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>{cat.name}</Text>
            </TouchableOpacity>;
        })}
    </ScrollView>;
    const renderSectionHeader = (title: string, onShowAll?: () => void) => <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {onShowAll && <TouchableOpacity onPress={onShowAll}>
            <Text style={styles.showAllText}>{STRINGS.SHOW_ALL}</Text>
        </TouchableOpacity>}
    </View>;
    const renderFilterModal = () => <Modal visible={isFilterVisible} animationType="slide" transparent={true} onRequestClose={() => setFilterVisible(false)}>
        <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
                <View style={styles.modalDragHandle} />
                <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>{STRINGS.FILTERS}</Text>
                    <TouchableOpacity onPress={() => setFilterVisible(false)} style={styles.modalCloseBtn}>
                        <Text>{"Close"}</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.filterScrollContainer}>
                    {/* Title */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>{STRINGS.TITLE}</Text>
                        <TextInput style={styles.inputField} placeholder={STRINGS.SEARCH_BY_NAME} placeholderTextColor={COLORS.HEX_7A7B82} value={filterTitle} onChangeText={setFilterTitle} />
                    </View>

                    {/* Category */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>{STRINGS.CATEGORY}</Text>
                        <View style={styles.filterCategoryChips}>
                            <TouchableOpacity style={[styles.filterChip, tempCategoryId === null && styles.filterChipActive]} onPress={() => setTempCategoryId(null)}>
                                <Text style={[styles.filterChipText, tempCategoryId === null && styles.filterChipTextActive]}>{STRINGS.ALL_CATEG}</Text>
                            </TouchableOpacity>
                            {categories.slice(0, 5).map(cat => <TouchableOpacity key={cat.id} style={[styles.filterChip, tempCategoryId === cat.id && styles.filterChipActive]} onPress={() => setTempCategoryId(cat.id)}>
                                <Text style={[styles.filterChipText, tempCategoryId === cat.id && styles.filterChipTextActive]}>{cat.name}</Text>
                            </TouchableOpacity>)}
                        </View>
                    </View>

                    {/* Price Exact */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>{STRINGS.EXACT_PRICE}</Text>
                        <TextInput style={styles.inputField} placeholder={STRINGS.N_0_00} placeholderTextColor={COLORS.HEX_7A7B82} keyboardType="numeric" value={filterPrice} onChangeText={setFilterPrice} />
                    </View>

                    {/* Price Range */}
                    <View style={[styles.inputGroup, styles.priceRangeRow]}>
                        <View style={[styles.priceRangeInput, {
                            marginRight: 10
                        }]}>
                            <Text style={styles.inputLabel}>{STRINGS.MIN_PRICE}</Text>
                            <TextInput style={styles.inputField} placeholder={STRINGS.N_0_00} placeholderTextColor={COLORS.HEX_7A7B82} keyboardType="numeric" value={filterPriceMin} onChangeText={setFilterPriceMin} />
                        </View>
                        <View style={[styles.priceRangeInput, {
                            marginLeft: 10
                        }]}>
                            <Text style={styles.inputLabel}>{STRINGS.MAX_PRICE}</Text>
                            <TextInput style={styles.inputField} placeholder={STRINGS.N_0_00} placeholderTextColor={COLORS.HEX_7A7B82} keyboardType="numeric" value={filterPriceMax} onChangeText={setFilterPriceMax} />
                        </View>
                    </View>

                    <View style={styles.filterButtonsRow}>
                        <TouchableOpacity style={styles.filterResetBtn} onPress={resetFilters}>
                            <Text style={styles.filterResetText}>{STRINGS.RESET}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.filterApplyBtn} onPress={applyFilters}>
                            <Text style={styles.filterApplyText}>{STRINGS.APPLY_FILTERS}</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        </View>
    </Modal>;
    return <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {renderHeader()}
            {renderCategories()}

            {/* Hero Banner */}
            <View style={styles.heroBannerContainer}>
                <Image source={{
                    uri: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80'
                }} style={styles.heroBannerImage} />
                <View style={styles.heroBannerOverlay}>
                    <Text style={styles.heroBannerText}>{STRINGS.AUTUMN}</Text>
                    <Text style={styles.heroBannerText}>{STRINGS.COLLECTION}</Text>
                    <Text style={styles.heroBannerText}>{STRINGS.N_2021}</Text>

                    <View style={styles.paginationDots}>
                        <View style={[styles.dot, styles.dotActive]} />
                        <View style={styles.dot} />
                        <View style={styles.dot} />
                    </View>
                </View>
            </View>

            {/* Feature Products */}
            {renderSectionHeader('Feature Products', () => { })}
            {status === 'loading' ? <ActivityIndicator size="small" color={COLORS.HEX_FFFFFF} style={{
                marginVertical: 20
            }} /> : <FlatList horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{
                paddingHorizontal: 20
            }} data={featureProducts.length > 0 ? featureProducts : [1, 2, 3] as any[]} // Mock if empty
                keyExtractor={(item, index) => item?.id?.toString() || index.toString()} renderItem={({
                    item
                }) => {
                    const imageUri = item.images?.[0]?.replace(/^[["]+|[\]"]+$/g, '') || '';
                    return <TouchableOpacity style={styles.featureCard} onPress={() => navigation.navigate('ProductDetails', {
                        product: item
                    })}>
                        <View style={styles.featureImageContainer}>
                            <Image source={{
                                uri: imageUri || 'https://via.placeholder.com/150'
                            }} style={styles.featureImage} />
                        </View>
                        <Text style={styles.featureTitle} numberOfLines={1}>
                            {item.title}
                        </Text>
                        {item.price && <Text style={styles.featurePrice}>{'$'}{item.price.toFixed(2)}
                        </Text>}
                    </TouchableOpacity>;
                }} />}

            {/* Promotional Block */}
            <View style={styles.promoAdBlock}>
                <View style={styles.promoAdContent}>
                    <View style={styles.promoAdLine} />
                    <Text style={styles.promoAdSub}>{STRINGS.NEW_COLLECTION}</Text>
                    <Text style={styles.promoAdTitle}>{STRINGS.HANG_OUT}</Text>
                    <Text style={styles.promoAdTitle}>{STRINGS.PARTY}</Text>
                </View>
                <Image source={{
                    uri: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80'
                }} style={styles.promoAdImageMask} />
            </View>

            {/* Recommended */}
            {renderSectionHeader('Recommended', () => { })}
            {status === 'loading' ? <ActivityIndicator size="small" color={COLORS.HEX_FFFFFF} style={{
                marginVertical: 20
            }} /> : <FlatList horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{
                paddingHorizontal: 20
            }} data={recommendedProducts.length > 0 ? recommendedProducts : [1, 2] as any[]} // Mock if empty
                keyExtractor={(item, index) => item?.id?.toString() || index.toString()} renderItem={({
                    item
                }) => {
                    const imageUri = item.images?.[0]?.replace(/^[["]+|[\]"]+$/g, '') || '';
                    return <TouchableOpacity style={styles.recommendedCard} onPress={() => navigation.navigate('ProductDetails', {
                        product: item
                    })}>
                        <Image source={{
                            uri: imageUri
                        }} style={styles.recommendedImage} />
                        <View style={styles.recommendedDetails}>
                            <Text style={styles.recommendedTitle} numberOfLines={2}>
                                {item.title}
                            </Text>
                            {item.price && <Text style={styles.recommendedPrice}>{'$'}{item.price.toFixed(2)}
                            </Text>}
                        </View>
                    </TouchableOpacity>;
                }} />}

            {/* Top Collection */}
            <View style={{
                marginBottom: 40
            }}>
                {renderSectionHeader('Top Collection', () => { })}

                <View style={styles.topCollectionBanner}>
                    <View style={styles.promoAdContent}>
                        <View style={styles.promoAdLine} />
                        <Text style={styles.promoAdSub}>{STRINGS.SALE_UP_TO_40}</Text>
                        <Text style={styles.promoAdTitle}>{STRINGS.FOR_SLIM}</Text>
                        <Text style={styles.promoAdTitle}>{STRINGS.BEAUTY}</Text>
                    </View>
                    <Image source={{
                        uri: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80'
                    }} style={styles.topCollectionCircleImage} />
                </View>

                <View style={styles.topCollectionBanner}>
                    <View style={styles.promoAdContent}>
                        <View style={styles.promoAdLine} />
                        <Text style={styles.promoAdSub}>{STRINGS.SUMMER_COLLECTION_2021}</Text>
                        <Text style={styles.promoAdTitle}>{STRINGS.MOST_SEXY}</Text>
                        <Text style={styles.promoAdTitle}>{STRINGS.FABULOUS}</Text>
                        <Text style={styles.promoAdTitle}>{STRINGS.DESIGN}</Text>
                    </View>
                    <Image source={{
                        uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80'
                    }} style={[styles.topCollectionCircleImage, {
                        width: 140,
                        height: 140,
                        borderRadius: 70,
                        right: 10
                    }]} />
                </View>

                <View style={styles.gridRow}>
                    <View style={styles.gridCard}>
                        <Image source={{
                            uri: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&q=80'
                        }} style={[StyleSheet.absoluteFillObject, styles.gridImageOpacity]} />
                        <View style={styles.gridContent}>
                            <Text style={styles.gridSub}>{STRINGS.T_SHIRTS}</Text>
                            <Text style={styles.gridTitle}>{STRINGS.THE}</Text>
                            <Text style={styles.gridTitle}>{STRINGS.OFFICE}</Text>
                            <Text style={styles.gridTitle}>{STRINGS.LIFE}</Text>
                        </View>
                    </View>
                    <View style={styles.gridCard}>
                        <Image source={{
                            uri: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&q=80'
                        }} style={[StyleSheet.absoluteFillObject, styles.gridImageOpacity]} />
                        <View style={styles.gridContent}>
                            <Text style={styles.gridSub}>{STRINGS.DRESSES}</Text>
                            <Text style={styles.gridTitle}>{STRINGS.ELEGANT}</Text>
                            <Text style={styles.gridTitle}>{STRINGS.DESIGN}</Text>
                        </View>
                    </View>
                </View>
            </View>

        </ScrollView>
        {renderFilterModal()}
    </SafeAreaView>;
}