import LegalPage, { H2, P, Ul } from "../components/LegalPage";

export default function DataDeletion() {
  return (
    <LegalPage title="Account & Data Deletion" updated="December 25, 2026">
      <P>
        This page is for TradeFlow - Contractor Hub, the TradeFlow app from
        TradeFlow Technologies, LLC. Request deletion in the mobile app or by
        email. If you use TradeFlow
        on the web, follow the email instructions below.
      </P>
      <H2>Before closing a company</H2>
      <P>
        If you are the last administrator, deleting your account also closes
        the company. To keep the company open, arrange for another active
        administrator before you leave.
      </P>
      <Ul>
        <li>To keep a copy of your books, open Company Settings on the web, choose Download accounting ZIP and verify the files. Save attachments and payroll records separately.</li>
        <li>In Accounting → Bank Accounts, disconnect every bank feed before closing. Disconnecting stops updates and leaves imported transactions in the books.</li>
      </Ul>
      <H2>1. In the mobile app</H2>
      <P>
        Open Settings → Danger Zone → Delete Account. Type DELETE and confirm.
        If the app asks for help with linked records or does not confirm
        deletion, contact support using the instructions below.
      </P>

      <H2>2. By Email</H2>
      <P>
        If you can't access the app, email{" "}
        <a href="mailto:support@tradeflowllc.com">support@tradeflowllc.com</a>{" "}
        with the subject line "Account Deletion Request" and include your
        full name and the email address on your TradeFlow account. We
        respond within 7 business days and complete deletion within 30 days.
      </P>

      <H2>What is deleted</H2>
      <Ul>
        <li>Your sign-in, including your email address and password</li>
        <li>Your employee profile: name, contact details and role</li>
        <li>Your phone's notification registration and any email account you connected</li>
      </Ul>

      <H2>What is kept, and for how long</H2>
      <Ul>
        <li><strong>Company records</strong> (time entries, jobs, photos, estimates, invoices and accounting) belong to your employer's company account. They stay for as long as that account is open, because the company needs them for payroll, accounting and legal obligations.</li>
        <li><strong>Location history</strong> from your shifts is reviewed by our support team, so the app may ask you to email us to finish. We delete it with your account within 30 days of your request, unless your employer is legally required to keep it.</li>
      </Ul>
      <P>
        Ask support if you want to know what is held about you.
      </P>

      <H2>Questions</H2>
      <P>
        Email <a href="mailto:support@tradeflowllc.com">support@tradeflowllc.com</a>.
      </P>
    </LegalPage>
  );
}
