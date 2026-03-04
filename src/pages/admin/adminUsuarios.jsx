<<<<<<< HEAD
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  ImageBackground
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [busca, setBusca] = useState("");

  const BASE_URL = "https://back-end-i-medic.onrender.com";

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const carregarUsuarios = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const response = await fetch(`${BASE_URL}/admin/usuarios`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();
      setUsuarios(data);
    } catch (error) {
      console.log("Erro ao carregar usuários:", error);
    }
  };

  const usuariosFiltrados = usuarios.filter(user =>
    user.email?.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../assets/Rectangle 1.png")}
        style={styles.header}
        imageStyle={{ borderRadius: 15 }}
      >
        <Text style={styles.headerText}>
          Usuários do Sistema
        </Text>
      </ImageBackground>

      <TextInput
        style={styles.input}
        placeholder="Buscar por email..."
        placeholderTextColor="#999"
        value={busca}
        onChangeText={setBusca}
      />

      <FlatList
        data={usuariosFiltrados}
        keyExtractor={(item) => item.id_user?.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </View>

            <MaterialIcons
              name="verified-user"
              size={24}
              color="#1C6789"
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6EE",
    padding: 16
  },

  header: {
    width: "100%",
    height: 150,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20
  },

  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000"
  },

  input: {
    height: 45,
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#34C0FF",
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 15
  },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF2C9",
    borderRadius: 15,
    padding: 15,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold"
  },

  email: {
    fontSize: 14,
    color: "#555"
  }
=======
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  ImageBackground
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [busca, setBusca] = useState("");

  const BASE_URL = "https://back-end-i-medic.onrender.com";

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const carregarUsuarios = async () => {
    try {
      const token = await AsyncStorage.getItem("token");

      const response = await fetch(`${BASE_URL}/admin/usuarios`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();
      setUsuarios(data);
    } catch (error) {
      console.log("Erro ao carregar usuários:", error);
    }
  };

  const usuariosFiltrados = usuarios.filter(user =>
    user.email?.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../assets/Rectangle 1.png")}
        style={styles.header}
        imageStyle={{ borderRadius: 15 }}
      >
        <Text style={styles.headerText}>
          Usuários do Sistema
        </Text>
      </ImageBackground>

      <TextInput
        style={styles.input}
        placeholder="Buscar por email..."
        placeholderTextColor="#999"
        value={busca}
        onChangeText={setBusca}
      />

      <FlatList
        data={usuariosFiltrados}
        keyExtractor={(item) => item.id_user?.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </View>

            <MaterialIcons
              name="verified-user"
              size={24}
              color="#1C6789"
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF6EE",
    padding: 16
  },

  header: {
    width: "100%",
    height: 150,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20
  },

  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000"
  },

  input: {
    height: 45,
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#34C0FF",
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 15
  },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF2C9",
    borderRadius: 15,
    padding: 15,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold"
  },

  email: {
    fontSize: 14,
    color: "#555"
  }
>>>>>>> 6c9ffe3 (Front-End)
});