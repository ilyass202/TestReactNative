import { Category } from "@/types/type";
import { Text, TouchableOpacity, View } from "react-native";


const CategoryList = ({category, isSelected, onPress}: {category: Category, isSelected: boolean, onPress : ()=> void}) => {
    return (
       
            <TouchableOpacity onPress= {onPress}>
                <View className={`${isSelected ? "bg-black" : "bg-white"} rounded-full border border-black mr-3`}>
                    <Text className={`${isSelected ? "text-white": "text-black"} text-center text-xl px-1 mt-3 mb-3 px-3`}>{category.nom}</Text>
                </View>
            </TouchableOpacity>
    )
}
export default CategoryList;