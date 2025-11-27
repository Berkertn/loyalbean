import React, { useState, useEffect } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, StyleSheet,
    ActivityIndicator, SafeAreaView, KeyboardAvoidingView, Platform
} from 'react-native';
import { validateEmail, validatePassword } from '../utils/validation';
import { loginRequest, storeToken } from '../services/api';

const LoginScreen = ({ navigation }: any) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({ email: '', password: '' });
    const [isFormValid, setIsFormValid] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [loginError, setLoginError] = useState('');

    useEffect(() => {
        const isEmailValid = validateEmail(email);
        const isPassValid = validatePassword(password);
        setErrors({
            email: !isEmailValid && email.length > 0 ? 'Geçersiz email formatı' : '',
            password: '',
        });
        setIsFormValid(isEmailValid && isPassValid);
    }, [email, password]);

    const handleLogin = async () => {
        setLoginError('');
        setIsLoading(true);
        try {
            const token = await loginRequest(email, password);
            await storeToken(token);
            setIsLoading(false);
            // Başarılı olursa Home sayfasına git
            navigation.replace('Home');
        } catch (error) {
            setIsLoading(false);
            setLoginError('Hatalı kullanıcı adı veya şifre.');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
                <View style={styles.header}>
                    <Text style={styles.title}>Hoş Geldiniz</Text>
                    <Text style={styles.subtitle}>Loyalty App Giriş</Text>
                </View>

                <View style={styles.form}>
                    {/* Email */}
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={[styles.input, errors.email ? styles.inputError : null]}
                        placeholder="admin@gmail.com"
                        autoCapitalize="none"
                        value={email}
                        onChangeText={setEmail}
                    />
                    {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}

                    {/* Password */}
                    <Text style={styles.label}>Şifre</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="admin123"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />

                    {loginError ? <Text style={styles.mainError}>{loginError}</Text> : null}

                    <TouchableOpacity
                        style={[styles.button, (!isFormValid || isLoading) && styles.buttonDisabled]}
                        onPress={handleLogin}
                        disabled={!isFormValid || isLoading}
                    >
                        {isLoading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>Giriş Yap</Text>}
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    keyboardView: { flex: 1, justifyContent: 'center', padding: 24 },
    header: { marginBottom: 32 },
    title: { fontSize: 32, fontWeight: 'bold', color: '#333' },
    subtitle: { fontSize: 16, color: '#666', marginTop: 8 },
    form: { width: '100%' },
    label: { fontSize: 14, fontWeight: '600', color: '#333', marginTop: 16, marginBottom: 6 },
    input: { height: 50, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, paddingHorizontal: 16, fontSize: 16 },
    inputError: { borderColor: 'red' },
    errorText: { color: 'red', fontSize: 12, marginTop: 4 },
    mainError: { color: 'red', textAlign: 'center', marginTop: 16, fontWeight: 'bold' },
    button: { height: 50, backgroundColor: '#007AFF', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 24 },
    buttonDisabled: { backgroundColor: '#A0C4FF' },
    btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});

export default LoginScreen;