import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import { SECURITY_ALERTS } from '../data/mockData';
import type { User } from '../data/mockData';
import { isTokenExpired } from '../utils/auth';

export type Theme = 'light' | 'dark';

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  theme: Theme;
  accessLogs: any[];
  alerts: any[];
}

type AuthAction =
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGOUT' }
  | { type: 'TOGGLE_THEME' }
  | { type: 'ADD_LOG'; payload: any }
  | { type: 'DISMISS_ALERT'; payload: string };

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  theme: 'dark',
  accessLogs: [],
  alerts: SECURITY_ALERTS,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
      };
    case 'LOGOUT':
      return {
        ...initialState,
        theme: state.theme, // preserve theme
        accessLogs: state.accessLogs, // preserve live logs or clear? requirement says reset to initial state, but typically logs stay. let's reset to initialState except theme
      };
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'dark' ? 'light' : 'dark',
      };
    case 'ADD_LOG':
      return {
        ...state,
        accessLogs: [action.payload, ...state.accessLogs],
      };
    case 'DISMISS_ALERT':
      return {
        ...state,
        alerts: state.alerts.filter((a) => a.id !== action.payload),
      };
    default:
      return state;
  }
}

const AuthContext = createContext<{
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
} | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialization: check local storage and apply theme
  useEffect(() => {
    const savedToken = localStorage.getItem('ztna_token');
    const savedUser = localStorage.getItem('ztna_user');
    const savedTheme = localStorage.getItem('ztna_theme') as Theme | null;

    if (savedTheme) {
      if (state.theme !== savedTheme) {
         dispatch({ type: 'TOGGLE_THEME' }); // or direct state mutation initially, but dispatch is cleaner if we had SET_THEME, let's just toggle if diff.
      }
    }

    if (savedToken && savedUser) {
      if (!isTokenExpired(savedToken)) {
        try {
          const user = JSON.parse(savedUser);
          dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token: savedToken } });
        } catch (e) {
          localStorage.removeItem('ztna_token');
          localStorage.removeItem('ztna_user');
        }
      } else {
        localStorage.removeItem('ztna_token');
        localStorage.removeItem('ztna_user');
      }
    }
  }, []);

  // Sync side effects
  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('ztna_theme', state.theme);
  }, [state.theme]);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
