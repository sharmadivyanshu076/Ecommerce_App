import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, TouchableOpacity, StatusBar, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { LogoIcon, RightArrow } from '../../assets/icons'; // Import LogoIcon properly exported from icons/index.ts
import { styles } from './styles';
import { STRINGS } from '../../constants/strings';
import { COLORS } from "../../constants/colors";
export default function Welcome() {
  const navigation = useNavigation<any>();

  // To ensure the logo looks proportionally identical to the screenshot
  const {
    width
  } = Dimensions.get('window');
  const logoSize = width * 1.6; // Scale it nicely to screen size

  return <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <View style={styles.content}>
                <LogoIcon width={logoSize} height={logoSize} />
            </View>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.primaryButtonText}>{STRINGS.WELCOME.GET_STARTED}</Text>
                    <RightArrow color={COLORS.HEX_333333} />
                </TouchableOpacity>
            </View>
        </SafeAreaView>;
}