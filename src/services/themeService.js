import { createTheme } from '@mui/material';
import { grey } from '@mui/material/colors';

export const Colors = {
    backgroundGray: grey[200],
    whiteBackgroundBorderGray: grey[300],
    white: '#FFFFFF',
    black: '#000000',
    infoLogEntry: 'rgba(3, 169, 244, 0.50)',
    warnLogEntry: 'rgba(255, 152, 0, 0.50)',
    errorLogEntry: 'rgba(239, 83, 80, 0.50)'
};

export const buildThemeConfig = (overrides) => {
    if (overrides) {
        return createTheme({
            palette: {
                primary: {
                    main: overrides.textColor
                }
            },
            components: {
                MuiContainer: {
                    styleOverrides: {
                        root: {
                            backgroundColor: overrides.backgroundColor
                        }
                    }
                },
                MuiButton: {
                    styleOverrides: {
                        root: {
                            color: overrides.textColor
                        }
                    }
                },
                MuiButtonBase: {
                    defaultProps: {
                        disableRipple: true
                    }
                },
                MuiCard: {
                    styleOverrides: {
                        root: {
                            backgroundColor: overrides.backgroundColor,
                            border: 'none',
                            boxShadow: 'none',
                            color: overrides.textColor
                        }
                    }
                },
                MuiCardContent: {
                    styleOverrides: {
                        root: {
                            padding: '4px 0 4px 0',
                            '&:last-child': {
                                paddingBottom: '4px'
                            }
                        }
                    }
                },
                MuiList: {
                    styleOverrides: {
                        root: {
                            color: overrides.textColor
                        }
                    }
                },
                MuiInputBase: {
                    styleOverrides: {
                        root: {
                            color: overrides.textColor
                        }
                    }
                },
                MuiDivider: {
                    styleOverrides: {
                        root: {
                            marginTop: '10px',
                            marginBottom: '10px'
                        }
                    }
                }
            }
        });
    } else {
        return createTheme({
            palette: {
                type: 'light'
            },
            components: {
                MuiButtonBase: {
                    defaultProps: {
                        disableRipple: true
                    }
                },
            }
        });
    }
};
