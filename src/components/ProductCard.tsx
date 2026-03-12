import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Product } from '../types';
import { COLORS, SIZES } from '../utils/theme';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAppDispatch } from '../store/hooks';
import { addToCart } from '../store/slices/cartSlice';
import { STRINGS } from "../constants/strings";
interface Props {
  product: Product;
  onPress: () => void;
}
export default function ProductCard({
  product,
  onPress
}: Props) {
  const dispatch = useAppDispatch();
  const imageUri = product.images?.[0]?.replace(/^[["]+|[\]"]+$/g, '') || 'https://via.placeholder.com/200';
  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };
  return <TouchableOpacity style={styles.card} onPress={onPress}>
            <Image source={{
      uri: imageUri
    }} style={styles.image} />
            <View style={styles.details}>
                <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
                <Text style={styles.category}>{product.category?.name || 'Category'}</Text>
                <View style={styles.footer}>
                    <Text style={styles.price}>{STRINGS.TEXT}{product.price.toFixed(2)}</Text>
                    <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
                        <Icon name="add" size={20} color={COLORS.surface} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>;
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.md,
    overflow: 'hidden',
    width: '48%',
    elevation: 3,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover'
  },
  details: {
    padding: SIZES.sm
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 4
  },
  category: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: SIZES.sm
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary
  },
  addButton: {
    backgroundColor: COLORS.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  }
});