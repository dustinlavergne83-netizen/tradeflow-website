import LegalPage, { H2, P, Ul } from "../components/LegalPage";

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 26, 2026">
      <P>
        TradeFlow LLC ("TradeFlow," "we," "us," or "our") provides a workforce
        management platform (time clock, scheduling, job tracking, estimating,
        invoicing, and optional accounting tools) for trade contractor businesses, available via our web
        application and our iOS/Android mobile apps. This Privacy Policy
        explains what information we collect, how we use it, and the choices
        you have.
      </P>
      <P>
        TradeFlow is a business-to-business product. Your employer or the
        contracting company you work for ("the Company") controls the
        TradeFlow account and determines what information is collected about
        you as part of using the app for work.
      </P>

      <H2>1. Information We Collect</H2>
      <P><strong>Account information</strong> — name, email address, phone number, and role, provided when your Company creates your account or invites you.</P>
      <P><strong>Time &amp; job data</strong> — clock in/out times, assigned projects, timesheets, and job notes.</P>
      <P><strong>Location data</strong> — with location permission, the app can record coordinates at clock-in and clock-out and periodically during a shift, including in the background when permitted. These points can show your shift route to authorized Company users and support jobsite reminders when geofencing is enabled.</P>
      <P><strong>Photos &amp; camera</strong> — if you choose to scan a receipt or attach a project photo, the image you select or capture.</P>
      <P><strong>Contacts</strong> — only if you allow it. The app can fill in a customer or invoice from a contact, and show your phone's contacts in Calls &amp; Texts. Those stay on your phone unless you choose to send them to TradeFlow on the web. We then store the names, companies, phone numbers, and email addresses so you can pick who to email, call, or text. Only your own sign-in can see that list in TradeFlow, and you can delete it at any time. If you connect Outlook and allow it, we read your Outlook contacts from Microsoft when you use them and do not store them.</P>
      <P><strong>Billing information</strong> — your Company's subscription and payment details are processed by our payment processor (Clover); individual employees do not provide payment information through the mobile app.</P>
      <P><strong>Financial information</strong> — when your Company uses accounting tools, we process the account details, balances, invoices, payments, expenses, and transactions the Company enters or imports. Section 4 explains what we receive if you connect a bank.</P>
      <P><strong>Device &amp; usage data</strong> — device model, OS version, app version, crash logs, and push notification tokens.</P>

      <H2>2. How We Use Your Information</H2>
      <Ul>
        <li>Operate core features: time tracking, scheduling, job/project management, estimating, and invoicing</li>
        <li>Show shift routes and provide jobsite arrival and departure reminders where enabled</li>
        <li>Send push notifications and reminders related to your shifts or account</li>
        <li>Maintain accounting records, identify possible duplicate transactions, match payments to invoices, and reconcile accounts</li>
        <li>Provide customer support and respond to inquiries</li>
        <li>Maintain security, prevent fraud, and debug issues</li>
      </Ul>
      <P>We do not sell your personal information.</P>

      <H2>3. Who Can See Your Data</H2>
      <P>
        Data you generate in TradeFlow (time entries, location, photos, job
        activity) is visible to administrators and supervisors at your
        Company, since the platform exists to let a business manage its own
        workforce. It is not visible to other, unrelated companies using
        TradeFlow.
      </P>

      <P>
        Only authorized Company administrators can manage bank connections
        and review the bank feed. TradeFlow encrypts the Plaid access token
        before storing it on the server. We use HTTPS to transmit bank data
        and company-specific access controls to separate customer records.
      </P>

      <H2>4. Service Providers and Optional Bank Connections</H2>
      <P>
        Our service providers include the following companies.
      </P>
      <Ul>
        <li><strong>Plaid</strong> — optional bank connections and transaction updates</li>
        <li><strong>Supabase</strong> — database, authentication, and file storage</li>
        <li><strong>Clover</strong> — payment processing for Company subscriptions</li>
        <li><strong>Expo / Apple / Google</strong> — push notification delivery</li>
      </Ul>

      <P>
        <strong>Connecting a bank.</strong> Where bank feeds are available,
        an authorized administrator can choose to connect a business account
        through Plaid Link. Only connect accounts you have authority to share.
        You sign in through Plaid or your financial institution. TradeFlow
        does not receive your bank login password.
      </P>
      <P>
        We send Plaid an identifier for your Company and the requested history
        period. Plaid can return information about the accounts you authorize,
        including account names, types, identifiers, masked account numbers,
        currencies, and available balance information. We use this information
        to identify and connect the selected account.
      </P>
      <P>
        While connected, TradeFlow periodically requests updates for the
        selected account. We store connection identifiers, an encrypted access
        token, synchronization status, and posted transaction details such as
        dates, amounts, descriptions, merchants, and transaction identifiers.
        An administrator reviews transactions before importing them into the
        Company's books. This connection does not authorize TradeFlow to move money.
      </P>
      <P>
        See <a href="https://plaid.com/legal/">Plaid’s End User Privacy Policy</a>{" "}
        for how Plaid collects, uses, shares, and retains information.
      </P>

      <H2>5. Data Retention &amp; Deletion</H2>
      <P>
        We retain your information for as long as your account is active or
        as needed to provide the service. You can request deletion of your
        account in the mobile app under Settings → Danger Zone → Delete Account, or by emailing{" "}
        <a href="mailto:support@tradeflowllc.com">support@tradeflowllc.com</a>.
        If other administrators remain, removing your login leaves the
        Company's shared records in place. If you are the last administrator,
        save any records you need and disconnect all bank feeds before closure.
        Contact support to confirm Company data deletion or review linked records.
      </P>
      <P>
        <strong>Disconnecting a bank.</strong> In Accounting → Bank Accounts,
        select the account and choose Disconnect. If you no longer have access,
        contact support. A successful disconnect stops future updates, revokes
        the connection through Plaid, and removes the stored token and feed
        review history from TradeFlow.
      </P>
      <P>
        Transactions already imported remain in the Company's books while
        needed for accounting and recordkeeping. For access, corrections,
        or deletion, contact your Company administrator or email{" "}
        <a href="mailto:support@tradeflowllc.com">support@tradeflowllc.com</a>.
        We may need to retain certain records to meet legal obligations.
        For data held by Plaid, visit the{" "}
        <a href="https://my.plaid.com/">Plaid Portal</a>.
      </P>

      <H2>6. Your Choices</H2>
      <Ul>
        <li>Location permission can be denied or revoked in your device settings; this limits route tracking and geofenced reminders</li>
        <li>Camera, photo, and contacts permissions are optional and only requested when you use the related feature</li>
        <li>You can request a copy or deletion of your data by contacting support</li>
      </Ul>

      <H2>7. Children's Privacy</H2>
      <P>TradeFlow is a workplace tool and is not directed at children. We do not knowingly collect data from anyone under 16.</P>

      <H2>8. International Users</H2>
      <P>TradeFlow's infrastructure is hosted in the United States. By using TradeFlow, you consent to your information being processed and stored in the United States.</P>

      <H2>9. Changes to This Policy</H2>
      <P>We may update this Privacy Policy from time to time. Material changes will be reflected by updating the "Last updated" date above.</P>

      <H2>10. Contact Us</H2>
      <P>
        Questions about this policy or your data? Email us at{" "}
        <a href="mailto:support@tradeflowllc.com">support@tradeflowllc.com</a>.
      </P>
    </LegalPage>
  );
}
