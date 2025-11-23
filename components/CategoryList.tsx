import { Category } from "@/types/type";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";


const CategoryList = ({category, isSelected, onPress}: {category: Category, isSelected: boolean, onPress : ()=> void}) => {
    return (
       
            <TouchableOpacity onPress= {onPress}>
                <View className={`${isSelected ? "bg-black" : "bg-white"} rounded-full border border-black mr-3`}>
                    <Text className={`${isSelected ? "text-white": "text-black"} text-center px-1`}>{category.nom}</Text>
                </View>
            </TouchableOpacity>
    )
}
export default CategoryList;