import { useFocusEffect, useRouter } from "expo-router";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { db } from "../src/services/firebase";

export default function Home() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const router = useRouter();

  const carregarPosts = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "posts"));
      const lista: any[] = [];

      querySnapshot.forEach((docItem) => {
        lista.push({ id: docItem.id, ...docItem.data() });
      });

      setPosts(lista);
    } catch (error) {
      Alert.alert("Erro", "Falha ao carregar");
    } finally {
      setLoading(false);
    }
  };

  const deletarPost = (id: string) => {
    Alert.alert("Confirmar", "Deseja deletar?", [
      { text: "Cancelar" },
      {
        text: "Deletar",
        onPress: async () => {
          await deleteDoc(doc(db, "posts", id));
          carregarPosts();
        },
      },
    ]);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await carregarPosts();
    setRefreshing(false);
  };

  useFocusEffect(
    useCallback(() => {
      carregarPosts();
    }, []),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AjudaJá 💙</Text>
      <Text style={styles.subtitle}>Pedidos da comunidade</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          refreshing={refreshing}
          onRefresh={onRefresh}
          ListEmptyComponent={
            <Text style={styles.empty}>Sem pedidos ainda 😢</Text>
          }
          renderItem={({ item }) => {
            return (
              <View style={styles.card}>
                <Text style={styles.titulo}>{item.titulo}</Text>
                <Text style={styles.descricao}>{item.descricao}</Text>

                <Text
                  style={styles.delete}
                  onPress={() => deletarPost(item.id)}
                >
                  🗑️ Deletar
                </Text>

                <Text
                  style={styles.edit}
                  onPress={() =>
                    router.push({
                      pathname: "/edit",
                      params: {
                        id: item.id,
                        titulo: item.titulo,
                        descricao: item.descricao,
                      },
                    })
                  }
                >
                  ✏️ Editar
                </Text>
              </View>
            );
          }}
        />
      )}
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#2f3640",
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 15,
    color: "#718093",
  },
  empty: {
    marginTop: 20,
    textAlign: "center",
    color: "#999",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#192a56",
  },
  descricao: {
    marginTop: 5,
    color: "#353b48",
  },
  delete: {
    marginTop: 10,
    color: "#e84118",
    fontWeight: "bold",
  },
  edit: {
    marginTop: 5,
    color: "#273c75",
    fontWeight: "bold",
  },
});
