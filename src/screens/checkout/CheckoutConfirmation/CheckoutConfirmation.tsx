import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { View, Text, TouchableOpacity, StatusBar, useColorScheme } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { STRINGS } from "../../../constants/strings";
import { COLORS } from "../../../constants/colors";
export default function CheckoutConfirmation() {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation<any>();
  const handleBackToHome = () => {
    navigation.dispatch(CommonActions.reset({
      index: 0,
      routes: [{
        name: 'Main'
      }]
    }));
  };
  return <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* Check mark icon inside a rounded container */}
            <View style={styles.content}>

                <Text style={styles.successTitle}>{STRINGS.ORDER_CONFIRMED}</Text>
                <Text style={styles.successSubTitle}>
                    Your order has been placed successfully. You will receive an email confirmation shortly.
                </Text>
            </View>

            <View style={styles.summaryContainer}>
                <TouchableOpacity style={styles.checkoutButton} onPress={handleBackToHome}>
                    <Text style={styles.checkoutButtonText}>{STRINGS.BACK_TO_HOME}</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>;
}