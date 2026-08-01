let tokenClient;
let accessToken = null;

export const initGAPIClient = async () => {
    await gapi.client.init({
        apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
        discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'],
    });
};

export const initGIS = (callback) => {
    if (!google || !google.accounts || !google.accounts.oauth2) {
        throw new Error('Google Identity Services not available');
    }

    try {
        tokenClient = google.accounts.oauth2.initTokenClient({
            client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
            scope: 'https://www.googleapis.com/auth/drive.file',
            callback: response => {
                if (response.error) {
                    console.log('Token client error:', response.error);
                    return;
                }

                if (response.access_token) {
                    accessToken = response.access_token;
                }

                callback(response);
            },
        });
    } catch (error) {
        console.log('Failed to initialize Google Identity Services:', error);
        throw error;
    }
};

export const signIn = () => {
    if (tokenClient) {
        tokenClient.requestAccessToken();
    }
};

export const signInWithConsent = () => {
    if (tokenClient) {
        tokenClient.requestAccessToken({ prompt: 'consent' });
    }
};

export const signOut = () => {
    if (accessToken) {
        google.accounts.oauth2.revoke(accessToken, () => {
            console.log('Google access token revoked.');
        });

        accessToken = null;
    }
};

export const listFiles = async () => {
    try {
        const response = await gapi.client.drive.files.list({
            pageSize: 10,
            fields: 'nextPageToken, files(id, name, mimeType)',
        })

        return response.result.files || [];
    } catch (error) {
        console.log('Error listing files: %o', error.message);
        throw new Error('Failed to retrieve files from Google Drive.');
    }
}

export const createFile = async (name, content) => {
	try {
		const boundary = 'ck_upload';
		const delimiter = `\r\n--${boundary}\r\n`;
		const close_delim = `\r\n--${boundary}--`;
		const contentType = 'text/plain';

		const metadata = {
			name,
			mimeType: contentType
		};

		const multipartRequestBody =
			`${delimiter}Content-Type: application/json\r\n\r\n` +
			JSON.stringify(metadata) +
			`${delimiter}Content-Type: ${contentType}\r\n\r\n` +
			content +
			close_delim;

		const response = await gapi.client.request({
			path: '/upload/drive/v3/files',
			method: 'POST',
			params: { uploadType: 'multipart' },
			headers: {
				'Content-Type': `multipart/related; boundary="${boundary}"`,
			},
			body: multipartRequestBody
		});

		return response.result;
	} catch (error) {
		console.log('Error creating file: %o', error.message);
		throw new Error('Failed to create file in Google Drive.');
	}
};

export const getFile = async (fileId) => {
    try {
        const response = await gapi.client.request({
            path: '/drive/v3/files',
            method: 'GET',
            params: { fileId },
            headers: {
                'Content-Type': 'text/plain'
            }
        });

        return response.result;
    } catch (error) {
        console.log('Error creating file:', error);
        throw new Error('Failed to get file from Google Drive.');
    }
};

export const getAccessToken = () => accessToken;
