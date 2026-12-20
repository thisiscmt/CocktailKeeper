import { createContext } from 'react';

export const initialState = {
    bannerMessage: '',
    bannerSeverity: ''
};

export const MainContext = createContext(initialState);
