import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Book = {
  id: number;
  title: string;
  author: string;
  coverImage: string;
  genre: string;
  rating: number; // 1-5 stars
  year?: number;
  coverGradient?: string;
  isRead: boolean;
};

type BookState = {
  vault: Book[];
  addToVault: (book: Book) => void;
  removeFromVault: (id: number) => void;
  toggleRead: (id: number) => void;
  hasBook: (id: number) => boolean;
};

export const useBookStore = create<BookState>()(
  persist(
    (set, get) => ({
      vault: [],
      addToVault: (book) =>
        set((state) => {
          if (state.vault.some((b) => b.id === book.id)) return state;
          return { vault: [book, ...state.vault] };
        }),
      removeFromVault: (id) =>
        set((state) => ({
          vault: state.vault.filter((b) => b.id !== id),
        })),
      toggleRead: (id) =>
        set((state) => {
          return {
            vault: state.vault.map((book) =>
              book.id === id ? { ...book, isRead: !book.isRead } : book
            ),
          };
        }),
      hasBook: (id) => get().vault.some((b) => b.id === id),
    }),
    {
      name: "book-vault-storage",
    }
  )
);
