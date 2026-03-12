import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../types';
import Home from '../screens/main/Home/Home';
import Discover from '../screens/main/Discover/Discover';
import Cart from '../screens/main/Cart/Cart';
import Profile from '../screens/main/Profile/Profile';
import Icon from 'react-native-vector-icons/Feather';
import { useAppSelector } from '../store/hooks';
import { HomeIcon, SearchIcon, CartTabIcon, ProfileIcon } from '../assets/icons';
import { COLORS } from "../constants/colors";
const Tab = createBottomTabNavigator<MainTabParamList>();
export default function MainTabNavigator() {
  const cartItems = useAppSelector(state => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  return <Tab.Navigator screenOptions={({
    route
  }) => ({
    headerShown: false,
    tabBarActiveTintColor: COLORS.HEX_FFFFFF,
    tabBarInactiveTintColor: COLORS.HEX_8E8E93,
    tabBarShowLabel: false,
    tabBarStyle: {
      backgroundColor: COLORS.HEX_1C1D21,
      borderTopWidth: 0,
      height: 70,
      paddingBottom: 20,
      paddingTop: 10,
      borderRadius: 30,
      position: 'absolute',
      marginHorizontal: 15,
      bottom: 25,
      shadowColor: COLORS.HEX_000,
      shadowOffset: {
        width: 0,
        height: 10
      },
      shadowOpacity: 0.3,
      shadowRadius: 20,
      elevation: 10
    },
    tabBarIcon: ({
      color
    }) => {
      if (route.name === 'HomeStack') return <HomeIcon width={24} height={24} color={color} />;
      if (route.name === 'Discover') return <SearchIcon width={24} height={24} color={color} />;
      if (route.name === 'CartStack') return <CartTabIcon width={24} height={24} color={color} />;
      if (route.name === 'Profile') return <ProfileIcon width={24} height={24} color={color} />;
      return null;
    }
  })}>
            <Tab.Screen name="HomeStack" component={Home} options={{
      title: 'Home'
    }} />
            <Tab.Screen name="Discover" component={Discover} options={{
      title: 'Discover'
    }} />
            <Tab.Screen name="CartStack" component={Cart} options={{
      title: 'Cart',
      tabBarStyle: {
        display: 'none'
      },
      tabBarBadge: totalQuantity > 0 ? totalQuantity : undefined,
      tabBarBadgeStyle: {
        backgroundColor: COLORS.error
      }
    }} />
            <Tab.Screen name="Profile" component={Profile} options={{
      title: 'Profile'
    }} />
        </Tab.Navigator>;
}