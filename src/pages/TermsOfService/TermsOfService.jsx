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

const TermsOfService = (props) => {
    const { classes, cx } = useStyles(props);
    useDocumentTitle('Terms of Service - Cocktail Keeper');

    window.scrollTo({ top: 0, behavior: 'instant'});

    return (
        <Box className={cx(classes.mainContainer)}>
            <strong>Terms &amp; Conditions</strong>

            <p>These terms and conditions apply to the Cocktail Keeper app for web browsers, together with any related services operated by Chris
                Tybur (collectively, the "Application"). Chris Tybur is hereby referred to as the "Service Provider".</p>
            <p>By using the Application, you agree to these Terms and Conditions. You should read them carefully before using the
                Application.</p>

            <strong>License to use the Application</strong>
            <p>Subject to your compliance with these Terms, the Service Provider allows you to use the Application on a computer for the purpose of
                creating and storing cocktail recipes, and creating a backup of them for archival purposes.</p>

            <strong>Termination</strong>
            <p>The Service Provider may suspend your access to the Application or services if you materially breach these Terms. The Service Provider
                will provide you with written notice of the breach and, where the breach is capable of cure, you will have 14 days from receipt of
                notice to remedy the breach. If you fail to cure the breach within that period, the Service Provider may terminate your access.</p>
            <p>The Service Provider may suspend or terminate your access immediately without notice if you violate applicable law, or engage in activity
                that could cause harm to other users or the Service Provider.</p>
            <p>Upon termination, your right to use the Application will end.</p>
            <p>By accessing and using this Application, you represent that you are legally permitted to use it in your jurisdiction. You must be at
                least 16 years of age (the age of digital consent in your jurisdiction) to use the Application. If you are below 16, a parent or legal
                guardian must review and accept these Terms on your behalf.</p>

            <strong>User-Generated Content and Acceptable Use</strong>
            <p>Content submitted through the Application is stored in your web browser and is not visible to other users or to the public.</p>
            <p>The Service Provider is dedicated to ensuring that the Application is as beneficial and efficient as possible. As such, they reserve
                the right to modify the Application at any time and for any reason.</p>
            <p>Please be aware that the Service Provider does not assume responsibility for certain aspects. Some functions of the Application
                require an active internet connection. The Service Provider cannot be held responsible if the Application does not function at
                full capacity due to lack of access to the internet or if you have exhausted your data allowance.</p>
            <p>If you are using the Application, please be aware that your internet service provider's agreement terms still apply. Consequently,
                you may incur charges from your internet provider for data usage during the use of the Application. By using the Application, you
                accept responsibility for any such charges.</p>
            <p>Similarly, the Service Provider cannot always assume responsibility for your usage of the application. For instance, it is your
                responsibility to ensure that your device remains charged. If your device runs out of battery and you are unable to access the
                Service, the Service Provider cannot be held responsible.</p>
            <p>Nothing in these Terms shall limit any rights you have under applicable consumer protection laws that cannot be lawfully excluded.</p>

            <strong>Limitation of Liability</strong>
            <p>To the fullest extent permitted by law, the Service Provider shall not be liable for any indirect, incidental, special, consequential,
                or punitive damages, including but not limited to lost profits, data loss, or business interruption, even if advised of the
                possibility of such damages.</p>
            <p>However, the Service Provider retains full liability for:</p>
            <ul>
                <li>Death or personal injury caused by negligence</li>
                <li>Fraud or fraudulent misrepresentation</li>
                <li>Any other liability that cannot be excluded or limited under applicable law</li>
            </ul>
            <p>To the fullest extent permitted by law, the total liability of the Service Provider for any claim shall not exceed the amount paid by
                you to the Service Provider for the Application in the 12 months preceding the claim, or the minimum amount that must be paid under
                applicable law, whichever is greater. If the Application is provided free of charge, this means the Service Provider's liability is
                limited to the minimum amount permitted by applicable law.</p>
            <p>The Service Provider accepts no liability for any loss, direct or indirect, that you experience as a result of relying entirely on
                third-party information provided through this Application, or for inaccuracies in content provided by third parties.</p>

            <strong>Indemnification</strong>
            <p>To the fullest extent permitted by law, you agree to indemnify and hold harmless the Service Provider against any claims, liabilities,
                damages, losses and expenses, including reasonable legal
                fees, arising out of or directly related to your breach of these Terms or your intentional misuse of the Application.</p>
            <p>This indemnification does not apply to claims arising from the Service Provider's own negligence, breach of these Terms, or violation
                of applicable law. In jurisdictions where consumer indemnification is restricted by law, this clause shall be limited to the maximum
                extent permitted.</p>
            <p>The Service Provider may wish to update the application at some point. The application is currently available as per the requirements
                for popular web browsers running on personal computer operating systems and may change.
                The Service Provider does not guarantee that it
                will always update the application so that it is relevant to you and/or compatible with the particular browser or operating system version
                on your computer. The Service Provider may cease to support
                earlier versions and the Application may not function properly. The Service Provider may also wish to cease providing the application
                and may terminate its use at any time without providing termination notice to you.</p>

            <strong>Governing Law and Jurisdiction</strong>
            <p>These Terms and Conditions are governed by the laws of the jurisdiction in which the Service Provider is established, excluding
                conflict of law rules, except to the extent mandatory consumer protection laws provide otherwise.</p>
            <p>Any dispute arising out of or relating to these Terms will be brought before the courts that have jurisdiction under applicable law.
                Nothing in this clause limits any rights you may have to bring a claim in a court that is competent under mandatory law.</p>

            <strong>DSA Compliance (Digital Services Act)</strong>
            <p>If the Application is an intermediary service as defined under the Digital Services Act (Regulation (EU) 2022/2065, "DSA"), the
                following provisions apply in addition to the terms above.</p>
            <p>Point of Contact: The Service Provider maintains a single point of contact for direct communication with EU authorities and recipients
                of the service, reachable at thisiscmt@gmail.com. Where the Service Provider is established outside the European Union, a legal
                representative in the EU has been designated in accordance with Article 13 of the DSA.</p>
            <p>Content Moderation and Statement of Reasons: When the Service Provider restricts access to content, suspends or terminates an account,
                or otherwise limits the availability of the Application's features, a clear and specific statement of reasons will be provided to the
                affected user. The statement will include the nature of the restriction, the legal or contractual basis for the decision, and
                information on available redress mechanisms, in accordance with Article 17 of the DSA.</p>
            <p>Notice and Action: Users and third parties may submit notices of allegedly illegal content through the contact details provided in
                these Terms. The Service Provider will process notices promptly, diligently, and without automated decision-making where the
                circumstances require human review. Notices will be acknowledged electronically and a decision communicated without undue delay, in
                accordance with Article 16 of the DSA.</p>
            <p>Out-of-Court Dispute Settlement: Disputes regarding content moderation decisions, including decisions to restrict content or suspend
                accounts, may be submitted to an out-of-court dispute settlement body certified in accordance with Article 21 of the DSA. The Service
                Provider will engage with such bodies in good faith. Use of out-of-court dispute settlement does not affect your right to seek
                judicial remedy under applicable law.</p>
            <p>Transparency Reporting: The Service Provider publishes periodic transparency reports covering content moderation activities, including
                the volume of notices received, actions taken, and automated means used, in accordance with Article 24 of the DSA. Reports are made
                available upon request at thisiscmt@gmail.com.</p>
            <p>These DSA provisions apply to the extent that the Application qualifies as an intermediary service under the DSA and does not replace
                or limit any rights or obligations under applicable consumer protection or data protection law.</p>

            <strong>Severability</strong>
            <p>If any provision of these Terms and Conditions is held to be invalid, illegal, or unenforceable by a court of competent jurisdiction,
                such provision shall be modified to the minimum extent necessary to make it valid and enforceable, and the remaining provisions of
                these Terms shall remain in full force and effect.</p>

            <strong>Entire Agreement</strong>
            <p>These Terms and Conditions, together with the Privacy Policy, constitute the entire agreement between you and the Service Provider
                concerning your use of the Application, superseding any prior agreements or understandings.</p>

            <strong>Changes to These Terms and Conditions</strong>
            <p>The Service Provider may periodically update their Terms and Conditions. Therefore, you are advised to review this page regularly for
                any changes. The Service Provider will notify you of any changes by posting the new Terms and Conditions on this page.</p>
            <p>Previous versions of these Terms and Conditions will be maintained and made available upon request by contacting the Service Provider
                at thisiscmt@gmail.com.</p>
            <p>These terms and conditions are effective as of 2027-01-01</p>

            <strong>Contact Us</strong>
            <p>If you have any questions or suggestions about the Terms and Conditions, please do not hesitate to contact the Service Provider at
                thisiscmt@gmail.com.</p>
        </Box>
    );
};

export default TermsOfService;
