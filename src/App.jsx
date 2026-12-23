import React from 'react';
import { Container, Paper } from '@mui/material';
import { BrowserRouter, Routes, Route } from 'react-router';
import { makeStyles } from 'tss-react/mui';

import Home from './pages/Home/Home.jsx';
import ViewRecipe from './pages/ViewRecipe/ViewRecipe.jsx';
import EditRecipe from './pages/EditRecipe/EditRecipe.jsx';
import Config from './pages/Config/Config.jsx';
import Preferences from './pages/Preferences/Preferences.jsx';
import TermsOfService from './pages/TermsOfService/TermsOfService.jsx';
import Privacy from './pages/Privacy/Privacy.jsx';
import Auth from './pages/Auth/Auth.jsx';
import Clean from './pages/Clean/Clean.jsx';
import SystemLog from './pages/SystemLog/SystemLog.jsx';
import ErrorPage from './pages/ErrorPage/ErrorPage.jsx';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Store from './stores/mainStore.jsx';

const useStyles = makeStyles()(() => ({
    siteContainer: {
        display: 'flex !important',
        flexDirection: 'column',
        height: '100vh',
        maxHeight: '-webkit-fill-available',
        textAlign: 'center'
    },

    siteBackground: {
        display: 'flex',
        flex: 1,
        flexDirection: 'column',
        padding: '10px'
    }
}));

function App() {
    const { classes, cx } = useStyles();

    const getRouteComponent = (children, size) => {
        return (
            <Container maxWidth={size} disableGutters={true} className={cx(classes.siteContainer)}>
                <Paper elevation={3} className={cx(classes.siteBackground)}>
                    <Header/>

                    {children}

                    <Footer/>
                </Paper>
            </Container>
        )
    };

    return (
        <Store>
            <BrowserRouter>
                <Routes>
                    <Route path='/' element={getRouteComponent(<Home />, 'sm')} />
                    <Route path='/recipe/:recipeName' element={getRouteComponent(<ViewRecipe />, 'sm')} />
                    <Route path='/recipe' element={getRouteComponent(<EditRecipe />, 'sm')} />
                    <Route path='/recipe/:recipeName/edit' element={getRouteComponent(<EditRecipe />, 'sm')} />
                    <Route path='/config' element={getRouteComponent(<Config />, 'sm')} />
                    <Route path='/preferences' element={getRouteComponent(<Preferences />, 'sm')} />
                    <Route path='/tos' element={getRouteComponent(<TermsOfService />, 'sm')} />
                    <Route path='/privacy' element={getRouteComponent(<Privacy />, 'sm')} />
                    <Route path='/auth' element={getRouteComponent(<Auth />, 'sm')} />
                    <Route path='/admin/clean' element={getRouteComponent(<Clean />)} />
                    <Route path='/admin/log' element={getRouteComponent(<SystemLog />)} />
                    <Route path='*' element={getRouteComponent(<ErrorPage />, 'sm')} />
                </Routes>
            </BrowserRouter>
        </Store>
    );
}

export default App;
