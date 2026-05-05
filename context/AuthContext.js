import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("userData");

        if (storedUser) {
          setUserData(JSON.parse(storedUser));
        }
      } catch (error) {
        console.log("Gagal mengambil data user:", error);
      } finally {
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  const login = async (data) => {
    try {
      setUserData(data);
      await AsyncStorage.setItem("userData", JSON.stringify(data));
    } catch (error) {
      console.log("Gagal menyimpan data user:", error);
    }
  };

  const logout = async () => {
    try {
      setUserData(null);
      await AsyncStorage.removeItem("userData");
    } catch (error) {
      console.log("Gagal logout:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ userData, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};