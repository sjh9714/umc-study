import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type CardSize = "normal" | "large";
interface DisplayStore {
  cardSize: CardSize;
  setCardSize: (size: CardSize) => void;
}

// 선택: 카드 크기를 저장한다.
export const useDisplayStore = create<DisplayStore>()(
  persist(
    (set) => ({
      cardSize: "normal",
      setCardSize: (cardSize) => set({ cardSize }),
    }),
    {
      name: "umcine-display-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ cardSize: state.cardSize }),
      merge: (persisted, current) => ({
        ...current,
        cardSize:
          persisted &&
          typeof persisted === "object" &&
          "cardSize" in persisted &&
          persisted.cardSize === "large"
            ? "large"
            : "normal",
      }),
    },
  ),
);
