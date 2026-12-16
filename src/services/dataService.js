import Axios from 'axios';
import {DataProvider} from '../enums/enums.js';

export const backupCocktailData = async (provider, cocktailData, authHeader) => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        },
        withCredentials: true
    };

    const data = {
        provider,
        data: cocktailData,
        timestamp: new Date().getTime()
    };

    if (provider === DataProvider.Server) {
        config.headers['Authorization'] = authHeader;
    }

    const response = await Axios.post(`${import.meta.env.VITE_API_URL}/cocktail/backup`, data, config);
    return response.data;
};

export const restoreCocktailData = async (authHeader) => {
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': authHeader
        },
        withCredentials: true
    };

    const response = await Axios.get(`${import.meta.env.VITE_API_URL}/cocktail/backup?provider=server`, config);
    return response.data;
};

export const getBackupMetadata = async (provider, authHeader) => {
    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
        params: {
            provider
        },
        withCredentials: true
    };

    if (provider === DataProvider.Server) {
        config.headers['Authorization'] = authHeader;
    }

    const response =  await Axios.get(`${import.meta.env.VITE_API_URL}/cocktail/backup/meta`, config);
    return response.data;
};

export const getGoogleAccessToken = async (code, state) => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        },
        withCredentials: true
    };

    await Axios.post(`${import.meta.env.VITE_API_URL}/auth/google/token`, { code, state }, config);
};

export const logOutOfGoogle = async () => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        },
        withCredentials: true
    };

    await Axios.post(`${import.meta.env.VITE_API_URL}/auth/google/logout`, undefined, config);
};
