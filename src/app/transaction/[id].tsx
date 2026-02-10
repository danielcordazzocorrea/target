import { Text, View, Button } from 'react-native'

import { router } from 'expo-router'

import { useLocalSearchParams } from 'expo-router'

export default function Transaction() {
    const params = useLocalSearchParams<{ id: string }>()

    return (
        <View>
            <Text>ID: {params.id}</Text>
            <Button title="Voltar" onPress={() => router.back()} />
        </View>
    )
}