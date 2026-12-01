import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native' // NOWE: Pressable
import { useNavigation } from '@react-navigation/native' // NOWE
import type { NativeStackNavigationProp } from '@react-navigation/native-stack' // NOWE

import PokemonCard from '../components/PokemonCard'
import { useCards } from '../hooks/useCards'
import { useListInsets } from '../hooks/useListInsets'
import type { HomeStackParamList } from '../navigation/types' // NOWE

export default function CardListScreen() {
  const { data: cards, isPending, isError } = useCards()
  const listInsets = useListInsets()
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList, 'CardList'>>() // NOWE

  if (isPending) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator />
      </View>
    )
  }

  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.message}>Could not load cards</Text>
      </View>
    )
  }

  return (
    <FlatList
      data={cards}
      keyExtractor={(card) => card.id}
      numColumns={2}
      contentInsetAdjustmentBehavior="automatic"
      scrollIndicatorInsets={{ right: 1 }}
      contentContainerStyle={[styles.list, listInsets]}
      columnWrapperStyle={styles.row}
      renderItem={({ item }) => (
        // NOWE: owijamy kartę w Pressable
        <Pressable
          style={styles.item}
          onPress={() => navigation.navigate('CardDetails', { id: item.id })}
        >
          <PokemonCard card={item} />
        </Pressable>
      )}
    />
  )
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 8,
    gap: 16,
  },
  row: {
    gap: 16,
  },
  item: {
    flex: 1, // NOWE: żeby karta dalej zajmowała pół szerokości
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    fontSize: 17,
    fontWeight: '600',
  },
})