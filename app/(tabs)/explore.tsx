import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { db } from "../src/services/firebase";

export default function Meus() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const carregarMeusPosts = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "posts"));
      const lista: any[] = [];

      querySnapshot.forEach((docItem) => {
        const data = docItem.data();
        if (data.usuario === "usuario1") {
          lista.push({ id: docItem.id, ...data });
        }
      });

      setPosts(lista);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarMeusPosts();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Pedidos 👤</Text>
      <Text style={styles.subtitle}>Pedidos criados por você</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Você ainda não criou nenhum pedido 😢
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.titulo}>{item.titulo}</Text>
              <Text style={styles.descricao}>{item.descricao}</Text>
            </View>
          )}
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
});
