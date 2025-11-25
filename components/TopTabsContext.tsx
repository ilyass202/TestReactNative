import React, { createContext, useContext, useState } from 'react';

type TopTabKey = 'produits' | 'marques' | 'commercants' | 'services';

type TopTabsContextValue = {
  selected: TopTabKey;
  setSelected: (k: TopTabKey) => void;
};

const TopTabsContext = createContext<TopTabsContextValue | undefined>(undefined);

export const TopTabsProvider = ({ children }: { children: React.ReactNode }) => {
  const [selected, setSelected] = useState<TopTabKey>('commercants');
  return (
    <TopTabsContext.Provider value={{ selected, setSelected }}>
      {children}
    </TopTabsContext.Provider>
  );
};

export const useTopTabs = () => {
  const ctx = useContext(TopTabsContext);
  if (!ctx) throw new Error('useTopTabs must be used within TopTabsProvider');
  return ctx;
};

export type { TopTabKey };

