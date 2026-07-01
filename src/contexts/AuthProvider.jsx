import React, { useState, useEffect, useContext } from 'react';
import { makeStyles } from 'tss-react/mui';

import { initGAPIClient, initGIS, signInWithConsent as gisSignIn, signOut as gisSignOut } from '../services/googleAPIService.js';
import { MainContext } from './mainContext.js';
import { AuthContext } from './AuthContext.js';
import { DataProvider } from '../enums/enums.js';
import * as Constants from '../constants/constants.js';

const useStyles = makeStyles()(() => ({
    initMessageContainer: {
        padding: '20px',
        textAlign: 'center'
    },

    initMessagePrimary: {
        fontSize: '20px'
    },

    initMessageSecondary: {
        color: '#666',
        fontSize: '16px',
        marginTop: '10px'
    }
}));

export const AuthProvider = ({ children }) => {
    const { classes, cx } = useStyles();
	const [isSignedIn, setIsSignedIn] = useState(false);
	const [isInitialized, setIsInitialized] = useState(false);
	const [error, setError] = useState(null);
    const [ , dispatch ] = useContext(MainContext);

	useEffect(() => {
		const waitForGoogleLibraries = () => {
			return new Promise((resolve, reject) => {
				let attempts = 0;
				const maxAttempts = 50; // Wait up to 5 seconds

				const checkLibraries = () => {
					attempts++;

					// Check if both gapi and google.accounts are available
					if (typeof gapi !== 'undefined' && typeof google !== 'undefined' && google.accounts) {
						resolve();
					} else if (attempts >= maxAttempts) {
						reject(new Error('Google libraries failed to load. Please check your internet connection and refresh the page.'));
					} else {
						setTimeout(checkLibraries, 100);
					}
				}

				checkLibraries();
			})
		};

		const initializeGoogleLibraries = async () => {
			try {
				await waitForGoogleLibraries();

				// Initialize the GAPI client (for Drive API calls)
				await new Promise(resolve => gapi.load('client', resolve));
				await initGAPIClient();

				// Initialize the GIS client (for Login/Auth). We pass a callback that runs whenever a user successfully logs in.
				initGIS(tokenResponse => {
					if (tokenResponse && tokenResponse.access_token) {
						// Hand the token from GIS over to GAPI so calls to the Drive API can succeed.
						gapi.client.setToken({ access_token: tokenResponse.access_token });
						setIsSignedIn(true);
					}
				})

				setIsInitialized(true);
				setError(null);
			} catch (error) {
				console.log('Error initializing Google libraries:', error);

				const errorMessage = error instanceof Error ? error.message : 'Failed to initialize Google Services. Please refresh the page and try again.';
				setError(errorMessage);
				setIsInitialized(false);
			}
		}

        if (localStorage.getItem(Constants.STORAGE_DATA_PROVIDER) === DataProvider.GoogleDrive) {
            initializeGoogleLibraries();
        }
	}, []);

	const signIn = () => {
		gisSignIn();
	};

	const signOut = () => {
		gapi.client.setToken(null);
		setIsSignedIn(false);
		gisSignOut();
	};

	if (error) {
        dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: error.message} });
        console.log('Error with authentication: %o', error);
	}

	return <AuthContext.Provider value={{ isSignedIn, signIn, signOut }}>{children}</AuthContext.Provider>;
}
