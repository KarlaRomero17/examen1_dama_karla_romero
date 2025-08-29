import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const ListScreen = ({ viajes }) => {
    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>Lista de Viajes</Text>

            {viajes.length === 0 ? (
                <Text style={styles.noData}>No hay viajes registrados.</Text>
            ) : (
                viajes.map((viaje, index) => (
                    <View key={index} style={styles.card}>
                        <Text style={styles.cardTitle}>{viaje.pais}</Text>
                        <Text>Fecha: {viaje.fecha}</Text>
                        <Text>Duración: {viaje.duracion} días</Text>
                        {viaje.comentario ? <Text>Comentario: {viaje.comentario}</Text> : null}
                    </View>
                ))
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f0f9ff",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
        color: "#0077b6",
    },
    noData: {
        fontSize: 16,
        textAlign: "center",
        marginTop: 50,
        color: "#555",
    },
    card: {
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 12,
        marginBottom: 15,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#0077b6",
        marginBottom: 5,
    },
});

export default ListScreen;
