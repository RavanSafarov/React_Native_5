import { ScrollView, Text, View, StyleSheet, Image } from "react-native";
import PressableCard from "../components/PressableCard/index.android";
import { Recipes } from "../data/recipes";

const RecipeDetailsScreen = ({ route, navigation }) => {
  const { recipe: recipeId } = route.params;
  const recipe = Recipes.find((item) => item.id === recipeId);
  return (
    <ScrollView contentContainerStyle>
      <Image style={styles.image} source={{ uri: recipe.thumb }} />
      <View style={styles.body}>
        <Text style={styles.title}>{recipe.name}</Text>
        <Text style={styles.meta}>{recipe.category}</Text>
        <Text style={styles.meta}>{recipe.area}</Text>
        <PressableCard
          onPress={() => { navigation.navigate('CategoryRecipes', { category: recipe.category }) }}
        >
          <Text style={styles.category}>Next recipe with same category</Text>
        </PressableCard>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 240,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e293b",
  },
  body: {
    padding: 16,
  },
  meta: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 10,
  },
  category: {
    fontSize: 18,
    color: "#37cc4b",
    marginTop: 10
  }
});

export default RecipeDetailsScreen;
