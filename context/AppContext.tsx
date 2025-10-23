
import React, { createContext, useContext, useEffect, useMemo, useState ,useCallback} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { AppContextValue } from "../types";



const AppContext = createContext<AppContextValue | undefined>(undefined);

const USER_KEY = "userName";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userName, setUserNameState] = useState<string | null>(null);
  const [isHydrating, setIsHydrating] = useState(true);


  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(USER_KEY);
        if (saved) setUserNameState(saved);
      } catch {

      } finally {
        setIsHydrating(false);
      }
    })();
  }, []);


  const setUserName = (name: string | null) => {
    setUserNameState(name);

    if (name && name.trim().length > 0) {
      AsyncStorage.setItem(USER_KEY, name.trim()).catch(() => {});
    } else {
      AsyncStorage.removeItem(USER_KEY).catch(() => {});
    }
  };


const resetUser = useCallback(async () => {
  try {
    const current = userName?.trim();
    await AsyncStorage.removeItem(USER_KEY);
    if (current) {
      await AsyncStorage.removeItem(`results:${current}`);
    }
  } finally {
    setUserNameState(null);
  }
}, [userName]);


const value = useMemo<AppContextValue>(
  () => ({ userName, setUserName, resetUser, isHydrating }),
  [userName, isHydrating, resetUser]
);


  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return ctx;
}
