import { useRouter } from "expo-router";
import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import { db } from "../src/services/firebase";

export default function Create() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [saving, setSaving] = useState(false);

  const router = useRouter();

  const salvar = async () => {
    if (!titulo || !descricao) {
      return Alert.alert("Preencha todos os campos");
    }

    setSaving(true);

    try {
      await addDoc(collection(db, "posts"), {
        titulo,
        descricao,
        usuario: "usuario1",
        createdAt: new Date(),
      });

      Alert.alert("Sucesso", "Pedido salvo!");

      setTitulo("");
      setDescricao("");

      router.push("/");
    } catch (error) {
      Alert.alert("Erro ao salvar");
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Pedido ✍️</Text>

      <TextInput
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
        style={styles.input}
      />

      <TextInput
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
        style={styles.input}
        multiline
      />

      <Text style={styles.button} onPress={salvar}>
        {saving ? "Salvando..." : "💾 Salvar Pedido"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#2f3640",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#273c75",
    color: "#fff",
    padding: 15,
    textAlign: "center",
    borderRadius: 8,
    marginTop: 10,
    fontWeight: "bold",
  },
});
