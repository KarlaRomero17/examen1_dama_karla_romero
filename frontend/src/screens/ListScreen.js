import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
    Image,
    useWindowDimensions
} from "react-native";

// Importar imagen por defecto (asegúrate de tener esta imagen en tu proyecto)
// Si no tienes esta imagen, puedes usar cualquier otra o un icono
const defaultDestinationImage = require("../../../assets/avion.jpg");

// Función para obtener bandera emoji basada en el país
const getCountryFlag = (country) => {
    const flagEmojis = {
        "El Salvador": "🇸🇻",
        "México": "🇲🇽",
        "Guatemala": "🇬🇹",
        "Costa Rica": "🇨🇷",
        "España": "🇪🇸",
        "Estados Unidos": "🇺🇸",
        "Perú": "🇵🇪",
        "Colombia": "🇨🇴"
    };
    return flagEmojis[country] || "🌎";
};

// Función para obtener color según el tipo de destino
const getTypeColor = (type) => {
    const colors = {
        "Natural": "#48BB78",
        "Histórico": "#ED8936",
        "Recreativo": "#4299E1"
    };
    return colors[type] || "#718096";
};

const ListScreen = ({ viajes }) => {
    const { width } = useWindowDimensions();
    const cardWidth = width - 40; // 20px padding on each side

    if (viajes.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <View style={styles.emptyIcon}>
                    <Text style={styles.emptyIconText}>✈️</Text>
                </View>
                <Text style={styles.emptyTitle}>No hay destinos para explorar</Text>
                <Text style={styles.emptyText}>
                    Cuando agregues destinos, aparecerán aquí para explorarlos
                </Text>
            </View>
        );
    }

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.contentContainer}
        >
            <Text style={styles.title}>Explorar Destinos</Text>
            <Text style={styles.subtitle}>Descubre los lugares increíbles que has agregado</Text>

            <View style={styles.grid}>
                {viajes.map((destino, index) => (
                    <View key={index} style={[styles.card, { width: cardWidth }]}>
                        {/* Imagen del destino */}
                        <View style={styles.imageContainer}>
                            <Image
                                source={defaultDestinationImage}
                                style={styles.image}
                                resizeMode="cover"
                            />
                            <View style={styles.imageOverlay} />

                            {/* Badge de tipo */}
                            <View style={[
                                styles.typeBadge,
                                { backgroundColor: getTypeColor(destino.tipo) }
                            ]}>
                                <Text style={styles.typeText}>{destino.tipo}</Text>
                            </View>
                        </View>

                        {/* Contenido de la tarjeta */}
                        <View style={styles.cardContent}>
                            <View style={styles.headerRow}>
                                <Text style={styles.destinationName} numberOfLines={1}>
                                    {destino.nombre}
                                </Text>
                                <Text style={styles.flag}>{getCountryFlag(destino.pais)}</Text>
                            </View>

                            <Text style={styles.country}>{destino.pais}</Text>

                            <View style={styles.priceContainer}>
                                <Text style={styles.priceLabel}>Precio estimado:</Text>
                                <Text style={styles.price}>${destino.precio}</Text>
                            </View>

                            <Text style={styles.description} numberOfLines={3}>
                                Descripción: {destino.descripcion}
                            </Text>

                            <View style={styles.location}>
                                <Text style={styles.locationText} numberOfLines={1}>
                                    Ubicación: {destino.ubicacion}
                                </Text>
                            </View>

                            {destino.comentario && (
                                <View style={styles.commentContainer}>
                                    <Text style={styles.commentLabel}>Tu comentario:</Text>
                                    <Text style={styles.commentText} numberOfLines={2}>
                                        "{destino.comentario}"
                                    </Text>
                                </View>
                            )}
                        </View>
                    </View>
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
    },
    contentContainer: {
        padding: 20,
        paddingBottom: 40,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: "#F8FAFC",
    },
    emptyIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#E2E8F0",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    emptyIconText: {
        fontSize: 40,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#2D3748",
        marginBottom: 10,
        textAlign: "center",
    },
    emptyText: {
        fontSize: 16,
        color: "#718096",
        textAlign: "center",
        lineHeight: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#2D3748",
        marginBottom: 5,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 16,
        color: "#718096",
        textAlign: "center",
        marginBottom: 25,
    },
    grid: {
        alignItems: "center",
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        marginBottom: 20,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    imageContainer: {
        height: 180,
        position: "relative",
    },
    image: {
        width: "100%",
        height: "100%",
    },
    imageOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0, 0, 0, 0.1)",
    },
    typeBadge: {
        position: "absolute",
        top: 12,
        left: 12,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    typeText: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "600",
    },
    cardContent: {
        padding: 16,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 4,
    },
    destinationName: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#2D3748",
        flex: 1,
        marginRight: 8,
    },
    flag: {
        fontSize: 20,
    },
    country: {
        fontSize: 14,
        color: "#718096",
        marginBottom: 12,
    },
    priceContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
    },
    priceLabel: {
        fontSize: 14,
        color: "#718096",
        marginRight: 8,
    },
    price: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#6C63FF",
    },
    description: {
        fontSize: 14,
        color: "#4A5568",
        lineHeight: 20,
        marginBottom: 12,
    },
    location: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
    },
    locationText: {
        fontSize: 13,
        color: "#718096",
        fontStyle: "italic",
    },
    commentContainer: {
        backgroundColor: "#EBF4FF",
        padding: 12,
        borderRadius: 8,
        borderLeftWidth: 3,
        borderLeftColor: "#4299E1",
    },
    commentLabel: {
        fontSize: 12,
        fontWeight: "600",
        color: "#2B6CB0",
        marginBottom: 4,
    },
    commentText: {
        fontSize: 13,
        color: "#4A5568",
        fontStyle: "italic",
    },
});

export default ListScreen;