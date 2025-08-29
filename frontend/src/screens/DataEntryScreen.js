import React, { useState } from "react";
import {
    Button,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

const DataEntryScreen = ({ navigation, viajes, setViajes })  => {
    const [paisSeleccionado, setPaisSeleccionado] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [fecha, setFecha] = useState("");
    const [duracion, setDuracion] = useState("");
    const [comentario, setComentario] = useState("");

    const paises = [
        "El Salvador",
        "México",
        "Guatemala",
        "Costa Rica",
        "España",
        "Estados Unidos",
        "Perú",
        "Colombia"
    ];

    const guardarDatos = () => {
        if (!paisSeleccionado || !fecha || !duracion) {
            alert("Completa todos los campos antes de guardar");
            return;
        }
    
        const nuevoDato = {
            pais: paisSeleccionado,
            fecha,
            duracion,
            comentario
        };
    
        // Agregar al estado global
        setViajes(prev => [...prev, nuevoDato]);
    
        // Navegar a ListScreen
        navigation.navigate("List");
    
        // Limpiar campos
        setPaisSeleccionado("");
        setFecha("");
        setDuracion("");
        setComentario("");
    };
    
    


    const handleFechaChange = (text) => {
        let clean = text.replace(/\D/g, "");
        let formatted = clean;

        if (clean.length > 4) {
            formatted = clean.slice(0, 4) + "-" + clean.slice(4);
        }
        if (clean.length > 6) {
            formatted =
                clean.slice(0, 4) + "-" + clean.slice(4, 6) + "-" + clean.slice(6, 8);
        }
        setFecha(formatted);
    };

    const handleGuardar = () => {
        alert(
            `Viaje guardado:\n\n País: ${paisSeleccionado}\n Fecha: ${fecha}\n Duración: ${duracion} días\n Comentario: ${comentario}`
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Registrar Viaje</Text>

            {/* SELECT PAIS */}
            <Text style={styles.label}>Selecciona tu país:</Text>
            <TouchableOpacity
                style={styles.select}
                onPress={() => setModalVisible(true)}
            >
                <Text style={styles.selectText}>
                    {paisSeleccionado ? paisSeleccionado : "Elige un país"}
                </Text>
            </TouchableOpacity>

            {/* Fecha */}
            <Text style={styles.label}>Fecha del viaje:</Text>
            <TextInput
                style={styles.input}
                placeholder="AAAA-MM-DD"
                keyboardType="numeric"
                value={fecha}
                maxLength={10}
                onChangeText={handleFechaChange}
            />

            {/* Duración */}
            <Text style={styles.label}>Duración (en días):</Text>
            <TextInput
                style={styles.input}
                placeholder="Ej: 7"
                keyboardType="numeric"
                value={duracion}
                onChangeText={setDuracion}
            />

            {/* Comentario */}
            <Text style={styles.label}>Comentario:</Text>
            <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Escribe un comentario..."
                value={comentario}
                onChangeText={setComentario}
                multiline={true}
            />

            {/* Botón Guardar */}
            <TouchableOpacity style={styles.button} onPress={guardarDatos}>
                <Text style={styles.buttonText}>Guardar Viaje</Text>
            </TouchableOpacity>

            {/* Modal de Países */}
            {/* Modal de Países */}
            <Modal visible={modalVisible} transparent={true} animationType="slide">
                <View style={styles.modalContainer}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>Selecciona un país</Text>

                        {/* ScrollView para lista de países */}
                        <ScrollView style={{ maxHeight: 250 }}>
                            {paises.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.option}
                                    onPress={() => {
                                        setPaisSeleccionado(item);
                                        setModalVisible(false);
                                    }}
                                >
                                    <Text style={styles.optionText}>{item}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        <View style={styles.spacer} />

                        <Button title="Cerrar" onPress={() => setModalVisible(false)} />
                    </View>
                </View>
            </Modal>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#e9f5ff",
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 25,
        textAlign: "center",
        color: "#0077b6",
    },

    spacer: {
        height: 20,
    },
    label: {
        fontSize: 16,
        marginTop: 12,
        fontWeight: "bold",
        color: "#333",
    },
    select: {
        borderWidth: 1,
        borderColor: "#0077b6",
        padding: 14,
        borderRadius: 10,
        backgroundColor: "#fff",
        marginBottom: 12,
        elevation: 2,
    },
    selectText: {
        fontSize: 16,
        color: "#0077b6",
    },
    input: {
        borderWidth: 1,
        borderColor: "#0077b6",
        padding: 14,
        borderRadius: 10,
        backgroundColor: "#fff",
        marginBottom: 12,
        fontSize: 16,
        elevation: 2,
    },
    textArea: {
        height: 100,
        textAlignVertical: "top",
    },
    button: {
        backgroundColor: "#0077b6",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 20,
        elevation: 3,
    },
    buttonText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "bold",
    },
    modalContainer: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    modalBox: {
        backgroundColor: "#fff",
        margin: 30,
        padding: 20,
        borderRadius: 15,
        elevation: 6,
    },
    modalTitle: {
        fontSize: 20,
        marginBottom: 15,
        fontWeight: "bold",
        textAlign: "center",
        color: "#0077b6",
    },
    option: {
        padding: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
    },
    optionText: {
        fontSize: 16,
        color: "#444",
    },
});

export default DataEntryScreen;
