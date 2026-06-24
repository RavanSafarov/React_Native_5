
import {View, Text, Image, StyleSheet, Platform} from 'react-native'

const RecipeCard = ({recipe})=>{
    return(
        <View style={styles.card}>
            <Image source={{uri: recipe.thumb}} style={styles.image}/>
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={1}>{recipe.name}</Text>
                <Text style={styles.category}>{recipe.category}</Text>
                <Text style={styles.area}>{recipe.area}</Text>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    card:{
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
        ...Platform.select({
            ios: {shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.12, shadowRadius: 5},
            android: {elevation: 3}
        })
    },
    image:{
        width: '100%',
        aspectRatio: 1,
    },
    info:{
        position: 'static',
        padding: 10
    },
    title: {fontSize: 15, fontWeight: 'bold', color: '#1e293b'},
    category: {fontSize: 12, color: '#64748b', marginTop: 2},
    area: {fontSize: 12, color: 'white', top: 10,padding: 5, marginTop: 2, backgroundColor: 'green', borderRadius: 20, textAlign: 'center', position: 'absolute'}
})
export default RecipeCard
