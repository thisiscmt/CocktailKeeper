import React from 'react';
import { Link } from 'react-router';
import { Box } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles()(() => ({
    footer: {
        alignItems: 'center',
        backgroundColor: 'darkcyan',
        display: 'flex',
        flexDirection: 'column',
        rowGap: '8px',
        paddingBottom: '10px',
        paddingTop: '10px',
        justifyContent: 'center',

        div: {
            alignItems: 'center',
            columnGap: '8px',
            display: 'flex',
        },
    },

    link: {
        fontSize: '20px'
    },

    policyLink: {
        fontSize: '14px'
    },

    separator: {
        color: 'lightcyan'
    }
}));

const Footer = (props) => {
    const { classes, cx } = useStyles(props);

    return (
        <footer className={cx(classes.footer)}>
            <Box>
                <Link to='/config' className={`nav-link ${classes.link}`}>
                    <span className='fancy-nav'>Config</span>
                </Link>

                <span className={classes.separator}>&#9679;</span>

                <Link to='/preferences' className={`nav-link ${classes.link}`}>
                    <span className='fancy-nav'>Preferences</span>
                </Link>
            </Box>

            <Box>
                <Link to='/tos' className={`nav-link ${classes.policyLink}`}>
                    <span className='fancy-nav'>Terms of Service</span>
                </Link>

                <span className={classes.separator}>&#9679;</span>

                <Link to='/privacy' className={`nav-link ${classes.policyLink}`}>
                    <span className='fancy-nav'>Privacy</span>
                </Link>
            </Box>
        </footer>
    )
}

export default Footer;
