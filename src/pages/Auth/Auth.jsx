import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { Box } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

import LoadingOverlay from '../../components/LoadingOverlay/LoadingOverlay.jsx';
import * as Constants from '../../constants/constants';
import * as DataService from '../../services/dataService';

const useStyles = makeStyles()((theme) => ({
    mainContainer: {
        height: '100vh'
    }
}));

const Auth = (props) => {
    const { classes, cx } = useStyles(props);
    const navigate = useNavigate();
    const [ searchParams, ] = useSearchParams();
    const code = searchParams.get('code');
    const state = searchParams.get('state');

    useEffect(() => {
        const getAccessToken = async () => {
            if (code && state) {
                if (state !== sessionStorage.getItem(Constants.STORAGE_AUTH_STATE)) {
                    sessionStorage.removeItem(Constants.STORAGE_AUTH_STATE);

                    navigate('/config/?hasAuth=false');
                } else {
                    await DataService.getGoogleAccessToken(code);
                    sessionStorage.removeItem(Constants.STORAGE_AUTH_STATE);

                    navigate('/config/?hasAuth=true');
                }
            } else {
                navigate('/config');
            }
        };

        getAccessToken();
    });

    return (
        <Box className={`loadable-container ${cx(classes.mainContainer)}`}>
            <LoadingOverlay open={true} />
        </Box>
    );
};

export default Auth;
