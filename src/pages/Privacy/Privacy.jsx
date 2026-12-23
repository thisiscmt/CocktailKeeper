import React from 'react';
import { Box } from '@mui/material';
import { makeStyles } from 'tss-react/mui';

import { Colors } from '../../services/themeService.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.jsx';

const useStyles = makeStyles()(() => ({
    mainContainer: {
        backgroundColor: Colors.backgroundGray,
        flex: 1,
        padding: '16px',
        textAlign: 'left'
    }
}));

const Privacy = (props) => {
    const { classes, cx } = useStyles(props);
    useDocumentTitle('Privacy Policy - Cocktail Keeper');

    window.scrollTo({ top: 0, behavior: 'instant'});

    return (
        <Box className={cx(classes.mainContainer)}>
            <strong>Privacy Policy</strong>
            <p>This privacy policy applies to the Cocktail Keeper app for web browsers, together with any related services operated by Chris Tybur
                (collectively, the "Application"). Chris Tybur is hereby referred to as the "Service Provider".</p>

            <strong>What information does the Application obtain and how is it used?</strong>
            <p>The Application does not collect, log, or store any personal information when you use it. Registration is not required. If
                the Application is used with an active internet connection, technical protocol data (such as your ephemeral IP address) is transmitted
                to facilitate network connectivity, but this data is not retained or used for tracking.</p>
            <p>The Application allows users to back up their cocktail recipe data to their Google Drive account. This data is only accessed by the
                Application if the user chooses to restore their data to their personal computer. No personal data associated the user's Google account
                is stored. The Application facilitates authentication of the user's Google account in order to transmit data to their Google Drive space.
            </p>

            <strong>Does the Application collect precise real time location information of the device?</strong>
            <p>This Application does not collect precise information about the location of your computer.</p>

            <strong>Do third parties see and/or have access to information obtained by the Application?</strong>
            <p>Since the Application does not collect any information, no data is shared with third parties.</p>

            <strong>What are my opt-out rights?</strong>
            <p>Since the Application does not collect personal information through normal use, ceasing to use the website or closing your browser
                simply stops the Application from operating.</p>

            <strong>Security</strong>
            <p>Because the Application does not collect personal data, the risk of personal data exposure is minimal. However, no security system is
                completely secure. The Service Provider implements reasonable safeguards to protect systems and any data it holds.</p>

            <strong>Data Breach Notification</strong>
            <p>Since the Application does not collect personal data through normal use, the risk of a data breach affecting your personal data is
                minimal. If a breach occurs involving any data you have voluntarily provided, the Service Provider will notify you as required by
                applicable law.</p>

            <strong>Changes</strong>
            <p>The Service Provider may update this Privacy Policy from time to time. The Service Provider will notify you of material changes by
                posting the updated Privacy Policy with an effective date. Where required by law, the Service Provider will seek your consent to
                material changes before they take effect.</p>
            <p>Previous versions of this Privacy Policy will be maintained and made available upon request by contacting the Service Provider at
                thisiscmt@gmail.com.</p>
            <p>This privacy policy is effective as of 2027-01-01</p>

            <strong>Contact Us</strong>
            <p>If you have any questions regarding privacy while using the Application, or have questions about the practices, please contact the
                Service Provider via email at thisiscmt@gmail.com.</p>
        </Box>
    );
};

export default Privacy;
