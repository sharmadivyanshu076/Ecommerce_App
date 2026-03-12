import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, useColorScheme } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { BackIconDark, BagIcon, CashIcon, CheckImage, ConfirmIcon, CreditCardIcon, LocationIcon, MoreIcon } from '../../../assets/icons';
import { STRINGS } from "../../../constants/strings";
import { COLORS } from "../../../constants/colors";
export default function CheckoutPayment() {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation<any>();
  const [selectedMethod, setSelectedMethod] = useState('Credit Card');
  const [agreed, setAgreed] = useState(false);
  return <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <BackIconDark color={COLORS.HEX_FFF} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{STRINGS.CHECK_OUT}</Text>
                <View style={{
        width: 40
      }} />
            </View>

            {/* Stepper */}
            <View style={styles.stepperContainer}>
                <LocationIcon color={COLORS.HEX_FFF} />
                <View style={styles.stepDots}>
                    {[...Array(5)].map((_, i) => <View key={i} style={styles.dot} />)}
                </View>
                <BagIcon color={COLORS.HEX_FFFF} />
                <View style={styles.stepDots}>
                    {[...Array(5)].map((_, i) => <View key={i} style={styles.dot} />)}
                </View>
                <ConfirmIcon color={COLORS.HEX_FFFF} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                <Text style={styles.stepSubtitle}>{STRINGS.STEP_2}</Text>
                <Text style={styles.stepTitle}>{STRINGS.PAYMENT}</Text>

                {/* Payment Method Tabs */}
                <View style={styles.methodTabs}>
                    <TouchableOpacity style={[styles.methodTabBtn, selectedMethod === 'Cash' && styles.methodTabBtnActive]} onPress={() => setSelectedMethod('Cash')}>
                        <CashIcon width={24} height={24} color={selectedMethod === 'Cash' ? COLORS.HEX_111 : COLORS.HEX_FFF} style={styles.tabIcon} />
                        <Text style={[styles.methodTabText, selectedMethod === 'Cash' && styles.methodTabTextActive]}>{STRINGS.CASH}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.methodTabBtn, selectedMethod === 'Credit Card' && styles.methodTabBtnActive]} onPress={() => setSelectedMethod('Credit Card')}>
                        <CreditCardIcon width={24} height={24} color={selectedMethod === 'Credit Card' ? COLORS.HEX_111 : COLORS.HEX_FFF} style={styles.tabIcon} />
                        <Text style={[styles.methodTabText, selectedMethod === 'Credit Card' && styles.methodTabTextActive]}>{STRINGS.CREDIT_CARD}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.methodTabBtn} onPress={() => {}}>
                        <MoreIcon width={24} height={24} color={COLORS.HEX_FFF} style={styles.tabIcon} />
                    </TouchableOpacity>
                </View>

                {/* Choose your card */}
                <View style={styles.cardHeaderRow}>
                    <Text style={styles.chooseCardText}>{STRINGS.CHOOSE_YOUR_CARD}</Text>
                    <TouchableOpacity>
                        <Text style={styles.addNewText}>{STRINGS.ADD_NEW}</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.orCheckOutText}>{STRINGS.OR_CHECK_OUT_WITH}</Text>

                {/* Other payment providers logos row */}
                <View style={styles.providersRow}>
                    <View style={styles.providerBox}>
                        <Text style={[styles.providerText, {
            color: COLORS.HEX_0079C1
          }]}>{STRINGS.PAYPAL}</Text>
                    </View>
                    <View style={styles.providerBox}>
                        <Text style={[styles.providerText, {
            color: COLORS.HEX_1A1F71
          }]}>{STRINGS.VISA}</Text>
                    </View>
                    <View style={styles.providerBox}>
                        <View style={styles.mcCircles}>
                            <View style={[styles.mcCircle, {
              backgroundColor: COLORS.HEX_EB001B,
              marginRight: -6,
              zIndex: 1
            }]} />
                            <View style={[styles.mcCircle, {
              backgroundColor: COLORS.HEX_F79E1B
            }]} />
                        </View>
                    </View>
                    <View style={styles.providerBox}>
                        <Text style={[styles.providerText, {
            color: COLORS.HEX_00AAEE,
            fontSize: 10
          }]}>{STRINGS.ALIPAY}</Text>
                    </View>
                    <View style={styles.providerBox}>
                        <Text style={[styles.providerText, {
            color: COLORS.HEX_277AC0
          }]}>{STRINGS.AMEX}</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Summary Container */}
            <View style={styles.summaryContainer}>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>{STRINGS.PRODUCT_PRICE}</Text>
                    <Text style={styles.summaryValue}>{STRINGS.N_110}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>{STRINGS.SHIPPING}</Text>
                    <Text style={styles.summaryValue}>{STRINGS.FREESHIP}</Text>
                </View>

                <View style={styles.divider} />

                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>{STRINGS.SUBTOTAL}</Text>
                    <Text style={styles.summaryTotalValue}>{STRINGS.N_110}</Text>
                </View>

                <TouchableOpacity style={styles.termsContainer} onPress={() => setAgreed(!agreed)}>
                    <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
                        {agreed && <CheckImage width={12} height={12} color={COLORS.HEX_111} />}
                    </View>
                    <Text style={styles.termsText}>{STRINGS.I_AGREE_TO}<Text style={styles.termsLink}>{STRINGS.TERMS_AND_CONDITIONS}</Text>
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.checkoutButton} onPress={() => navigation.navigate('CheckoutConfirmation')}>
                    <Text style={styles.checkoutButtonText}>{STRINGS.PLACE_MY_ORDER}</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>;
}