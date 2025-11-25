
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTopTabs } from './TopTabsContext';

const routes = [
  { key: 'produits', title: 'Produits' },
  { key: 'marques', title: 'Marques' },
  { key: 'commercants', title: 'Commercants' },
  { key: 'services', title: 'Services' },
];

const TabsView = () => {
  const { selected, setSelected } = useTopTabs();

  return (
    <View style={{ backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e5e7eb', width: '100%' }}>
      <View style={{ flexDirection: 'row', width: '100%' }}>
        {routes.map((r) => {
          const active = selected === (r.key as any);
          return (
            <TouchableOpacity
              key={r.key}
              onPress={() => setSelected(r.key as any)}
              style={{ paddingVertical: 12, marginRight: 30, borderBottomWidth: active ? 2 : 0, borderBottomColor: active ? '#000' : 'transparent' }}
            >
              <Text style={{ color: active ? '#000' : '#9CA3AF', fontWeight: active ? '600' : '400' }}>{r.title}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default TabsView;
