import React from 'react';
import { Box } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

import { Colors } from '../../services/themeService.js';

const useStyles = makeStyles()(() => ({
    mainContainer: {
        backgroundColor: Colors.backgroundGray,
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        paddingBottom: '16px',
        paddingTop: '16px',
        textAlign: 'center'
    }
}));

const ErrorPage = () => {
    const { classes, cx } = useStyles();

    return (
        <Box className={cx(classes.mainContainer)}>
            <p>The page you are trying to reach can't be found</p>
        </Box>
    )
}

export default ErrorPage;
