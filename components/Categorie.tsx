import { Categorie } from "@/lib/queries";
import { CategoriesData, Category, CategoryFilter } from "@/types/type";
import { useQuery } from "@apollo/client/react";
import { useEffect } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import CategoryList from "./CategoryList";



const Categories = ({ category }: { category: CategoryFilter }) => {
  const { data, loading, error } = useQuery<CategoriesData>(Categorie);

  useEffect(() => {
    console.log('[Categories] loading=', loading, 'error=', error, 'data=', data);
  }, [loading, error, data]);
   const all = [
    {id: null, 
    nom: "Tout"},
    ...(data?.Categories || [])
    ]
  if (loading) return <ActivityIndicator size="large" color="black" />;
  if (error)
    return (
      <View className="bg-white w-full gap-3 py-4">
        <Text>Erreur lors du chargement des catégories</Text>
      </View>
    );
  
  return (
    <View className="bg-white w-full gap-3 py-4">
      <FlatList
        data={all}
        renderItem={({ item} : {item: Category}) => (
          <CategoryList
            category={item}
            isSelected={category.categoryId === item.id}
            onPress={() => category.selectCategory(item.id)}
          />
        )}
        horizontal
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingVertical: 10,
        }}
      />
    </View>
  );
};
export default Categories;