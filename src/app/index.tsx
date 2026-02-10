import { View, Text, Button } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Olá Mundo!</Text>
        <Button title="Nova Meta" onPress={() => router.navigate("target")}/>
        <Button title="Go to Transaction" onPress={() => router.navigate("/transaction/123")}/>
        <Button title="Progresso" onPress={() => router.navigate("in-progress/456")}/>
    </View>
  )
}