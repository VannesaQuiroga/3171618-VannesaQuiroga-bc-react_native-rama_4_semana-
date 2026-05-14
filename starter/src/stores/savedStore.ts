// src/stores/savedStore.ts
// Store Zustand para gestionar los incidentes bajo monitoreo prioritario.

import { create } from 'zustand';
import type { Item } from '../types';

// ============================================================
// INTERFACE DEL STORE
// ============================================================
interface SavedStore {
  // Lista de incidentes marcados para seguimiento
  items: Item[];

  // Agrega un incidente al monitoreo (evita duplicados)
  addItem: (item: Item) => void;

  // Elimina un incidente del monitoreo por su ID
  removeItem: (id: string) => void;

  // Vacía la lista de seguimiento por completo
  clearAll: () => void;

  // Helper: verifica si un incidente específico ya está siendo monitoreado
  isItemSaved: (id: string) => boolean;
}

// ============================================================
// CREAR EL STORE
// ============================================================
export const useSavedStore = create<SavedStore>((set, get) => ({
  items: [],

  addItem: (item) => {
    // Verificamos si el incidente ya está en la lista usando get()
    const alreadySaved = get().items.some((i) => i.id === item.id);
    
    // Si no está guardado, lo agregamos al estado
    if (!alreadySaved) {
      set((state) => ({
        items: [...state.items, item],
      }));
    }
  },

  removeItem: (id) => {
    // Filtramos la lista para quitar el incidente con el ID proporcionado
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    }));
  },

  clearAll: () => {
    // Reiniciamos el arreglo de items a vacío
    set({ items: [] });
  },

  isItemSaved: (id) => {
    // Retornamos un booleano indicando si el ID existe en el estado actual
    return get().items.some((i) => i.id === id);
  },
}));