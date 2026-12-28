import { DateTime } from 'luxon';

import * as Constants from '../constants/constants';

export const dateFormatOptions = {
    month: 'numeric',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short'
};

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

export const formatTimestamp = (timestamp) => {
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

export const formatISODateValue = (date, format) => {
    let formattedDate = '';

    if (date) {
        const parsedDate = DateTime.fromISO(date.toString());
        formattedDate = parsedDate.toLocaleString(format ? format : DateTime.DATETIME_FULL);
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
