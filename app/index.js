import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pagina Inicial</Text>
      <Link href="/sobre" asChild>
        <Button title="ir para Sobre" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  titulo: { fontSize: 20, marginBottom: 20 },
});
