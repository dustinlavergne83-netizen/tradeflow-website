import LegalPage, { H2, P, Ul } from "../components/LegalPage";

export default function DataDeletion() {
  return (
    <LegalPage title="Account & Data Deletion" updated="December 13, 2026">
      <P>
        Request deletion in the mobile app or by email. If you use TradeFlow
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

      <H2>What happens to your records</H2>
      <P>
        Successful account deletion removes your sign-in and employee profile.
        If the company remains open, its shared records remain with it.
        Ask support to confirm the status of time entries, location history,
        project assignments and files. Some records may need to be retained
        for payroll, accounting or legal obligations.
      </P>

      <H2>Questions</H2>
      <P>
        Email <a href="mailto:support@tradeflowllc.com">support@tradeflowllc.com</a>.
      </P>
    </LegalPage>
  );
}
