import Axios from 'axios';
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

export const getErrorMessage = (error, msg) => {
    const systemError = normalizeError(error);
    const defaultMsg = 'An error occurred during the request';
    let errorMsg;

    if (systemError.message) {
        errorMsg = systemError.message;
    } else if (systemError.code && systemError.code === 'ERR_CANCELED') {
        errorMsg = 'The operation was cancelled';
    } else if (systemError.data) {
        errorMsg = systemError.data;
    } else if (msg) {
        errorMsg = msg;
    } else {
        errorMsg = defaultMsg;
    }

    return errorMsg;
};

const normalizeError = (error) => {
    const systemError = {
        message: ''
    };

    if (Axios.isAxiosError(error)) {
        systemError.message = error.message;
        systemError.code = error.code;
        systemError.status = error.response?.status;
        systemError.statusText = error.response?.statusText;
        systemError.data = error.response?.data;

        if (error.status === 403) {
            systemError.message = 'You are not authorized to view this page';
        }
    } else if (error instanceof Error) {
        systemError.message = error.message;
    }

    return systemError;
};
