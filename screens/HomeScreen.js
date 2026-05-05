import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function HomeScreen() {
  const { userData, logout } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Attendance App</Text>
          <Text style={styles.subtitle}>Selamat datang</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Data Mahasiswa</Text>

        <Text style={styles.label}>NIM</Text>
        <Text style={styles.value}>{userData?.mhsNim}</Text>

        <Text style={styles.label}>Nama</Text>
        <Text style={styles.value}>{userData?.mhsName}</Text>

        <Text style={styles.label}>Program Studi</Text>
        <Text style={styles.value}>{userData?.prodi}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Menu Presensi</Text>
        <Text style={styles.info}>Aplikasi berhasil login menggunakan AsyncStorage.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f4f6f8",
  },
  header: {
    marginTop: 32,
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0056A0",
  },
  subtitle: {
    fontSize: 14,
    color: "#666666",
    marginTop: 4,
  },
  logoutButton: {
    backgroundColor: "#d9534f",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  logoutText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#333333",
  },
  label: {
    fontSize: 13,
    color: "#777777",
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222222",
  },
  info: {
    fontSize: 15,
    color: "#555555",
  },
});