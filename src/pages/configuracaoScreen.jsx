<<<<<<< HEAD
import React, { useEffect, useState } from "react";
import { View, StyleSheet, Image, Text, ImageBackground, TouchableOpacity } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen({ navigation }) {

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    verificarRole();
  }, []);

  const verificarRole = async () => {
    try {

      const role = await AsyncStorage.getItem("role");

      if (role === "admin") {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }

    } catch (error) {
      console.log("Erro ao verificar role:", error);
    }
  };

  return (
    <View style={styles.container}>

      <ImageBackground
        source={require("../assets/Rectangle 1.png")}
        style={styles.headerBackground}
        resizeMode="cover"
      />

      <View style={styles.div1}>
        <Image
          style={styles.logo}
          source={require("../assets/engrenagem.png")}
        />

        <Text style={styles.text1}>Minhas definições</Text>
      </View>

      <View style={styles.view2}>

        <View style={styles.view}>
          <Text style={styles.text2}>Dados Pessoais</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Notificações</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Convidar amigos</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Histórico de remédios</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Alertas de promoções</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Privacidade</Text>
        </View>

        {/* 👑 BOTÃO ADMIN */}

        {isAdmin && (
          <TouchableOpacity
            style={styles.adminButton}
            onPress={() => navigation.navigate("AdminDashboard")}
          >
            <Text style={styles.adminText}>
              👑 Acessar Painel Administrativo
            </Text>
          </TouchableOpacity>
        )}

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFF6EE',
    padding: 8,
  },

  div1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: -70
  },

  logo: {
    width: 90,
    height: 90,
    marginRight: 10,
    marginTop: -90
  },

  text1: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: -80
  },

  view: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 10,
  },

  view2: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 10,
    marginTop: 50
  },

  text2: {
    fontSize: 16,
  },

  headerBackground: {
    width: 400,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    borderRadius: 15,
    marginTop: -420,
    overflow: 'hidden',
  },

  adminButton: {
    backgroundColor: "#1C6789",
    padding: 14,
    borderRadius: 20,
    marginTop: 30,
    width: "90%",
    alignItems: "center"
  },

  adminText: {
    color: "white",
    fontWeight: "bold"
  }

=======
import React, { useEffect, useState } from "react";
import { View, StyleSheet, Image, Text, ImageBackground, TouchableOpacity } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen({ navigation }) {

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    verificarRole();
  }, []);

  const verificarRole = async () => {
    try {

      const role = await AsyncStorage.getItem("role");

      if (role === "admin") {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }

    } catch (error) {
      console.log("Erro ao verificar role:", error);
    }
  };

  return (
    <View style={styles.container}>

      <ImageBackground
        source={require("../assets/Rectangle 1.png")}
        style={styles.headerBackground}
        resizeMode="cover"
      />

      <View style={styles.div1}>
        <Image
          style={styles.logo}
          source={require("../assets/engrenagem.png")}
        />

        <Text style={styles.text1}>Minhas definições</Text>
      </View>

      <View style={styles.view2}>

        <View style={styles.view}>
          <Text style={styles.text2}>Dados Pessoais</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Notificações</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Convidar amigos</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Histórico de remédios</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Alertas de promoções</Text>
        </View>

        <View style={styles.view}>
          <Text style={styles.text2}>Privacidade</Text>
        </View>

        {/* 👑 BOTÃO ADMIN */}

        {isAdmin && (
          <TouchableOpacity
            style={styles.adminButton}
            onPress={() => navigation.navigate("AdminDashboard")}
          >
            <Text style={styles.adminText}>
              👑 Acessar Painel Administrativo
            </Text>
          </TouchableOpacity>
        )}

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFF6EE',
    padding: 8,
  },

  div1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: -70
  },

  logo: {
    width: 90,
    height: 90,
    marginRight: 10,
    marginTop: -90
  },

  text1: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: -80
  },

  view: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 10,
  },

  view2: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 10,
    marginTop: 50
  },

  text2: {
    fontSize: 16,
  },

  headerBackground: {
    width: 400,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    borderRadius: 15,
    marginTop: -420,
    overflow: 'hidden',
  },

  adminButton: {
    backgroundColor: "#1C6789",
    padding: 14,
    borderRadius: 20,
    marginTop: 30,
    width: "90%",
    alignItems: "center"
  },

  adminText: {
    color: "white",
    fontWeight: "bold"
  }

>>>>>>> 6c9ffe3 (Front-End)
});