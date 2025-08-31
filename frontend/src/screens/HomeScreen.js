import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ImageBackground } from 'react-native';
import { UserContext } from '../context/UserContext';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
    const navigation = useNavigation();
    const { user } = useContext(UserContext);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Bienvenido a MyTravels</Text>
            <Text style={styles.subtitle}>Hola {user?.username}, ¡vamos a explorar!</Text>

            {/* Botón Perfil */}
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Profile')}>
                <MaterialCommunityIcons name="account" size={50} color="#005187" />
                <Text style={styles.cardText}>Perfil</Text>
            </TouchableOpacity>

            {/* Botón Gestión de viaje */}
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('DataEntry')}>
                <MaterialCommunityIcons name="airplane" size={50} color="#005187" />
                <Text style={styles.cardText}>Gestionar Destinos</Text>
            </TouchableOpacity>

            {/* Botón Lista de viajes */}
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('List')}>
                <MaterialCommunityIcons name="map-marker" size={50} color="#005187" />
                <Text style={styles.cardText}>Explorar</Text>
            </TouchableOpacity>

            {/* Botón Cerrar sesión */}
            <TouchableOpacity style={styles.cardDanger} onPress={() => navigation.navigate('Login')}>
                <MaterialCommunityIcons name="logout" size={20} color="#fff" />
                <Text style={styles.cardTextDanger}>Cerrar Sesión</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({

    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: 'rgba(208, 219, 238, 0.8)',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#005187',
        marginBottom: 5,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#4d82bc',
        marginBottom: 30,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#fff',
        width: '85%',
        paddingVertical: 25,
        borderRadius: 15,
        alignItems: 'center',
        marginVertical: 10,
        shadowColor: '#4d82bc',
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 4,
    },
    cardText: {
        marginTop: 10,
        fontSize: 18,
        fontWeight: '600',
        color: '#005187',
    },
    cardDanger: {
        backgroundColor: '#d9534f',
        width: '85%',
        paddingVertical: 20,
        borderRadius: 15,
        alignItems: 'center',
        marginVertical: 20,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10,
    },
    cardTextDanger: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginLeft: 8,
    },
});

export default HomeScreen;
