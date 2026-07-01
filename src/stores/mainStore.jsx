import React, { useReducer } from 'react';

import { MainContext, initialState } from '../contexts/mainContext.js';
import Reducer from './mainReducer'

const Store = ({children}) => {
    const [state, dispatch] = useReducer(Reducer, initialState, undefined);

    return (
        <MainContext.Provider value={[state, dispatch]}>
            {children}
        </MainContext.Provider>
    )
};

export default Store;
