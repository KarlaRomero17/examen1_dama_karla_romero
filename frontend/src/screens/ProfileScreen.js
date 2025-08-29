import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      {/* Encabezado con foto */}
      <View style={styles.header}>
        <Image
          source={{
            uri: "https://avatar.iran.liara.run/public/girl",
          }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Karla Romero</Text>
        <Text style={styles.username}>@kromero</Text>
      </View>

      {/* Información */}
      <View style={styles.infoBox}>
        <View style={styles.infoRow}>
          <Ionicons name="mail" size={22} color="#0077b6" />
          <Text style={styles.infoText}>karla.romero18@itca.edu.sv</Text>
        </View>
        <View style={styles.infoRow}>
          <Ionicons name="call" size={22} color="#0077b6" />
          <Text style={styles.infoText}>+503 7890 1234</Text>
        </View>
        <View style={styles.infoRow}>
          <MaterialIcons name="location-on" size={22} color="#0077b6" />
          <Text style={styles.infoText}>San Salvador, El Salvador</Text>
        </View>
      </View>

      {/* Estadísticas */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Viajes</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Países</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>36</Text>
          <Text style={styles.statLabel}>Ciudades</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  username: {
    fontSize: 14,
    color: "#666",
  },
  infoBox: {
    backgroundColor: "#fff",
    width: "100%",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    elevation: 3,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    marginLeft: 10,
    color: "#444",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 10,
    
  },
  statBox: {
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    width: "28%",
    elevation: 2,
  },
  statNumber: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#0077b6",
  },
  statLabel: {
    fontSize: 14,
    color: "#666",
  },
});

export default ProfileScreen;