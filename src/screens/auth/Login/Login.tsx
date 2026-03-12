import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, StatusBar, useColorScheme, ActivityIndicator } from 'react-native';
import { useAppDispatch } from '../../../store/hooks';
import { login } from '../../../store/slices/authSlice';
import { useNavigation } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import { COLORS } from '../../../constants/colors';
import { STRINGS } from "../../../constants/strings";
export default function Login() {
  const isDarkMode = useColorScheme() === 'dark';
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  const handleLogin = async () => {
    setError('');
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setIsLoading(true);
    try {
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      const user = userCredential.user;
      dispatch(login({
        id: user.uid,
        email: user.email || email,
        name: user.displayName ?? email.split('@')[0],
        avatar: `https://ui-avatars.com/api/?name=${user.displayName ?? email}`
      }));
    } catch (err: any) {
      if (err.code === 'auth/user-not-found') {
        setError('User not found');
      } else if (err.code === 'auth/wrong-password') {
        setError('Incorrect password');
      } else {
        setError('Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  };
  return <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View style={styles.header}>
                    <Text style={styles.title}>{STRINGS.LOG_INTO}</Text>
                    <Text style={styles.title}>{STRINGS.YOUR_ACCOUNT}</Text>
                </View>

                <View style={styles.form}>
                    <View style={styles.inputContainer}>
                        <TextInput style={styles.input} placeholder={STRINGS.EMAIL_ADDRESS} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor={COLORS.HEX_999999} />
                    </View>

                    <View style={styles.inputContainer}>
                        <TextInput style={styles.input} placeholder={STRINGS.PASSWORD} value={password} onChangeText={setPassword} secureTextEntry={true} placeholderTextColor={COLORS.HEX_999999} />
                    </View>

                    <TouchableOpacity style={styles.forgotPassword}>
                        <Text style={styles.forgotPasswordText}>{STRINGS.FORGOT_PASSWORD}</Text>
                    </TouchableOpacity>

                    {error ? <Text style={styles.errorText}>{error}</Text> : null}

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity style={styles.loginButton} onPress={handleLogin} disabled={isLoading}>
                            {isLoading ? <ActivityIndicator size="small" color={COLORS.loader} /> : <Text style={styles.loginButtonText}>{STRINGS.LOG_IN}</Text>}
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>{STRINGS.DON_T_HAVE_AN_ACCOUNT}</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                        <Text style={styles.signupText}>{STRINGS.SIGN_UP}</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>;
}