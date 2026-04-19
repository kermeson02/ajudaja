import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import { db } from "./src/services/firebase";

export default function Edit() {
  const { id, titulo: t, descricao: d } = useLocalSearchParams();

  const [titulo, setTitulo] = useState(t as string);
  const [descricao, setDescricao] = useState(d as string);

  const router = useRouter();

  const atualizar = async () => {
    if (!titulo || !descricao) {
      return Alert.alert("Preencha todos os campos");
    }

    try {
      const docRef = doc(db, "posts", id as string);

      await updateDoc(docRef, {
        titulo,
        descricao,
      });

      Alert.alert("Sucesso", "Pedido atualizado!");
      router.push("/");
    } catch (error) {
      Alert.alert("Erro", "Falha ao atualizar");
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: "Editar Pedido",
          headerBackTitle: "Voltar",
        }}
      />

      <View style={styles.container}>
        <Text style={styles.title}>Editar Pedido ✏️</Text>

        <TextInput
          value={titulo}
          onChangeText={setTitulo}
          style={styles.input}
        />

        <TextInput
          value={descricao}
          onChangeText={setDescricao}
          style={styles.input}
          multiline
        />

        <Text style={styles.button} onPress={atualizar}>
          💾 Atualizar
        </Text>
      </View>
    </>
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
