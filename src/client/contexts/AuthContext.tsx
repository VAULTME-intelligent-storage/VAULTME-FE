import { createContext } from 'react';
import { User } from '../../shared/types';

interface AuthContextType {
    user: Omit<User, 'password'> | null;
    token: string | null;
    login: (token: string, user: Omit<User, 'password'>) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
    user: null,
    token: null,
    login: () => { },
    logout: () => { }
});
