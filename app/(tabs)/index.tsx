import MyScrollView from "@/components/MyScrollView";
import { ThemedView } from "@/components/themed-view";
import { ILavanderia } from "@/interfaces/ILavanderia";
import { useCallback, useState } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import Lavanderia from "@/components/Lavanderia/Lavanderia";

export default function PlanetasListScreen() {
  const [lavanderias, setLavanderias] = useState<ILavanderia[]>([]);

  const carregarDados = async () => {
    try {
      const data = await AsyncStorage.getItem("@Lavanderias:lavanderias");
      const lavanderiaData = data != null ? JSON.parse(data) : [];
      setLavanderias(lavanderiaData);
    } catch (error) {
      console.error(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, []),
  );

  const navigateToForm = () => {
    router.push({ pathname: "/Forms/Formulario" });
  };

  const deletarLavanderia = async () => {
    try {
      if (lavanderias.length === 0) return;

      const novaLista = lavanderias.slice(0, -1);

      await AsyncStorage.setItem(
        "@Lavanderias:lavanderias",
        JSON.stringify(novaLista),
      );

      setLavanderias(novaLista);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <MyScrollView headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}>
      <ThemedView style={styles.headerContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={navigateToForm}>
          <Text style={styles.actionButtonText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={deletarLavanderia}
        >
          <Text style={styles.actionButtonText}>-</Text>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.container}>
        {lavanderias.map((lavanderia) => (
          <TouchableOpacity key={lavanderia.id}>
            <Lavanderia
              nomeRepositorio={lavanderia.nomeRepositorio}
              language={lavanderia.language}
              full_name={lavanderia.full_name}
              dono={lavanderia.dono}
              idDono={lavanderia.idDono}
              type_dono={lavanderia.type_dono}
            />
          </TouchableOpacity>
        ))}
      </ThemedView>
    </MyScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },

  reactLogo: {
    bottom: 0,
    left: 0,
  },

  container: {
    flex: 1,
    backgroundColor: "gray",
  },

  headerContainer: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
    paddingVertical: 10,
  },

  headerButton: {
    fontWeight: "bold",
    fontSize: 20,
    paddingHorizontal: 20,
  },

  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#1D3D47",
    justifyContent: "center",
    alignItems: "center",
  },

  actionButtonText: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "bold",
  },
});
