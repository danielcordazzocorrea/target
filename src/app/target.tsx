import { View, Text, Button } from "react-native";
import { router } from "expo-router";

export default function Target() {
  return (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Text>Expo router</Text>
             <Button title="Clique aqui" onPress={() => router.back()} />
        </View>
  )
}