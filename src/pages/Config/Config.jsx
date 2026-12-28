import React, { useContext, useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { FormControl, FormControlLabel, TextField, Button, Box, Radio, RadioGroup, Typography, Card, CardContent } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import Cookies from 'js-cookie';
import { filesize } from 'filesize';
import * as UUID from 'uuid';

import LoadingOverlay from '../../components/LoadingOverlay/LoadingOverlay';
import { MainContext } from '../../contexts/mainContext.js';
import { AlertSeverity, DataProvider } from '../../enums/enums';
import { Colors } from '../../services/themeService';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import * as Constants from '../../constants/constants';
import * as DataService from '../../services/dataService';
import * as RecipeService from '../../services/recipeService';
import * as SharedService from '../../services/sharedService';

const useStyles = makeStyles()((theme) => ({
    mainContainer: {
        backgroundColor: Colors.backgroundGray,
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        paddingBottom: '16px',
        paddingTop: '16px',
        textAlign: 'center'
    },

    card: {
        marginLeft: '10px',
        marginRight: '10px',

        '& .MuiCardContent-root': {
            padding: '12px 8px'
        },

        '& .MuiCardContent-root:last-child': {
            paddingBottom: '16px'
        }
    },

    section: {
        marginTop: '16px'
    },

    recipeCountSection: {
        '& p': {
            display: 'inline-block',
        }
    },

    infoSection: {
        marginTop: '16px',

        '& p': {
            display: 'inline-block',

            [theme.breakpoints.down(450)]: {
                display: 'block'
            }
        }
    },

    infoLabel: {
        fontWeight: 500
    },

    infoField: {
        '& span': {
            marginLeft: '8px',

            [theme.breakpoints.down(450)]: {
                marginLeft: 0
            }
        }
    },

    recipeField: {
        '& span': {
            marginLeft: '8px',
        }
    },

    radioButtonSection: {
        marginTop: '10px'
    },

    textFieldLabelRoot: {
        marginLeft: '8px',
        marginRight: '8px'
    },

    textFieldLabel: {
        fontSize: '14px',
        fontWeight: 500,
        marginRight: '12px',
        minWidth: '80px',
        textAlign: 'right'
    },

    providerGroup: {
        '& .MuiFormControlLabel-label': {
            fontSize: '14px',
            textAlign: 'left',

            [theme.breakpoints.down(395)]: {
                fontSize: '13px',
            }
        }
    },

    providerLabel: {
        minWidth: '110px'
    },

    metadataContainer: {
        display: 'flex',
        flexDirection: 'column',

        [theme.breakpoints.down(450)]: {
            rowGap: '6px'
        }
    }
}));

const Config = (props) => {
    const { classes, cx } = useStyles(props);
    const [ , dispatch ] = useContext(MainContext);
    const [ userName, setUserName ] = useState(localStorage.getItem(Constants.STORAGE_USER_NAME) ? localStorage.getItem(Constants.STORAGE_USER_NAME) : '');
    const [ password, setPassword ] = useState(localStorage.getItem(Constants.STORAGE_PASSWORD) ? '********' : '');
    const [ passwordChanged, setPasswordChanged ] = useState(false);
    const [ dataProvider, setDataProvider ] = useState(localStorage.getItem(Constants.STORAGE_DATA_PROVIDER)
        ? localStorage.getItem(Constants.STORAGE_DATA_PROVIDER)
        : DataProvider.GoogleDrive);
    const [ backupMetadata, setBackupMetadata ] = useState({
        [DataProvider.Server]: undefined,
        [DataProvider.GoogleDrive]: undefined
    });
    const [ loading, setLoading ] = useState(true);
    const [ samplesLoading, setSamplesLoading ] = useState(false);
    const [ searchParams, setSearchParams ] = useSearchParams();
    const hasAuthStateCookie = !!Cookies.get(Constants.AUTH_STATE);

    useDocumentTitle('Config - Cocktail Keeper');

    useEffect(() => {
        const getBackupMetadata = async () => {
            try {
                setLoading(true);
                const response = await DataService.getBackupMetadata(dataProvider, getAuthHeader());

                setBackupMetadata({ ...backupMetadata, [dataProvider]: response });
            } catch (error) {
                setBackupMetadata({...backupMetadata, [dataProvider]: undefined });
            } finally {
                setLoading(false);
            }
        };

        if (!backupMetadata[dataProvider] || (dataProvider === DataProvider.Server &&
                !localStorage.getItem(Constants.STORAGE_USER_NAME) &&
                !localStorage.getItem(Constants.STORAGE_PASSWORD))) {
            const hasAuth = searchParams.get('hasAuth');

            if (hasAuth !== null) {
                searchParams.delete('hasAuth');
                setSearchParams(searchParams)

                if (hasAuth === 'false') {
                    dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: 'Error authenticating Google account, please retry', severity: AlertSeverity.Error} });
                    return;
                }
            }

            dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: ''} });
            getBackupMetadata();
        } else {
            setLoading(false);
        }
    }, [dataProvider]);

    const getAuthHeader = () => {
        const passwordToUse = passwordChanged ? password : localStorage.getItem(Constants.STORAGE_PASSWORD);
        return 'Basic ' + window.btoa(userName + ':' + passwordToUse);
    };

    const handleChangeDataProvider = (event) => {
        localStorage.setItem(Constants.STORAGE_DATA_PROVIDER, event.target.value);
        setDataProvider(event.target.value);
    };

    const handleChangeUserName = (event) => {
        setUserName(event.target.value);
    };

    const handleChangePassword = (event) => {
        setPassword(event.target.value);
        setPasswordChanged(true);
    };

    const handleGoogleLogin = () => {
        const state = UUID.v4();
        localStorage.setItem(Constants.AUTH_STATE, state);

        window.location.href = `${import.meta.env.VITE_API_URL}/auth/google/?state=${state}`;
    };

    const handleGoogleLogout = async () => {
        try {
            await DataService.logOutOfGoogle();
            Cookies.remove(Constants.AUTH_STATE);

            setBackupMetadata({...backupMetadata, [DataProvider.GoogleDrive]: undefined });
        } catch (error) {
            dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: SharedService.getErrorMessage(error), severity: AlertSeverity.Error} });
        }
    };

    const handleSaveServerCredentials = () => {
        localStorage.setItem(Constants.STORAGE_USER_NAME, userName);

        if (passwordChanged) {
            localStorage.setItem(Constants.STORAGE_PASSWORD, password);
        }

        dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: 'Credentials saved', severity: AlertSeverity.Success} });
    };

    const handleBackupCocktailData = async () => {
        const recipeData = RecipeService.getRecipeData();

        dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: ''} });

        switch (dataProvider) {
            case DataProvider.Server:
            {
                if (userName && password) {

                    try {
                        setLoading(true);
                        const response = await DataService.backupCocktailData(dataProvider, recipeData, getAuthHeader());

                        setBackupMetadata({ ...backupMetadata, [dataProvider]: response });
                        localStorage.setItem(Constants.STORAGE_USER_NAME, userName);

                        if (passwordChanged) {
                            localStorage.setItem(Constants.STORAGE_PASSWORD, password);
                        }

                        dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: 'Cocktail data backed up successfully', severity: AlertSeverity.Success} });
                    } catch (error) {
                        dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: SharedService.getErrorMessage(error), severity: AlertSeverity.Error} });
                    } finally {
                        setLoading(false);
                    }
                }
                else {
                    dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: 'You must provide a user name and password', severity: AlertSeverity.Warning} });
                }

                break;
            }
            case DataProvider.GoogleDrive:
            {
                setLoading(true);

                try {
                    const response = await DataService.backupCocktailData(dataProvider, recipeData);
                    setBackupMetadata({ ...backupMetadata, [dataProvider]: response });
                } catch (error) {
                    dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: SharedService.getErrorMessage(error), severity: AlertSeverity.Error} });
                } finally {
                    setLoading(false);
                }

                break;
            }
        }
    };

    const handleRestoreCocktailData = async () => {
        dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: ''} });

        switch (dataProvider) {
            case DataProvider.Server: {
                if (userName && password) {
                    try {
                        setLoading(true);

                        const recipeData = await DataService.restoreCocktailData(dataProvider, getAuthHeader());
                        RecipeService.setRecipeData(recipeData);
                        localStorage.setItem(Constants.STORAGE_USER_NAME, userName);

                        if (passwordChanged) {
                            localStorage.setItem(Constants.STORAGE_PASSWORD, password);
                        }

                        dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: 'Cocktail data restored successfully', severity: AlertSeverity.Success} });
                    } catch (error) {
                        dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: SharedService.getErrorMessage(error), severity: AlertSeverity.Error} });
                    } finally {
                        setLoading(false);
                    }
                } else {
                    dispatch({ type: 'SET_BANNER_MESSAGE',
                        payload: {message: 'You must provide a user name and password', severity: AlertSeverity.Warning}
                    });
                }

                break;
            }
            case DataProvider.GoogleDrive: {
                setLoading(true);

                try {
                    const recipeData = await DataService.restoreCocktailData(dataProvider);
                    RecipeService.setRecipeData(recipeData);

                    dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: 'Cocktail data restored successfully', severity: AlertSeverity.Success} });
                } catch (error) {
                    dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: SharedService.getErrorMessage(error), severity: AlertSeverity.Error} });
                } finally {
                    setLoading(false);
                }

                break;
            }
        }
    };

    const handleLoadSampleRecipes = async () => {
        try {
            setSamplesLoading(true);
            const result = await DataService.getSampleRecipes();

            dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: result, severity: AlertSeverity.Success} });
        } catch (error) {
            dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: 'Error loading sample recipes, please retry', severity: AlertSeverity.Error} });
        } finally {
            setSamplesLoading(false);
        }
    };

    const recipeCount = RecipeService.getRecipeCount();
    const lastChangeTimestamp = SharedService.formatTimestamp(localStorage.getItem(Constants.STORAGE_LAST_CHANGE_TIMESTAMP));

    return (
        <Box className={`loadable-container ${cx(classes.mainContainer)}`}>
            <LoadingOverlay open={loading || samplesLoading} />

            <Card className={cx(classes.card)}>
                <CardContent>
                    <Box className={cx(classes.recipeCountSection)}>
                        <Typography variant='body2' className={cx(classes.infoLabel)}>Recipes:</Typography>
                        <Typography variant='body2' className={cx(classes.recipeField)}><span>{recipeCount}</span></Typography>
                    </Box>

                    {
                        lastChangeTimestamp &&
                        <Box className={cx(classes.infoSection)}>
                            <Typography variant='body2' className={cx(classes.infoLabel)}>Data last changed:</Typography>
                            <Typography variant='body2' className={cx(classes.infoField)}><span>{lastChangeTimestamp}</span></Typography>
                        </Box>
                    }
                </CardContent>
            </Card>

            <Card className={`${cx(classes.card)} ${cx(classes.section)}`}>
                <CardContent>
                    <Box>
                        <FormControl>
                            <FormControlLabel
                                classes={{ root: cx(classes.textFieldLabelRoot), label: `${cx(classes.textFieldLabel)} ${cx(classes.providerLabel)}` }}
                                labelPlacement='start'
                                label='Backup provider:'
                                control={
                                    <RadioGroup row={true} name='Provider' value={dataProvider} className={cx(classes.providerGroup)} onChange={handleChangeDataProvider}>
                                        <FormControlLabel
                                            value={DataProvider.GoogleDrive}
                                            label='Google Drive'
                                            control={<Radio color='primary' />}
                                        />
                                        <FormControlLabel
                                            value={DataProvider.Server}
                                            label='Cocktail Keeper Server'
                                            control={<Radio color='primary' />}
                                        />
                                    </RadioGroup>
                                }
                            />
                        </FormControl>
                    </Box>

                    {
                        dataProvider === DataProvider.Server && !loading &&
                        <>
                            <Box className={cx(classes.section)}>
                                <FormControl>
                                    <FormControlLabel
                                        classes={{ root: cx(classes.textFieldLabelRoot), label: cx(classes.textFieldLabel) }}
                                        labelPlacement='start'
                                        label='User name:'
                                        control={
                                            <TextField
                                                id='UserName'
                                                type='email'
                                                autoComplete='email username'
                                                margin='none'
                                                variant='outlined'
                                                name='userName'
                                                value={userName}
                                                size='small'
                                                fullWidth={true}
                                                autoCorrect='off'
                                                inputProps={{ maxLength: 50 }}
                                                onChange={handleChangeUserName}
                                            />
                                        }
                                    />
                                </FormControl>
                            </Box>

                            <Box className={cx(classes.section)}>
                                <FormControl>
                                    <FormControlLabel
                                        classes={{ root: cx(classes.textFieldLabelRoot), label: cx(classes.textFieldLabel) }}
                                        labelPlacement='start'
                                        label='Password:'
                                        control={
                                            <TextField
                                                id='Password'
                                                type='password'
                                                autoComplete='current-password'
                                                margin='none'
                                                variant='outlined'
                                                name='password'
                                                value={password}
                                                size='small'
                                                fullWidth={true}
                                                autoCorrect='off'
                                                inputProps={{ maxLength: 50 }}
                                                onChange={handleChangePassword}
                                            />
                                        }
                                    />
                                </FormControl>
                            </Box>
                        </>
                    }

                    {
                        !loading &&
                        <>
                            {
                                (dataProvider === DataProvider.Server || (dataProvider === DataProvider.GoogleDrive && hasAuthStateCookie)) &&
                                <>
                                    {
                                        <>
                                            {
                                                backupMetadata[dataProvider]
                                                    ?
                                                    <Box className={cx(classes.infoSection)}>
                                                        <Box className={cx(classes.metadataContainer)}>
                                                            <Box>
                                                                <Typography variant="body2" className={cx(classes.infoLabel)}>Backup file:</Typography>
                                                                <Typography variant="body2" className={cx(classes.infoField)}><span>{backupMetadata[dataProvider].name}</span></Typography>
                                                            </Box>
                                                            <Box>
                                                                <Typography variant="body2" className={cx(classes.infoLabel)}>Last updated:</Typography>
                                                                <Typography variant="body2" className={cx(classes.infoField)}><span>{SharedService.formatTimestamp(backupMetadata[dataProvider].modifiedTime)}</span></Typography>
                                                            </Box>
                                                            <Box>
                                                                <Typography variant="body2" className={cx(classes.infoLabel)}>Size:</Typography>
                                                                <Typography variant="body2" className={cx(classes.infoField)}>
                                                                    <span>{filesize(backupMetadata[dataProvider].size, { base: 2, standard: 'iec', round: 1 }).toString().replace('i', '')}</span>
                                                                </Typography>
                                                            </Box>
                                                        </Box>
                                                    </Box>
                                                    :
                                                    <Box className={cx(classes.infoSection)}>
                                                        <Typography variant="body2">No backup found.</Typography>
                                                    </Box>
                                            }

                                            {
                                                dataProvider === DataProvider.GoogleDrive && hasAuthStateCookie &&
                                                <Box className={cx(classes.section)}>
                                                    <Button variant='outlined' color='secondary' size='small' onClick={handleGoogleLogout}>
                                                        Log out
                                                    </Button>
                                                </Box>
                                            }

                                            {
                                                dataProvider === DataProvider.Server &&
                                                <Box className={cx(classes.section)}>
                                                    <Button variant='outlined' color='secondary' size='small' onClick={handleSaveServerCredentials}>
                                                        Save Credentials
                                                    </Button>
                                                </Box>
                                            }
                                        </>
                                    }
                                </>
                            }

                            {
                                dataProvider === DataProvider.GoogleDrive && !hasAuthStateCookie &&
                                <Box className={cx(classes.section)}>
                                    <button className="gsi-material-button" onClick={handleGoogleLogin}>
                                        <div className="gsi-material-button-state"></div>
                                        <div className="gsi-material-button-content-wrapper">
                                            <div className="gsi-material-button-icon">
                                                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" xmlnsXlink="http://www.w3.org/1999/xlink" style={{ display: "block" }}>
                                                    <path fill="#EA4335"
                                                          d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                                                    <path fill="#4285F4"
                                                          d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                                                    <path fill="#FBBC05"
                                                          d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                                                    <path fill="#34A853"
                                                          d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                                                    <path fill="none" d="M0 0h48v48H0z"></path>
                                                </svg>
                                            </div>
                                            <span className="gsi-material-button-contents">Sign in with Google</span>
                                            <span style={{ display: "none" }}>Sign in with Google</span>
                                        </div>
                                    </button>
                                </Box>
                            }
                        </>
                    }
                </CardContent>
            </Card>

            {
                (dataProvider === DataProvider.Server || (dataProvider === DataProvider.GoogleDrive && hasAuthStateCookie)) && !loading &&
                <>
                    <Box className={cx(classes.section)}>
                        <Button variant='outlined' color='primary' size='small' onClick={handleBackupCocktailData}
                                disabled={userName === Constants.DEMO_USER_NAME && !window.location.href.startsWith('http://localhost')}
                        >
                            Backup
                        </Button>
                    </Box>

                    <Box className={cx(classes.section)}>
                        <Button variant='outlined' color='primary' size='small' onClick={handleRestoreCocktailData}>
                            Restore
                        </Button>
                    </Box>
                </>
            }

            <Box className={cx(classes.section)}>
                <Button onClick={handleLoadSampleRecipes} variant='outlined' color='secondary' size='small' title='Add sample recipes, any duplicate names will be skipped'>Add Samples</Button>
            </Box>
        </Box>
    );
}

export default Config;
