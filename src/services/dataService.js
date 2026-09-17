import Axios from 'axios';
import {DataProvider} from '../enums/enums.js';

export const getBackupMetadata = async (provider) => {
    const config = {
        headers: {
            'Content-Type': 'application/json',
        },
        params: {
            provider
        }
    };

    const response =  await Axios.get(`${import.meta.env.VITE_API_URL}/cocktail/backup/meta`, config);
    return response.data;
};

export const backupCocktailData = async (provider, cocktailData, authHeader) => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        }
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
        }
    };

    const response = await Axios.get(`${import.meta.env.VITE_API_URL}/cocktail/backup?provider=server`, config);
    return response.data;
};

export const getGoogleAccessToken = async (code) => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        }
    };

    await Axios.post(`${import.meta.env.VITE_API_URL}/auth/google/token`, { code }, config);
};
