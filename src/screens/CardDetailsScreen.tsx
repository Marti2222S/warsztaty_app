import { StyleSheet, Text, View } from 'react-native'
import type { NativeStackScreenProps } from '@react-navigation/native-stack'

import type { HomeStackParamList } from '../navigation/types'

type Props = NativeStackScreenProps<HomeStackParamList, 'CardDetails'>

export default function CardDetailsScreen({ route }: Props) {
  const { id } = route.params

  return (
    <View style={styles.centered}>
      <Text>Pokemon id: {id}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})