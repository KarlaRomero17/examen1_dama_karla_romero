import React, { useContext, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Image,
    TouchableOpacity,
    ImageBackground
} from 'react-native';
import { UserContext } from '../context/UserContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';  // iconos bonitos

const LoginScreen = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { setUser } = useContext(UserContext);
    const navigation = useNavigation();

    const handleLogin = () => {
        if (!username || !password) {
            alert('Completa todos los campos');
            return;
        }
        setUser({ username });
        navigation.navigate('Home');
    };

    return (
        <View style={styles.container}>
            <Image
                source={require('../../../assets/travel.png')}
                style={styles.logo}
            />
            <Text style={styles.title}>Viaja con Nosotros</Text>
            <Text style={styles.subtitle}>Explora el mundo sin límites</Text>

            {/* Campo usuario */}
            <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={22} color="#005187" style={styles.icon} />
                <TextInput
                    style={styles.input}
                    placeholder="Nombre de usuario"
                    placeholderTextColor="#999"
                    value={username}
                    onChangeText={setUsername}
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
                    value={password}
                    onChangeText={setPassword}
                />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Ingresar</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>
                ¿Aún no tienes cuenta? <Text style={styles.link} onPress={() => navigation.navigate('Register')}>Regístrate</Text>
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(208, 219, 238, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 25,
    },
    logo: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 20,
        borderWidth: 3,
        borderColor: '#fff',
        shadowColor: '#000',
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#005187',
        marginBottom: 5,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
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
        backgroundColor: '#ff914d',  // naranja cálido de viajes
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
    },
});

export default LoginScreen;
