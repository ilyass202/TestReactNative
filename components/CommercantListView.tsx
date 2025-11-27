import { Get_COMMERCANTS } from '@/lib/queries';
import { CategoryFilter, Commercant as CommercantType, CommercantsData } from '@/types/type';
import { useQuery } from '@apollo/client/react';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import Categories from './Categorie';
import CommercantCard from './CommercantCard';

const CommercantListView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const variables =
    selectedCategory != null
      ? { where: { categorie_id: { _eq: selectedCategory } } }
      : {};

  const { data, loading, error, refetch } = useQuery<CommercantsData>(Get_COMMERCANTS, { variables });

  const category: CategoryFilter = {
    categoryId: selectedCategory,
    selectCategory: setSelectedCategory,
  };

  useEffect(() => {
    console.log('[CommercantListView] loading=', loading, 'error=', error, 'data=', data);
  }, [loading, error, data]);

  if (loading)
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color="black" />
      </View>
    );

  if (error)
    return (
      <View className="flex-1 justify-center items-center">
        <Text>Erreur lors du chargement des commerçants</Text>
        <Text>{String(error)}</Text>
      </View>
    );

  return (
    <View className="bg-white flex-1">
      <View className="bg-gray mt-[23px] gap-4">
        <Categories category={category} />
      </View>

      <FlatList
        data={(data?.Commercants || []) as CommercantType[]}
        renderItem={({ item }) => <CommercantCard commercant={item} refetch={refetch} />}
        contentContainerStyle={{ padding: 5, marginBottom: 10 }}
        keyExtractor={(item) => String(item.id)}
        onRefresh={refetch}
        refreshing={loading}
      />
    </View>
  );
};

export default CommercantListView;
