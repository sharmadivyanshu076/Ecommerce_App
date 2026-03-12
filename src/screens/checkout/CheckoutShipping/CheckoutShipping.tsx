import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FeatherIcon from 'react-native-vector-icons/Feather';
import { BackIconDark, BagIcon, CheckImage, ConfirmIcon, ExpandDown, LocationIcon } from '../../../assets/icons';
import { STRINGS } from "../../../constants/strings";
import { COLORS } from "../../../constants/colors";
export default function CheckoutShipping() {
    const navigation = useNavigation<any>();

    // Form State
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [country, setCountry] = useState('');
    const [streetName, setStreetName] = useState('');
    const [city, setCity] = useState('');
    const [stateProvince, setStateProvince] = useState('');
    const [zipCode, setZipCode] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [couponCode, setCouponCode] = useState('');
    const [copyAddress, setCopyAddress] = useState(false);

    // Selected Shipping Method
    const [selectedShipping, setSelectedShipping] = useState('free');
    const renderInput = (label: string, value: string, setValue: (val: string) => void, required: boolean = false, hasError: boolean = false, errorMessage: string = '', isDropdown: boolean = false) => {
        return <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>
                {label} {required && <Text style={{
                    color: COLORS.HEX_FF6B6B,
                    fontSize: 6
                }}>{STRINGS.TEXT}</Text>}
            </Text>

            {isDropdown ? <TouchableOpacity style={[styles.inputDropdown, hasError && styles.inputError]}>
                <Text style={styles.dropdownText}>{value}</Text>
                <ExpandDown color={COLORS.HEX_FFF} />
            </TouchableOpacity> : <TextInput style={[styles.textInput, hasError && styles.inputError]} value={value} onChangeText={setValue} placeholderTextColor={COLORS.HEX_888} />}
            {hasError && <Text style={styles.errorText}>{errorMessage}</Text>}
        </View>;
    };
    return <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

        {/* Header */}
        <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <BackIconDark width={24} height={24} color={COLORS.HEX_FFF} />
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
            <BagIcon color={COLORS.HEX_FFF} />
            <View style={styles.stepDots}>
                {[...Array(5)].map((_, i) => <View key={i} style={styles.dot} />)}
            </View>
            <ConfirmIcon color={COLORS.HEX_555} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

            <Text style={styles.stepSubtitle}>{STRINGS.STEP_1}</Text>
            <Text style={styles.stepTitle}>{STRINGS.SHIPPING}</Text>

            <View style={styles.formContainer}>
                {renderInput('First name', firstName, setFirstName, true)}
                {renderInput('Last name', lastName, setLastName, true)}
                {renderInput('Country', country, setCountry, true, false, '', true)}
                {renderInput('Street name', streetName, setStreetName, true)}
                {renderInput('City', city, setCity, true)}
                {renderInput('State / Province', stateProvince, setStateProvince, false)}
                {renderInput('Zip-code', zipCode, setZipCode, true)}
                {renderInput('Phone number', phoneNumber, setPhoneNumber, true)}
            </View>

            {/* Shipping Method Section */}
            <Text style={styles.sectionTitle}>{STRINGS.SHIPPING_METHOD}</Text>

            <TouchableOpacity style={[styles.shippingCard, selectedShipping === 'free' && styles.shippingCardSelected]} onPress={() => setSelectedShipping('free')}>
                <View style={styles.radioContainer}>
                    <View style={[styles.radioCircle, selectedShipping === 'free' && styles.radioCircleSelected]}>
                        {selectedShipping === 'free' && <View style={styles.radioInner} />}
                    </View>
                </View>
                <View style={styles.shippingDetails}>
                    <Text style={styles.shippingTitle}>{STRINGS.FREE_DELIVERY_TO_HOME}</Text>
                    <Text style={styles.shippingSub}>{STRINGS.DELIVERY_FROM_3_TO_7_BUSINESS_}</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.shippingCard, selectedShipping === 'standard' && styles.shippingCardSelected]} onPress={() => setSelectedShipping('standard')}>
                <View style={styles.radioContainer}>
                    <View style={[styles.radioCircle, selectedShipping === 'standard' && styles.radioCircleSelected]}>
                        {selectedShipping === 'standard' && <View style={styles.radioInner} />}
                    </View>
                </View>
                <View style={styles.shippingDetails}>
                    <Text style={styles.shippingTitle}>{STRINGS.N_9_90_DELIVERY_TO_HOME}</Text>
                    <Text style={styles.shippingSub}>{STRINGS.DELIVERY_FROM_4_TO_6_BUSINESS_}</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.shippingCard, selectedShipping === 'fast' && styles.shippingCardSelected]} onPress={() => setSelectedShipping('fast')}>
                <View style={styles.radioContainer}>
                    <View style={[styles.radioCircle, selectedShipping === 'fast' && styles.radioCircleSelected]}>
                        {selectedShipping === 'fast' && <View style={styles.radioInner} />}
                    </View>
                </View>
                <View style={styles.shippingDetails}>
                    <Text style={styles.shippingTitle}>{STRINGS.N_9_90_FAST_DELIVERY}</Text>
                    <Text style={styles.shippingSub}>{STRINGS.DELIVERY_FROM_2_TO_3_BUSINESS_}</Text>
                </View>
            </TouchableOpacity>

            {/* Coupon Code Section */}
            <Text style={styles.sectionTitle}>{STRINGS.COUPON_CODE}</Text>
            <View style={styles.couponContainer}>
                <TextInput style={styles.couponInput} placeholder={STRINGS.HAVE_A_CODE_TYPE_IT_HERE} placeholderTextColor={COLORS.HEX_888} value={couponCode} onChangeText={setCouponCode} />
                <TouchableOpacity style={styles.validateButton}>
                    <Text style={styles.validateText}>{STRINGS.VALIDATE}</Text>
                </TouchableOpacity>
            </View>

            {/* Billing Address Section */}
            <Text style={styles.sectionTitle}>{STRINGS.BILLING_ADDRESS}</Text>
            <TouchableOpacity style={styles.checkboxContainer} onPress={() => setCopyAddress(!copyAddress)}>
                <View style={[styles.checkbox, copyAddress && styles.checkboxActive]}>
                    {copyAddress && <CheckImage color={COLORS.HEX_FFF} />}
                </View>
                <Text style={styles.checkboxLabel}>{STRINGS.COPY_ADDRESS_DATA_FROM_SHIPPIN}</Text>
            </TouchableOpacity>

            {/* Next Button */}
            <TouchableOpacity style={styles.nextButton} onPress={() => navigation.navigate('CheckoutPayment')}>
                <Text style={styles.nextButtonText}>{STRINGS.CONTINUE_TO_PAYMENT}</Text>
            </TouchableOpacity>

        </ScrollView>
    </SafeAreaView>;
}