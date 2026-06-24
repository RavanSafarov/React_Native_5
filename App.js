import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RecipeListScreen from "./screens/RecipeListScreen";
import { NavigationContainer } from "@react-navigation/native";
import RecipeDetailScreen from "./screens/RecipeDetailScreen";
import CategoryRecipesScreen from "./screens/CategoryRecipesScreen";
import { Pressable, Text } from "react-native";
import { Recipes } from "./data/recipes";
import AboutUsScreen from "./screens/AboutUsScreen";
const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="ReciepList"
        screenOptions={{
          headerStyle: { backgroundColor: "#2023A" },
          headerTintColor: "#61DAFB",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="ReciepList"
          component={RecipeListScreen}
          options={({navigation}) => ({
            title: "What to cook",
            headerRight: () => {
              return (
                <Pressable
                  onPress={() => navigation.push("AboutUs")}
                >
                  <Text>About Us</Text>
                </Pressable>
              );
            }
          })}
        />
        <Stack.Screen
          name="ReciepDetail"
          component={RecipeDetailScreen}
          options={({ route, navigation }) => ({
            title: Recipes.find((item) => item.id === route.params.recipe)?.name,
            headerRight: () => {
              const r = Recipes[Math.floor(Math.random() * Recipes.length)];
              return (
                <Pressable
                  onPress={() => navigation.push("ReciepDetail", { recipe: r.id })}
                >
                  <Text>🎲Random recipe</Text>
                </Pressable>
              );
            },
          })}
        />
        <Stack.Screen
          name="CategoryRecipes"
          component={CategoryRecipesScreen}
          options={({ route, navigation }) => ({
            title: Recipes.find((item) => item.category === route.params.category)?.category
          })}
        />
        <Stack.Screen name="AboutUs" component={AboutUsScreen} options={() => ({ title: "About Us" })} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
