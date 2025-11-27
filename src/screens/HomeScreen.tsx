import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

const HomeScreen = ({ navigation }: any) => {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.welcome}>Hoş Geldiniz!</Text>

            <View style={styles.centerContent}>
                <TouchableOpacity style={styles.qrButton}>
                    <Text style={styles.qrText}>QR TARA</Text>
                </TouchableOpacity>
                <Text style={styles.hint}>Kasada okutmak için dokunun</Text>
            </View>

            <TouchableOpacity onPress={() => navigation.replace('Login')} style={styles.logoutBtn}>
                <Text style={styles.logoutText}>Çıkış Yap</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F5F5F5', padding: 20 },
    welcome: { fontSize: 28, fontWeight: 'bold', color: '#333', marginTop: 20 },
    centerContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    qrButton: { width: 200, height: 200, backgroundColor: '#007AFF', borderRadius: 40, justifyContent: 'center', alignItems: 'center', elevation: 10, marginBottom: 20 },
    qrText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
    hint: { color: '#666', fontSize: 16 },
    logoutBtn: { alignSelf: 'center', marginBottom: 20 },
    logoutText: { color: 'red', fontSize: 16, fontWeight: '600' }
});

export default HomeScreen;