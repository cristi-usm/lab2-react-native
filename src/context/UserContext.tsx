import React, { createContext, useState, ReactNode } from 'react';

type UserStats = {
  [username: string]: string;
};

type UserContextType = {
  username: string;
  setUsername: (name: string) => void;
  stats: UserStats;
  saveUserResult: (result: string) => void;
};

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [username, setUsername] = useState('');
  const [stats, setStats] = useState<UserStats>({});

  const saveUserResult = (result: string) => {
    if (username.trim() !== '') {
      setStats(prev => ({ ...prev, [username]: result }));
    }
  };

  return (
    <UserContext.Provider value={{ username, setUsername, stats, saveUserResult }}>
      {children}
    </UserContext.Provider>
  );
};
