import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, StatusBar, useColorScheme, ActivityIndicator } from 'react-native';
import { useAppDispatch } from '../../../store/hooks';
import { login } from '../../../store/slices/authSlice';
import auth from '@react-native-firebase/auth';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../../../constants/colors';
import { STRINGS } from "../../../constants/strings";
export default function Signup() {
  const isDarkMode = useColorScheme() === 'dark';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const handleSignup = async () => {
    setError('');
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill out all fields.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setIsLoading(true);
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(email.trim(), password);
      const user = userCredential.user;

      // update display name
      await user.updateProfile({
        displayName: name
      });
      await user.reload();
      dispatch(login({
        id: user.uid,
        email: user.email || email,
        name: name,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}`
      }));
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        setError('Email already exists');
      } else if (err.code === 'auth/invalid-email') {
        setError('Invalid email address');
      } else if (err.code === 'auth/weak-password') {
        setError('Password is too weak');
      } else {
        setError('Signup failed. Please try again.MMMMM');
      }
    } finally {
      setIsLoading(false);
    }
  };
  return <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <KeyboardAvoidingView style={flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <ScrollView style={styles.container} contentContainerStyle={{
        paddingBottom: 40
      }}>
                    <View style={styles.header}>
                        <Text style={styles.title}>{STRINGS.CREATE}</Text>
                        <Text style={styles.title}>{STRINGS.YOUR_ACCOUNT}</Text>
                    </View>

                    <View style={styles.form}>
                        <View style={styles.inputContainer}>
                            <TextInput style={styles.input} placeholder={STRINGS.ENTER_YOUR_NAME} value={name} onChangeText={setName} placeholderTextColor={COLORS.HEX_999999} />
                        </View>

                        <View style={styles.inputContainer}>
                            <TextInput style={styles.input} placeholder={STRINGS.EMAIL_ADDRESS} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor={COLORS.HEX_999999} />
                        </View>

                        <View style={styles.inputContainer}>
                            <TextInput style={styles.input} placeholder={STRINGS.PASSWORD} value={password} onChangeText={setPassword} secureTextEntry={true} placeholderTextColor={COLORS.HEX_999999} />
                        </View>

                        <View style={styles.inputContainer}>
                            <TextInput style={styles.input} placeholder={STRINGS.CONFIRM_PASSWORD} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={true} placeholderTextColor={COLORS.HEX_999999} />
                        </View>

                        {error ? <Text style={styles.errorText}>{error}</Text> : null}

                        <View style={styles.buttonContainer}>
                            <TouchableOpacity style={styles.signupButton} onPress={handleSignup} disabled={isLoading}>
                                {isLoading ? <ActivityIndicator size="small" color={COLORS.loader} /> : <Text style={styles.signupButtonText}>{STRINGS.SIGN_UP}</Text>}
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>{STRINGS.ALREADY_HAVE_ACCOUNT}</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                            <Text style={styles.loginText}>{STRINGS.LOG_IN}</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>;
}
const flex = {
  flex: 1
};