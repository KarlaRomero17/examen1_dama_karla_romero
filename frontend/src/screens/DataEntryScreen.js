import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    Modal,
    Button,
    KeyboardAvoidingView,
    Platform,
    TouchableWithoutFeedback,
    Keyboard,
    Alert
} from "react-native";

const DataEntryScreen = ({ destinos = [], setDestinos }) => {
    const [paisSeleccionado, setPaisSeleccionado] = useState("");
    const [modalVisible, setModalVisible] = useState(false);
    const [nombre, setNombre] = useState("");
    const [precio, setPrecio] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [ubicacion, setUbicacion] = useState("");
    const [tipo, setTipo] = useState("");
    const [comentario, setComentario] = useState("");
    const [editando, setEditando] = useState(false);
    const [destinoEditando, setDestinoEditando] = useState(null);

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

    const tiposDestino = ["Natural", "Histórico", "Recreativo"];

    const guardarDestino = () => {
        if (!paisSeleccionado || !nombre || !precio || !descripcion || !ubicacion || !tipo) {
            alert("Completa todos los campos obligatorios antes de guardar");
            return;
        }

        const nuevoDestino = {
            id: editando ? destinoEditando.id : Date.now().toString(),
            pais: paisSeleccionado,
            nombre,
            precio,
            descripcion,
            ubicacion,
            tipo,
            comentario
        };

        if (editando) {
            // Modo edición: actualizar el destino existente
            setDestinos(prev => prev.map(d => d.id === destinoEditando.id ? nuevoDestino : d));
            setEditando(false);
            setDestinoEditando(null);
        } else {
            // Modo creación: agregar nuevo destino
            setDestinos(prev => [...prev, nuevoDestino]);
        }

        // Limpiar campos
        setPaisSeleccionado("");
        setNombre("");
        setPrecio("");
        setDescripcion("");
        setUbicacion("");
        setTipo("");
        setComentario("");
        
        // Cerrar teclado si está abierto
        Keyboard.dismiss();
    };

    const editarDestino = (destino) => {
        setEditando(true);
        setDestinoEditando(destino);
        setPaisSeleccionado(destino.pais);
        setNombre(destino.nombre);
        setPrecio(destino.precio);
        setDescripcion(destino.descripcion);
        setUbicacion(destino.ubicacion);
        setTipo(destino.tipo);
        setComentario(destino.comentario || "");
        
        // Scroll to top
        scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    };

    const eliminarDestino = (id) => {
        Alert.alert(
            "Eliminar destino",
            "¿Estás seguro de que quieres eliminar este destino?",
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                { 
                    text: "Eliminar", 
                    onPress: () => {
                        setDestinos(prev => prev.filter(d => d.id !== id));
                    },
                    style: "destructive"
                }
            ]
        );
    };

    const cancelarEdicion = () => {
        setEditando(false);
        setDestinoEditando(null);
        setPaisSeleccionado("");
        setNombre("");
        setPrecio("");
        setDescripcion("");
        setUbicacion("");
        setTipo("");
        setComentario("");
    };

    const scrollViewRef = React.useRef();

    return (
        <KeyboardAvoidingView 
            style={{ flex: 1 }}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView 
                    ref={scrollViewRef}
                    style={styles.container}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.header}>
                        <Text style={styles.title}>
                            {editando ? "Editar Destino" : "Registrar Nuevo Destino"}
                        </Text>
                        <View style={styles.titleUnderline}></View>
                        
                        {editando && (
                            <TouchableOpacity 
                                style={styles.cancelButton}
                                onPress={cancelarEdicion}
                            >
                                <Text style={styles.cancelButtonText}>Cancelar Edición</Text>
                            </TouchableOpacity>
                        )}
                    </View>

                    {/* Selección de país */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>País del destino *</Text>
                        <TouchableOpacity
                            style={[styles.select, !paisSeleccionado && styles.placeholderStyle]}
                            onPress={() => setModalVisible(true)}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.selectText}>
                                {paisSeleccionado || "Selecciona un país"}
                            </Text>
                            <View style={styles.dropdownIcon}>
                                <Text style={styles.dropdownIconText}>▼</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    <Modal visible={modalVisible} transparent={true} animationType="fade">
                        <View style={styles.modalContainer}>
                            <View style={styles.modalBox}>
                                <Text style={styles.modalTitle}>Selecciona un país</Text>
                                <ScrollView style={styles.modalOptions} showsVerticalScrollIndicator={false}>
                                    {paises.map((item, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            style={[
                                                styles.option,
                                                paisSeleccionado === item && styles.optionSelected
                                            ]}
                                            onPress={() => {
                                                setPaisSeleccionado(item);
                                                setModalVisible(false);
                                            }}
                                            activeOpacity={0.7}
                                        >
                                            <Text style={[
                                                styles.optionText,
                                                paisSeleccionado === item && styles.optionTextSelected
                                            ]}>{item}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                                <View style={styles.modalButton}>
                                    <Button 
                                        title="Cerrar" 
                                        onPress={() => setModalVisible(false)} 
                                        color="#6C63FF"
                                    />
                                </View>
                            </View>
                        </View>
                    </Modal>

                    {/* Nombre */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Nombre del destino *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ej: Lago de Coatepeque"
                            placeholderTextColor="#999"
                            value={nombre}
                            onChangeText={setNombre}
                        />
                    </View>

                    {/* Precio */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Precio estimado ($) *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ej: 50"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                            value={precio}
                            onChangeText={setPrecio}
                        />
                    </View>

                    {/* Descripción */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Descripción *</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Detalles del lugar..."
                            placeholderTextColor="#999"
                            value={descripcion}
                            onChangeText={setDescripcion}
                            multiline
                        />
                    </View>

                    {/* Ubicación */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Ubicación *</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Dirección o coordenadas"
                            placeholderTextColor="#999"
                            value={ubicacion}
                            onChangeText={setUbicacion}
                        />
                    </View>

                    {/* Tipo de destino */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Tipo de destino *</Text>
                        <View style={styles.tipoContainer}>
                            {tiposDestino.map((t, i) => (
                                <TouchableOpacity
                                    key={i}
                                    style={[
                                        styles.tipoButton, 
                                        tipo === t && styles.tipoButtonSelected
                                    ]}
                                    onPress={() => setTipo(t)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={tipo === t ? styles.tipoTextSelected : styles.tipoText}>
                                        {t}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Comentario */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Comentario (opcional)</Text>
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Escribe un comentario..."
                            placeholderTextColor="#999"
                            value={comentario}
                            onChangeText={setComentario}
                            multiline
                        />
                    </View>

                    {/* Botón Guardar/Actualizar */}
                    <TouchableOpacity 
                        style={[styles.button, editando && styles.editButton]} 
                        onPress={guardarDestino}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.buttonText}>
                            {editando ? "Actualizar Destino" : "Guardar Destino"}
                        </Text>
                    </TouchableOpacity>

                    {/* Lista de destinos */}
                    <View style={styles.destinosContainer}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.subTitle}>Destinos Registrados</Text>
                            <View style={styles.countBadge}>
                                <Text style={styles.countText}>{destinos.length}</Text>
                            </View>
                        </View>
                        
                        {destinos.length === 0 ? (
                            <View style={styles.emptyState}>
                                <Text style={styles.emptyStateText}>No hay destinos registrados aún.</Text>
                                <Text style={styles.emptyStateSubtext}>¡Agrega el primero!</Text>
                            </View>
                        ) : (
                            destinos.map((d, index) => (
                                <View key={d.id} style={styles.destinoCard}>
                                    <View style={styles.destinoHeader}>
                                        <Text style={styles.destinoNombre}>{d.nombre}</Text>
                                        <View style={[styles.tipoBadge, 
                                            d.tipo === "Natural" && styles.tipoNatural,
                                            d.tipo === "Histórico" && styles.tipoHistorico,
                                            d.tipo === "Recreativo" && styles.tipoRecreativo
                                        ]}>
                                            <Text style={styles.tipoBadgeText}>{d.tipo}</Text>
                                        </View>
                                    </View>
                                    <View style={styles.destinoInfo}>
                                        <View style={styles.infoRow}>
                                            <Text style={styles.infoLabel}>País:</Text>
                                            <Text style={styles.infoValue}>{d.pais}</Text>
                                        </View>
                                        <View style={styles.infoRow}>
                                            <Text style={styles.infoLabel}>Precio:</Text>
                                            <Text style={styles.infoValue}>${d.precio}</Text>
                                        </View>
                                        <View style={styles.infoRow}>
                                            <Text style={styles.infoLabel}>Ubicación:</Text>
                                            <Text style={styles.infoValue}>{d.ubicacion}</Text>
                                        </View>
                                        <View style={styles.infoRow}>
                                            <Text style={styles.infoLabel}>Descripción:</Text>
                                            <Text style={styles.infoValue} numberOfLines={2}>{d.descripcion}</Text>
                                        </View>
                                        {d.comentario && (
                                            <View style={styles.infoRow}>
                                                <Text style={styles.infoLabel}>Comentario:</Text>
                                                <Text style={styles.infoValue}>{d.comentario}</Text>
                                            </View>
                                        )}
                                    </View>
                                    
                                    {/* Botones de acción */}
                                    <View style={styles.actionButtons}>
                                        <TouchableOpacity 
                                            style={[styles.actionButton, styles.editActionButton]}
                                            onPress={() => editarDestino(d)}
                                        >
                                            <Text style={styles.actionButtonText}>Editar</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity 
                                            style={[styles.actionButton, styles.deleteActionButton]}
                                            onPress={() => eliminarDestino(d.id)}
                                        >
                                            <Text style={styles.actionButtonText}>Eliminar</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ))
                        )}
                    </View>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#F8FAFC",
    },
    header: {
        alignItems: 'center',
        marginBottom: 25,
        marginTop: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#2D3748",
        marginBottom: 5,
        textAlign: 'center',
    },
    titleUnderline: {
        height: 4,
        width: 50,
        backgroundColor: "#6C63FF",
        borderRadius: 2,
        marginBottom: 10,
    },
    cancelButton: {
        marginTop: 10,
        padding: 10,
        backgroundColor: "#E53E3E",
        borderRadius: 8,
    },
    cancelButtonText: {
        color: "white",
        fontWeight: "600",
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        fontWeight: "600",
        color: "#4A5568",
    },
    select: {
        borderWidth: 1.5,
        borderColor: "#E2E8F0",
        padding: 16,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    placeholderStyle: {
        borderColor: "#CBD5E0",
    },
    selectText: {
        fontSize: 16,
        color: "#2D3748",
    },
    dropdownIcon: {
        padding: 4,
    },
    dropdownIconText: {
        color: "#718096",
        fontSize: 12,
    },
    input: {
        borderWidth: 1.5,
        borderColor: "#E2E8F0",
        padding: 16,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        fontSize: 16,
        color: "#2D3748",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    textArea: {
        height: 100,
        textAlignVertical: "top",
    },
    tipoContainer: {
        flexDirection: "row", 
        justifyContent: "space-between",
        marginTop: 5,
    },
    tipoButton: {
        flex: 1,
        padding: 12,
        marginHorizontal: 4,
        borderWidth: 1.5,
        borderColor: "#E2E8F0",
        borderRadius: 10,
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    tipoButtonSelected: {
        backgroundColor: "#6C63FF",
        borderColor: "#6C63FF",
    },
    tipoText: {
        color: "#718096",
        fontWeight: "500",
    },
    tipoTextSelected: {
        color: "#FFFFFF",
        fontWeight: "600",
    },
    button: {
        backgroundColor: "#6C63FF",
        padding: 18,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 10,
        marginBottom: 30,
        shadowColor: "#6C63FF",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    editButton: {
        backgroundColor: "#38A169",
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "bold",
    },
    destinosContainer: {
        marginBottom: 40,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    subTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#2D3748",
        marginRight: 10,
    },
    countBadge: {
        backgroundColor: "#6C63FF",
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    countText: {
        color: "#FFFFFF",
        fontWeight: "bold",
        fontSize: 14,
    },
    emptyState: {
        alignItems: 'center',
        padding: 30,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        marginBottom: 20,
    },
    emptyStateText: {
        fontSize: 16,
        color: "#718096",
        marginBottom: 5,
    },
    emptyStateSubtext: {
        fontSize: 14,
        color: "#A0AEC0",
    },
    destinoCard: {
        backgroundColor: "#FFFFFF",
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    destinoHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    destinoNombre: {
        fontWeight: "bold",
        fontSize: 18,
        color: "#2D3748",
        flex: 1,
        marginRight: 10,
    },
    tipoBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    tipoNatural: {
        backgroundColor: "#48BB78",
    },
    tipoHistorico: {
        backgroundColor: "#ED8936",
    },
    tipoRecreativo: {
        backgroundColor: "#4299E1",
    },
    tipoBadgeText: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "600",
    },
    destinoInfo: {
        borderTopWidth: 1,
        borderTopColor: "#E2E8F0",
        paddingTop: 12,
        marginBottom: 12,
    },
    infoRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    infoLabel: {
        fontWeight: "600",
        color: "#4A5568",
        width: 100,
    },
    infoValue: {
        flex: 1,
        color: "#718096",
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 10,
    },
    actionButton: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    editActionButton: {
        backgroundColor: "#3182CE",
    },
    deleteActionButton: {
        backgroundColor: "#E53E3E",
    },
    actionButtonText: {
        color: "white",
        fontWeight: "600",
    },
    modalContainer: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
        padding: 20,
    },
    modalBox: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        maxHeight: '80%',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
    },
    modalTitle: {
        fontSize: 20,
        marginBottom: 15,
        fontWeight: "bold",
        textAlign: "center",
        color: "#2D3748",
    },
    modalOptions: {
        maxHeight: 250,
    },
    option: {
        paddingVertical: 15,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#EDF2F7",
    },
    optionSelected: {
        backgroundColor: "#F0EFFF",
    },
    optionText: {
        fontSize: 16,
        color: "#4A5568",
    },
    optionTextSelected: {
        color: "#6C63FF",
        fontWeight: "600",
    },
    modalButton: {
        marginTop: 15,
        borderRadius: 10,
        overflow: 'hidden',
    },
});

export default DataEntryScreen;