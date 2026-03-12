import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import MainTabNavigator from './MainTabNavigator';
import Welcome from '../screens/Welcome/Welcome';
import Login from '../screens/auth/Login/Login';
import Signup from '../screens/auth/Signup/Signup';
import ProductDetails from '../screens/main/ProductDetails/ProductDetails';
import CheckoutShipping from '../screens/checkout/CheckoutShipping/CheckoutShipping';
import CheckoutPayment from '../screens/checkout/CheckoutPayment/CheckoutPayment';
import CheckoutConfirmation from '../screens/checkout/CheckoutConfirmation/CheckoutConfirmation';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { login, logout } from '../store/slices/authSlice';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { View, ActivityIndicator } from 'react-native';
import { COLORS } from "../constants/colors";
const Stack = createNativeStackNavigator<RootStackParamList & {
  AuthConfig: undefined;
  Login: undefined;
  Signup: undefined;
  ProductDetails: any;
  CheckoutShipping: undefined;
  CheckoutPayment: undefined;
  CheckoutConfirmation: undefined;
}>();
export default function AppNavigator() {
  const {
    isAuthenticated
  } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
  const [initializing, setInitializing] = useState(true);
  useEffect(() => {
    const subscriber = auth().onAuthStateChanged((user: FirebaseAuthTypes.User | null) => {
      if (user) {
        dispatch(login({
          id: user.uid,
          email: user.email || '',
          name: user.displayName || 'User',
          avatar: `https://ui-avatars.com/api/?name=${user.displayName || 'User'}`
        }));
      } else {
        dispatch(logout());
      }
      if (initializing) setInitializing(false);
    });
    return subscriber; // unsubscribe on unmount
  }, [dispatch, initializing]);
  if (initializing) {
    return <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: COLORS.HEX_151515
    }}>
                <ActivityIndicator size="large" color={COLORS.HEX_3B7E68} />
            </View>;
  }
  return <NavigationContainer>
            <Stack.Navigator screenOptions={{
      headerShown: false
    }}>
                {!isAuthenticated ? <>
                        <Stack.Screen name="Welcome" component={Welcome} />
                        <Stack.Screen name="Login" component={Login} />
                        <Stack.Screen name="Signup" component={Signup} />
                    </> : <>
                        <Stack.Screen name="Main" component={MainTabNavigator} />
                        <Stack.Screen name="ProductDetails" component={ProductDetails} />
                        <Stack.Screen name="CheckoutShipping" component={CheckoutShipping} />
                        <Stack.Screen name="CheckoutPayment" component={CheckoutPayment} />
                        <Stack.Screen name="CheckoutConfirmation" component={CheckoutConfirmation} />
                    </>}
            </Stack.Navigator>
        </NavigationContainer>;
}