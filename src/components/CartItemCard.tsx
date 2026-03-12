import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { CartItem } from '../types';
import { COLORS, SIZES } from '../utils/theme';
import Icon from 'react-native-vector-icons/Ionicons';
import { useAppDispatch } from '../store/hooks';
import { updateQuantity, removeFromCart } from '../store/slices/cartSlice';
import { STRINGS } from "../constants/strings";
interface Props {
  item: CartItem;
}
export default function CartItemCard({
  item
}: Props) {
  const dispatch = useAppDispatch();
  const imageUri = item.images?.[0]?.replace(/^[["]+|[\]"]+$/g, '') || 'https://via.placeholder.com/200';
  const decreaseQuantity = () => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({
        id: item.id,
        quantity: item.quantity - 1
      }));
    } else {
      dispatch(removeFromCart(item.id));
    }
  };
  const increaseQuantity = () => {
    dispatch(updateQuantity({
      id: item.id,
      quantity: item.quantity + 1
    }));
  };
  return <View style={styles.card}>
            <Image source={{
      uri: imageUri
    }} style={styles.image} />
            <View style={styles.details}>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.price}>{STRINGS.TEXT}{(item.price * item.quantity).toFixed(2)}</Text>
            </View>
            <View style={styles.actions}>
                <TouchableOpacity style={styles.actionButton} onPress={decreaseQuantity}>
                    <Icon name="remove" size={16} color={COLORS.primary} />
                </TouchableOpacity>
                <Text style={styles.quantity}>{item.quantity}</Text>
                <TouchableOpacity style={styles.actionButton} onPress={increaseQuantity}>
                    <Icon name="add" size={16} color={COLORS.primary} />
                </TouchableOpacity>
            </View>
        </View>;
}
const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    padding: SIZES.sm,
    borderRadius: SIZES.radius,
    marginBottom: SIZES.md,
    alignItems: 'center',
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: SIZES.radius,
    marginRight: SIZES.md
  },
  details: {
    flex: 1,
    justifyContent: 'center'
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: SIZES.xs
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.accent
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: SIZES.radius,
    padding: SIZES.xs
  },
  actionButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 1
    },
    shadowOpacity: 0.1,
    shadowRadius: 2
  },
  quantity: {
    width: 30,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary
  }
});