
import Commerces from '@/app/(tabs)/Commerces';
import Marks from '@/app/(tabs)/Marks';
import Services from '@/app/(tabs)/Service';
import Wishlist from '@/app/(tabs)/wishlist';
import React, { useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';

const TabsView = () => {
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(2);
  const [routes] = useState([
    { key: 'produits', title: 'Produits' },
    { key: 'marques', title: 'Marques' },
    { key: 'commercants', title: 'Commercants' },
    { key: 'services', title: 'Services' },
  ]);

  const renderScene = SceneMap({
    produits: Wishlist,    
    marques: Marks,         
    commercants: Commerces,   
    services: Services,       
  });

  const renderTabBar = (props: any) => (
    <TabBar
      {...props}
      style={{
        backgroundColor: '#FFFFFF',
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: '#dadde4ff',
      }}
      indicatorStyle={{
        backgroundColor: '#000000',
        height: 2,
      }}
      activeColor="#000000"
      inactiveColor="#9CA3AF"
      labelStyle={{
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'none',
      }}
      tabStyle={{
        width: 'auto',
      }}
      scrollEnabled={false}
    />
  );

  return (
    <TabView
      navigationState={{ index, routes }}
      renderScene={renderScene}
      renderTabBar={renderTabBar}
      onIndexChange={setIndex}
      initialLayout={{ width: layout.width }}
    />
  );
};

export default TabsView;
