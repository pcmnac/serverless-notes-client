import { createContext, useContext } from 'react';

export const AppContext = createContext({
  isAuthenticated: false,
  userHasAuthenticated: () => {},
});

export function useAppContext() {
  return useContext(AppContext);
}
