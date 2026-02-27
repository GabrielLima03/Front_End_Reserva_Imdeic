import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  FlatList
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./style";

export default function InserirTratamento({ navigation }) {

  const [medicamentos, setMedicamentos] = useState([]);
  const [medSelecionado, setMedSelecionado] = useState(null);
  const [tarja, setTarja] = useState(null);
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [dosagem, setDosagem] = useState("");

  useEffect(() => {
    carregarMedicamentos();
  }, []);

  async function carregarMedicamentos() {
    const token = await AsyncStorage.getItem("token");

    const response = await fetch("http://SEU_IP:3000/medicamento", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();
    setMedicamentos(data);
  }

  async function salvarTratamento() {
    if (!medSelecionado || !tarja || !dataInicio || !dataFim || !dosagem) {
      Alert.alert("Preencha todos os campos");
      return;
    }

    const token = await AsyncStorage.getItem("token");

    const response = await fetch("http://SEU_IP:3000/tratamento", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        id_med: medSelecionado,
        id_tarja: tarja,
        data_inicio: dataInicio,
        data_fim: dataFim,
        dosagem: dosagem
      })
    });

    if (response.status === 201) {
      Alert.alert("Sucesso", "Tratamento criado!");
      navigation.goBack();
    } else {
      Alert.alert("Erro ao criar tratamento");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Tratamento</Text>

      <Text style={styles.label}>Medicamento</Text>
      <FlatList
        data={medicamentos}
        keyExtractor={(item) => item.id_med.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.itemMed,
              medSelecionado === item.id_med && styles.selected
            ]}
            onPress={() => setMedSelecionado(item.id_med)}
          >
            <Text style={styles.itemText}>{item.nome}</Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.label}>Tarja (ID)</Text>
      <TextInput
        style={styles.input}
        value={tarja}
        onChangeText={setTarja}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Data Início (YYYY-MM-DD)</Text>
      <TextInput
        style={styles.input}
        value={dataInicio}
        onChangeText={setDataInicio}
      />

      <Text style={styles.label}>Data Fim (YYYY-MM-DD)</Text>
      <TextInput
        style={styles.input}
        value={dataFim}
        onChangeText={setDataFim}
      />

      <Text style={styles.label}>Dosagem</Text>
      <TextInput
        style={styles.input}
        value={dosagem}
        onChangeText={setDosagem}
      />

      <TouchableOpacity style={styles.button} onPress={salvarTratamento}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}