import { createContext } from 'react'

export const initialState = {
	isSignedIn: false,
	signIn: () => {},
	signOut: () => {}
};

export const AuthContext = createContext(initialState);
