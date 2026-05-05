import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const BASE_URL = "http://localhost:9000/api/user";

export default function LoginScreen() {
  const { login } = useContext(AuthContext);

  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = async () => {
  Alert.alert("Info", "Tombol login diklik");

  try {
    const response = await axios.post(
      `${BASE_URL}/login`,
      {
        nim: nim,
        password: password,
      },
      {
        headers: {
          "Content-Type": "application/json",
          authcode: "astratech@123",
        },
      }
    );

    console.log("RESPONSE API:", response.data);
    console.log("CODE:", response.data.code);
    console.log("DATA USER:", response.data.data);

    if (response.data.code === 200 || response.data.code === "200") {
      console.log("LOGIN DIPANGGIL");
      login(response.data.data);
    } else {
      Alert.alert("Login Gagal", response.data.message);
    }
  } catch (error) {
    console.log("ERROR LOGIN:", error.message);

    if (error.response) {
      console.log("ERROR RESPONSE:", error.response.data);
    }

    Alert.alert("Error", "Tidak bisa terhubung ke server");
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Presensi</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan NIM"
        value={nim}
        onChangeText={setNim}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Masukkan Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0056A0",
    textAlign: "center",
    marginBottom: 32,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#0056A0",
    padding: 14,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },
});