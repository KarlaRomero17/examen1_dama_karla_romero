import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
    Alert
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const RegisterScreen = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        fullName: ''
    });
    const navigation = useNavigation();

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleRegister = () => {
        const { username, email, password, confirmPassword, fullName } = formData;

        // Validaciones
        if (!username || !email || !password || !confirmPassword || !fullName) {
            Alert.alert('Error', 'Por favor completa todos los campos');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Las contraseñas no coinciden');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
            return;
        }

        // Aquí normalmente harías una llamada a tu API
        // Por ahora simulamos un registro exitoso
        Alert.alert(
            '¡Registro exitoso!',
            'Tu cuenta ha sido creada correctamente',
            [
                {
                    text: 'OK',
                    onPress: () => navigation.navigate('Login')
                }
            ]
        );
    };

    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={styles.container}>
                <Image
                    source={require('../../../assets/travel.png')}
                    style={styles.logo}
                />
                <Text style={styles.title}>Crear Cuenta</Text>
                <Text style={styles.subtitle}>Únete a nuestra comunidad de viajeros</Text>

                {/* Campo nombre completo */}
                <View style={styles.inputContainer}>
                    <Ionicons name="person-outline" size={22} color="#005187" style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Nombre completo"
                        placeholderTextColor="#999"
                        value={formData.fullName}
                        onChangeText={(text) => handleInputChange('fullName', text)}
                    />
                </View>

                {/* Campo usuario */}
                <View style={styles.inputContainer}>
                    <Ionicons name="at-circle-outline" size={22} color="#005187" style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Nombre de usuario"
                        placeholderTextColor="#999"
                        value={formData.username}
                        onChangeText={(text) => handleInputChange('username', text)}
                        autoCapitalize="none"
                    />
                </View>

                {/* Campo email */}
                <View style={styles.inputContainer}>
                    <Ionicons name="mail-outline" size={22} color="#005187" style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Correo electrónico"
                        placeholderTextColor="#999"
                        value={formData.email}
                        onChangeText={(text) => handleInputChange('email', text)}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                {/* Campo contraseña */}
                <View style={styles.inputContainer}>
                    <Ionicons name="lock-closed-outline" size={22} color="#005187" style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Contraseña"
                        placeholderTextColor="#999"
                        secureTextEntry
                        value={formData.password}
                        onChangeText={(text) => handleInputChange('password', text)}
                    />
                </View>

                {/* Campo confirmar contraseña */}
                <View style={styles.inputContainer}>
                    <Ionicons name="lock-closed-outline" size={22} color="#005187" style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        placeholder="Confirmar contraseña"
                        placeholderTextColor="#999"
                        secureTextEntry
                        value={formData.confirmPassword}
                        onChangeText={(text) => handleInputChange('confirmPassword', text)}
                    />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleRegister}>
                    <Text style={styles.buttonText}>Crear Cuenta</Text>
                </TouchableOpacity>

                <Text style={styles.footerText}>
                    ¿Ya tienes cuenta? 
                    <Text 
                        style={styles.link}
                        onPress={() => navigation.navigate('Login')}
                    >
                        Inicia sesión
                    </Text>
                </Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
    },
    container: {
        flex: 1,
        backgroundColor: 'rgba(208, 219, 238, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 25,
        paddingVertical: 40,
    },
    logo: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 15,
        borderWidth: 2,
        borderColor: '#fff',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#005187',
        marginBottom: 5,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: '#444',
        marginBottom: 30,
        textAlign: 'center',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingHorizontal: 10,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ddd',
        width: '100%',
    },
    icon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        height: 50,
        fontSize: 16,
        color: '#333',
    },
    button: {
        backgroundColor: '#ff914d',
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 30,
        marginTop: 10,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    footerText: {
        marginTop: 20,
        fontSize: 14,
        color: '#333',
    },
    link: {
        color: '#005187',
        fontWeight: 'bold',
        marginLeft: 5,
    },
});

export default RegisterScreen;