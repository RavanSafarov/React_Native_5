import { Text, StyleSheet, View } from "react-native";

export default function AboutUsScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                Our application is a recipe browser that helps users discover,
                search, and explore delicious dishes from different categories.
                You can view recipe details, find similar recipes, and even get a
                random recipe for inspiration.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
        backgroundColor: "#fff",
    },
    text: {
        fontSize: 18,
        lineHeight: 28,
        color: "#333",
        textAlign: "center",
        fontWeight: "400",
    },
});