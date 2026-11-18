import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { MenuItem, NewMenuItem } from '../types';
import { makeId } from '../utils';

interface MenuContextValue {
  items: MenuItem[];
  addItem: (input: NewMenuItem) => MenuItem;
  updateItem: (id: string, input: NewMenuItem) => void;
  deleteItem: (id: string) => void;
  getItemById: (id: string) => MenuItem | undefined;
}

const MenuContext = createContext<MenuContextValue | undefined>(undefined);

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<MenuItem[]>([]);

  const addItem = useCallback((input: NewMenuItem): MenuItem => {
    const item: MenuItem = { ...input, id: makeId() };
    // Newest items first so the chef immediately sees what was just added.
    setItems((prev) => [item, ...prev]);
    return item;
  }, []);

  const updateItem = useCallback(
    (id: string, input: NewMenuItem) => {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...input } : item)),
      );
    },
    [],
  );

  const deleteItem = useCallback(
    (id: string) => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    },
    [],
  );

  const getItemById = useCallback(
    (id: string) => items.find((i) => i.id === id),
    [items],
  );

  const value = useMemo(
    () => ({ items, addItem, updateItem, deleteItem, getItemById }),
    [items, addItem, updateItem, deleteItem, getItemById],
  );

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

export function useMenu(): MenuContextValue {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenu must be used inside <MenuProvider>');
  return ctx;
}
