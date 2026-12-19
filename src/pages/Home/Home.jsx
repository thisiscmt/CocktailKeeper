import React, { useContext, useState } from 'react';
import { Link } from 'react-router';
import { Box, Button } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { arrayMoveImmutable } from 'array-move';

import { Colors } from '../../services/themeService';
import useDocumentTitle from '../../hooks/useDocumentTitle.jsx';
import LoadingOverlay from '../../components/LoadingOverlay/LoadingOverlay.jsx';
import { AlertSeverity } from '../../enums/enums.js';
import { MainContext } from '../../contexts/mainContext.js';
import * as RecipeService from '../../services/recipeService';
import * as DataService from '../../services/dataService';

const useStyles = makeStyles()(() => ({
    mainContainer: {
        backgroundColor: Colors.backgroundGray,
        flex: 1,

        p: {
            marginLeft: '16px',
            marginRight: '16px'
        }
    },

    recipeList: {
        padding: '8px'
    },

    recipeLink: {
        padding: '10px'
    }
}));

const Home = (props) => {
    const { classes, cx } = useStyles(props);
    const [ recipes, setRecipes] = useState(RecipeService.getRecipes());
    const [ loading, setLoading ] = useState(false);
    const [ , dispatch ] = useContext(MainContext);
    useDocumentTitle('Cocktail Keeper');

    const handleDragEnd = (result) => {
        if (result && result.destination && result.destination.index > -1) {
            const recipesToUpdate = arrayMoveImmutable(recipes, result.source.index, result.destination.index);

            setRecipes(recipesToUpdate);
            RecipeService.saveRecipes(recipesToUpdate);
        }
    }

    const handleLoadSampleRecipes = async () => {
        try {
            setLoading(true);
            const result = await DataService.getSampleRecipes();
            setRecipes(RecipeService.getRecipes());

            dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: result, severity: AlertSeverity.Success} });
        } catch (error) {
            dispatch({ type: 'SET_BANNER_MESSAGE', payload: {message: 'Error loading sample recipes, please retry', severity: AlertSeverity.Error} });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className={`loadable-container ${cx(classes.mainContainer)}`} data-testid='HomeMainContainer'>
            <LoadingOverlay open={loading} />

            {
                recipes.length === 0
                    ?
                        <Box>
                            <p>Welcome to the Cocktail Keeper.</p>
                            <p>Select the add recipe button in the upper-right to get started.</p>
                            <p>Not sure where to start? Click Add Samples below to add a selection of classic and new era recipes.</p>
                            <p>
                                <Button onClick={handleLoadSampleRecipes} variant='outlined' size='small'>Add Samples</Button>
                            </p>
                        </Box>
                    :
                        <Box className={cx(classes.recipeList)}>
                            <DragDropContext onDragEnd={handleDragEnd}>
                                <Droppable droppableId='droppable'>
                                    {(provided, ) => (
                                        <div ref={provided.innerRef} {...provided.droppableProps}>
                                            {
                                                recipes.map((recipe, index) => {
                                                    return (
                                                        <Draggable
                                                            key={recipe.name}
                                                            index={index}
                                                            draggableId={recipe.name}
                                                            shouldRespectForcePress={true}
                                                        >
                                                            {(provided, snapshot) => {
                                                                const recipeStyles = {
                                                                    opacity: snapshot.isDragging ? 0.5 : 1,
                                                                    margin: (index === recipes.length - 1) ? 0 : '0 0 8px 0'
                                                                };

                                                                const otherProps = {
                                                                    ...provided.draggableProps,
                                                                    ...provided.dragHandleProps,
                                                                    style: {
                                                                        ...provided.draggableProps.style,
                                                                        ...recipeStyles,
                                                                    },
                                                                };

                                                                return (
                                                                    <>
                                                                        <div key={recipe.name}
                                                                             ref={provided.innerRef}
                                                                             {...otherProps}
                                                                        >
                                                                            <Button
                                                                                component={Link}
                                                                                to={`/recipe/${encodeURIComponent(recipe.name)}`}
                                                                                style={
                                                                                    recipe.backgroundColor ?
                                                                                        {
                                                                                            backgroundColor: recipe.backgroundColor,
                                                                                            color: recipe.textColor,
                                                                                            borderColor: recipe.backgroundColor === '#FFFFFF' ?
                                                                                                Colors.whiteBackgroundBorderGray :
                                                                                                recipe.backgroundColor
                                                                                        } :
                                                                                        null
                                                                                }
                                                                                className={cx(classes.recipeLink)}
                                                                                variant='outlined'
                                                                                color='secondary'
                                                                                fullWidth={true}
                                                                            >
                                                                                {recipe.name}
                                                                            </Button>
                                                                        </div>
                                                                        {provided.placeholder}
                                                                    </>
                                                                );
                                                            }}
                                                        </Draggable>
                                                    )
                                                })
                                            }

                                            { provided.placeholder }
                                        </div>
                                    )}
                                </Droppable>
                            </DragDropContext>
                        </Box>
            }
        </Box>
    );
}

export default Home;
