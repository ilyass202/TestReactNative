import { CategoriesData, CategoryFilter } from "@/types/type";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { FlatList } from "react-native-reanimated/lib/typescript/Animated";
import CategoryList from "./CategoryList";
import { Categorie } from "@/app/queries/queries";



const Categories = ({category}: {category: CategoryFilter})=>{

    const {data, loading, error} = useQuery<CategoriesData>(Categorie);
    return(
      loading ? (
        <ActivityIndicator size="large" color="black" />
      ) : (
        <View className="bg-white w-full gap-3 py-4">
          <FlatList
            data={data?.Categories || []}
            renderItem={({item}) => (<CategoryList category={item} isSelected={category.categoryId === item.id} onPress={() => category.selectCategory(item.id)}/>)}
            horizontal
            contentContainerStyle={{
              paddingHorizontal: 10,
              paddingVertical: 10
            }}
          />
        </View>
      )
    )
}
export default Categories;