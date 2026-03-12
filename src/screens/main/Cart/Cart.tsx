import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { View, Text, Image, TouchableOpacity, ScrollView, StatusBar, useColorScheme } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector, useAppDispatch } from '../../../store/hooks';
import { updateQuantity } from '../../../store/slices/cartSlice';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { AddIcon, BackIconDark, CheckImage, MinusIcon } from '../../../assets/icons';
import { STRINGS } from "../../../constants/strings";
import { COLORS } from "../../../constants/colors";
export default function Cart() {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const {
    items
  } = useAppSelector(state => state.cart);

  // Selected items state, to mimic the checkbox in the UI
  const [selectedItems, setSelectedItems] = useState<number[]>(items.map(item => item.id));
  const toggleSelection = (id: number) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };
  const handleIncrement = (id: number, currentQuantity: number) => {
    dispatch(updateQuantity({
      id,
      quantity: currentQuantity + 1
    }));
  };
  const handleDecrement = (id: number, currentQuantity: number) => {
    dispatch(updateQuantity({
      id,
      quantity: currentQuantity - 1
    }));
  };

  // Derived values for the summary based on selected items
  const selectedCartItems = items.filter(item => selectedItems.includes(item.id));
  const subtotal = selectedCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 0 : 0; // 'Freeship' in UI
  const total = subtotal + shipping;
  return <SafeAreaView style={styles.container}>
    <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <BackIconDark width={24} height={24} color={COLORS.HEX_FFF} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>{STRINGS.YOUR_CART}</Text>
      <View style={{
        width: 40
      }} />
    </View>

    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      {items.length === 0 ? <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{STRINGS.YOUR_CART_IS_EMPTY}</Text>
      </View> : items.map(item => {
        const isSelected = selectedItems.includes(item.id);
        const rawImages = item.images || [];
        const imageUri = rawImages.length > 0 && typeof rawImages[0] === 'string' ? rawImages[0].replace(/^[["]+|[\]"]+$/g, '') : undefined;
        return <View key={item.id} style={styles.cartItemContainer}>
          <View style={styles.imageContainer}>
            <Image source={{
              uri: imageUri
            }} style={styles.itemImage} resizeMode="contain" />
          </View>

          <View style={styles.itemDetails}>
            <View style={styles.itemTitleRow}>
              <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
              <TouchableOpacity onPress={() => toggleSelection(item.id)} style={[styles.checkboxContainer, isSelected && styles.checkboxActive]}>
                {isSelected && <CheckImage width={14} height={14} color={COLORS.HEX_1C1C1E} />}
              </TouchableOpacity>
            </View>

            <Text style={styles.itemPrice}>{"$"}{item.price.toFixed(2)}</Text>

            <View style={styles.itemBottomRow}>
              <Text style={styles.itemAttributes}>{STRINGS.SIZE_L_COLOR_CREAM}</Text>

              <View style={styles.quantityContainer}>
                <TouchableOpacity onPress={() => handleDecrement(item.id, item.quantity)} style={styles.qtyBtn}>
                  <MinusIcon width={12} height={12} color={COLORS.HEX_FFF} />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => handleIncrement(item.id, item.quantity)} style={styles.qtyBtn}>
                  <AddIcon width={12} height={12} color={COLORS.HEX_FFF} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>;
      })}
    </ScrollView>

    {items.length > 0 && <View style={styles.summaryContainer}>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>{STRINGS.PRODUCT_PRICE}</Text>
        <Text style={styles.summaryValue}>{'$'}{subtotal.toFixed(2)}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>{STRINGS.SHIPPING}</Text>
        <Text style={styles.summaryValue}>{STRINGS.FREESHIP}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.summaryRow}>
        <Text style={styles.summaryTotalLabel}>{STRINGS.SUBTOTAL}</Text>
        <Text style={styles.summaryTotalValue}>{'$'}{total.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.checkoutButton} onPress={() => navigation.navigate('CheckoutShipping')}>
        <Text style={styles.checkoutButtonText}>{STRINGS.PROCEED_TO_CHECKOUT}</Text>
      </TouchableOpacity>
    </View>}

  </SafeAreaView>;
}