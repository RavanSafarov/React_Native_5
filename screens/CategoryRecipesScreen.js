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
export default function CategoryRecipesScreen({ route }) {
    const { width, height } = useWindowDimensions();
    const navigation = useNavigation();
    const numColums = width > height ? 3 : 2;
    const filteredRecipesByCategory = Recipes.filter(
        (item) =>
            item.category.toLowerCase() === route.params.category.toLowerCase()
    );
    return (
        <FlatList
            data={filteredRecipesByCategory}
            key={numColums}
            numColumns={numColums}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ padding: 6 }}
            ListEmptyComponent={<Text style={styles.empty}>Nothing</Text>}
            renderItem={({ item }) => (
                <PressableCard
                    onPress={() => { navigation.navigate('ReciepDetail', { recipe: item.id }) }}
                    style={{ flex: 1 / numColums, padding: 6 }}
                >
                    <RecipeCard recipe={item} />
                </PressableCard>
            )}
        />
    );
}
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
