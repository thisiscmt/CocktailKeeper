import Axios from 'axios';

import { DataProvider } from '../enums/enums.js';
import * as Constants from '../constants/constants.js';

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

export const restoreCocktailData = async (provider, authHeader) => {
    const config = {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': authHeader
        },
        withCredentials: true
    };

    const response = await Axios.get(`${import.meta.env.VITE_API_URL}/cocktail/backup?provider=${provider}`, config);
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

export const getSampleRecipes = async () => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        }
    };

    const response = await Axios.get(`${import.meta.env.VITE_API_URL}/cocktail/samples`, config);
    const sampleRecipes = [...response.data.recipes];
    const currentRecipesJSON = localStorage.getItem(Constants.STORAGE_RECIPES);
    let newRecipes = [];
    let importCount = 0;

    if (currentRecipesJSON) {
        const currentRecipesData = JSON.parse(currentRecipesJSON);
        newRecipes = [...currentRecipesData.recipes];

        const currentRecipeMap = currentRecipesData.recipes.reduce((map, obj) => {
            map[obj.name.toLowerCase()] = obj;
            return map;
        }, {});

        response.data.recipes.forEach((recipe) => {
            const recipeName = recipe.name.toLowerCase();

            if (currentRecipeMap[recipeName]) {
                const index = sampleRecipes.findIndex((item) => item.name.toLowerCase() === recipeName);
                sampleRecipes.splice(index, 1);
            }
        });
    }

    if (sampleRecipes.length > 0) {
        sampleRecipes.forEach((recipe) => {
            newRecipes.push(recipe);
        });

        importCount = sampleRecipes.length;
    }

    localStorage.setItem(Constants.STORAGE_RECIPES, JSON.stringify({ recipes: newRecipes }));
    localStorage.setItem(Constants.STORAGE_LAST_CHANGE_TIMESTAMP, new Date().getTime().toString());

    const msgPart1 = importCount === 1 ? 'recipe was' : 'recipes were';
    const msgPart2 = (response.data.recipes.length - importCount) === 1 ? 'recipe was' : 'recipes were';
    let msg;

    if (importCount === response.data.recipes.length) {
        msg = `${importCount} sample ${msgPart1} added`;
    } else {
        msg = `${importCount} sample ${msgPart1} added, ${response.data.recipes.length - importCount} ${msgPart2} already found and skipped`;
    }

    return msg;
};

export const getLogData = async (page = 1, pageSize = 20, service, authHeader) => {
    const config = getRequestConfig();
    config.headers['Authorization'] = authHeader;

    config.params = {
        page,
        pageSize,
        service
    }

    const response = await Axios.get(`${import.meta.env.VITE_API_URL}/admin/log?`, config);

    return response.data.rows;
};

// TODO: Add the ability to log UI errors
// export const addLogEntry = (message, level, logData, authHeader) => {
//     const config = getRequestConfig();
//     config.headers['Authorization'] = authHeader;
//
//     Axios.post(`${import.meta.env.VITE_API_URL}/admin/log`, { message, level, logData }, config).catch((error) => {
//         console.log('Something went wrong while logging error information: %o', error.message);
//     });
// };

// export const logError = (error, authHeader) => {
//     if (error instanceof Error) {
//         addLogEntry(error.message, 'error', { stack: error.stack });
//     }
// };

export const clearLog = (authHeader) => {``
    const config = getRequestConfig();
    config.headers['Authorization'] = authHeader;

    return Axios.delete(`${import.meta.env.VITE_API_URL}/admin/log`, config);
};

const getRequestConfig = () => {
    const config = {
        withCredentials: true
    };
    const contentType = 'application/json';

    config.headers = {
        'Content-Type': contentType
    };

    return config;
};
