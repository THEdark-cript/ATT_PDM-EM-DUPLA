import { ILavanderia } from "@/interfaces/ILavanderia";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import axios from "axios";

export default function Formulario() {
  const [ownerid, setOwnerId] = useState("");
  const [repoid, setRepoId] = useState("");
  const [lavanderias, setLavanderias] = useState<ILavanderia[]>([]);

  useEffect(() => {
    async function getData() {
      try {
        const data = await AsyncStorage.getItem("@Lavanderias:lavanderias");
        const lavanderiaData = data != null ? JSON.parse(data) : [];
        setLavanderias(lavanderiaData);
      } catch (error) {
        console.error(error);
      }
    }

    getData();
  }, []);

  const navigateToLavanderiaListScreen = () => {
    router.replace("/(tabs)");
  };

  const onAdd = async (ownerid: string, repoid: string) => {
    try {
      const response = await axios.get(
        `https://api.github.com/repos/${ownerid}/${repoid}`,
      );

      const repo = response.data;

      const novaLavanderia: ILavanderia = {
        id: repo.id,
        nomeRepositorio: repo.name,
        language: repo.language,
        full_name: repo.full_name,
        dono: repo.owner.login,
        idDono: String(repo.owner.id),
        type_dono: repo.owner.type,
      };

      const novaListaLavanderias: ILavanderia[] = [
        ...lavanderias,
        novaLavanderia,
      ];

      setLavanderias(novaListaLavanderias);

      await AsyncStorage.setItem(
        "@Lavanderias:lavanderias",
        JSON.stringify(novaListaLavanderias),
      );

      alert(
        `Repositório encontrado!\n\n` +
          `Nome: ${repo.name}\n` +
          `Owner: ${repo.owner.login}\n` +
          `Stars: ${repo.stargazers_count}`,
      );

      navigateToLavanderiaListScreen();
    } catch (error) {
      console.error(error);
      alert("Repositório não encontrado.");
    }
  };

  return (
    <View style={styles.boxContainer}>
      <TextInput
        style={styles.boxInput}
        placeholder="Owner do repositório"
        value={ownerid}
        onChangeText={(text) => setOwnerId(text)}
        autoFocus
      />

      <TextInput
        style={styles.boxInput}
        placeholder="Nome do repositório"
        value={repoid}
        onChangeText={(text) => setRepoId(text)}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.buttonAdd}
          onPress={() => onAdd(ownerid, repoid)}
        >
          <Text style={styles.buttonText}>Adicionar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonCancel}
          onPress={() => navigateToLavanderiaListScreen()}
        >
          <Text style={styles.buttonText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  boxContainer: {
    backgroundColor: "#fff",
    height: "100%",
  },

  buttonText: {
    fontWeight: "bold",
    color: "#fff",
  },

  buttonAdd: {
    backgroundColor: "green",
    borderRadius: 5,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
    padding: 20,
  },

  buttonCancel: {
    backgroundColor: "orange",
    borderRadius: 5,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
    padding: 20,
  },

  buttonDelete: {
    backgroundColor: "red",
    borderRadius: 5,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
    padding: 20,
  },

  buttonContainer: {
    flexDirection: "row",
    marginTop: 10,
    height: 70,
  },

  boxInput: {
    alignSelf: "stretch",
    height: 40,
    borderRadius: 5,
    backgroundColor: "#ddd",
    margin: 5,
    paddingHorizontal: 10,
  },
});
