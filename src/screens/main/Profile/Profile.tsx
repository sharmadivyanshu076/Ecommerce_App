import React, { useState } from 'react';
import { styles } from './styles';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppDispatch } from '../../../store/hooks';
import { logout } from '../../../store/slices/authSlice';
import auth from '@react-native-firebase/auth';
import { COLORS } from '../../../constants/colors';
import { STRINGS } from "../../../constants/strings";
export default function Profile() {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  return <View style={styles.container}>
            <Text style={styles.text}>{STRINGS.PROFILE_SCREEN}</Text>
            <TouchableOpacity onPress={async () => {
      setIsLoading(true);
      try {
        dispatch(logout());
        await auth().signOut();
      } catch (error) {
        console.error("Logout failed", error);
      } finally {
        setIsLoading(false);
      }
    }} style={styles.logoutBtn} disabled={isLoading}>
                {isLoading ? <ActivityIndicator size="small" color={COLORS.loader} /> : <Text style={styles.logoutBtnText}>{STRINGS.LOGOUT}</Text>}
            </TouchableOpacity>
        </View>;
}