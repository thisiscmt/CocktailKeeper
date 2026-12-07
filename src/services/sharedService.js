import * as Constants from '../constants/constants';

export const getPreferences = () => {
    const preferencesJSON = localStorage.getItem(Constants.STORAGE_PREFERENCES);
    let preferences = {};

    if (preferencesJSON) {
        preferences = JSON.parse(preferencesJSON);
    } else {
        preferences.defaultUnit = '';
    }

    return preferences;
}

export const getCurrentDateFormatted = () => {
    const now = new Date();

    const dateOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    };

    return `${new Intl.DateTimeFormat(undefined, dateOptions).format(now)}`.replace(/\//g, '');
};

export const getTimestampFormatted = (timestamp) => {
    let formattedDate = '';

    if (timestamp) {
        const parseResult = Number(timestamp);
        let dateToFormat;

        if (isNaN(parseResult)) {
            dateToFormat = new Date(timestamp);

        } else {
            dateToFormat = new Date(parseResult);
        }

        const dateOptions = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        };

        const timeOptions = {
            timeZoneName: 'short',
            hour: 'numeric',
            minute: 'numeric',
            hour12: true
        };

        formattedDate = `${new Intl.DateTimeFormat(undefined, dateOptions).format(dateToFormat)} at ${new Intl.DateTimeFormat(undefined, timeOptions).format(dateToFormat)}`;
    }

    return formattedDate;
}


export const getErrorMessage = (error) => {
    let msg = '';

    if (error) {
        if (error.response && typeof error.response.data && typeof error.response.data === 'string') {
            msg = error.response.data;
        } else if (error.response && error.response.statusText) {
            msg = error.response.statusText;
        } else {
            if (error.message) {
                msg = error.message;
            }
            else if (typeof error === 'string') {
                msg = error;
            }
            else {
                msg = 'An unexpected error occurred';
            }
        }
    }

    return msg;
};
