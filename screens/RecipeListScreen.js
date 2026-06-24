import {
  FlatList,
  TextInput,
  useWindowDimensions,
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Recipes } from "../data/recipes";
import RecipeCard from "../components/RecipeCard";
import { useState } from "react";
import PressableCard from "../components/PressableCard";
const RecipeListScreen = () => {
  const navigation = useNavigation()
  const [query, setQuery] = useState("");
  const { width, height } = useWindowDimensions();
  const [sort, setSort] = useState(false)
  const numColums = width > height ? 3 : 2;
  const filteredRecipes = Recipes.filter((item) =>
    item.name.toLocaleLowerCase().includes(query.toLowerCase())
  );
  const list = sort ? [...filteredRecipes].sort((a,b) => a.name.localeCompare(b.name)) : filteredRecipes
  return (
    <View style={styles.screen}>
      <TextInput
        placeholder="Search"
        value={query}
        onChangeText={setQuery}
        placeholderTextColor={"#94a3b8"}
        style={styles.search}
      />
      <Pressable onPress={()=> setSort(prev => !prev)}>
        <Text>{sort ? 'A -> Z': 'Сортировать'}</Text>
      </Pressable>
      <FlatList
        data={list}
        key={numColums}
        numColumns={numColums}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 6 }}
        ListEmptyComponent={<Text style={styles.empty}>Nothing</Text>}
        renderItem={({ item }) => (
          <PressableCard
            onPress={() => {navigation.navigate('ReciepDetail', {recipe: item.id})}}
            style={{ flex: 1 / numColums, padding: 6 }}
          >
            <RecipeCard recipe={item} />
          </PressableCard>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 8,
    backgroundColor: "#F4F7FA",
  },
  search: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 15,
    fontSize: 16,
    marginHorizontal: 6,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  empty: { textAlign: "center", color: "#6478b", marginTop: 40 },
});

export default RecipeListScreen;
