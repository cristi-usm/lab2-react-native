// types/index.ts

// 🔹 Obiectul de bază (din items.json)
export type Item = {
  id: string;
  name: string;
  description: string;
  image: string; // cale relativă sau numele fișierului
};

// 🔹 Istoric de meciuri individuale (pentru analize ulterioare)
export type MatchHistory = {
  leftId: string;
  rightId: string;
  choiceId: string;
};

// 🔹 Item cu scor, folosit în clasament (results.tsx / stats.tsx)
export type RankedItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  score: number;
};

// 🔹 Rezultatul complet salvat în AsyncStorage (stats.tsx)
export type SavedResult = {
  user: string;
  winnerId: string;
  winnerName: string;
  ranking: RankedItem[];
  history?: MatchHistory[];
  savedAt: string;
};

// 🔹 Context principal (AppContext)
export type AppContextValue = {
  userName: string | null;
  setUserName: (name: string | null) => void;
  resetUser: () => Promise<void>;
  isHydrating: boolean;
};
