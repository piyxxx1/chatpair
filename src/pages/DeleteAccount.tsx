import React from 'react'

export const DeleteAccount: React.FC = () => {
  return (
    <article className="legal-document">
      <header className="doc-header">
        <h1>ChatPair &ndash; Account and Data Deletion</h1>
        <p className="last-updated">Last Updated: 2 December 2026</p>
      </header>

      <section>
        <h2>Delete Your ChatPair Account</h2>
        <p>
          At ChatPair, we respect your privacy and your right to control your personal information.
        </p>
        <p>
          If you no longer wish to use ChatPair, you can request permanent deletion of your account
          and associated personal data.
        </p>
        <p>Account deletion is permanent and cannot normally be reversed.</p>
      </section>

      <section>
        <h2>1. How to Request Account Deletion</h2>
        <p>You can request account deletion using either of the following methods.</p>

        <h3>Option A: Through the ChatPair Application</h3>
        <ol>
          <li>Open the ChatPair application.</li>
          <li>Log in to your account.</li>
          <li>Navigate to Profile or Account Settings.</li>
          <li>Select the Delete Account option.</li>
          <li>Review the deletion information.</li>
          <li>Confirm your request.</li>
        </ol>

        <h3>Option B: Through Email</h3>
        <p>If you cannot access the application, send an email to:</p>
        <p>
          <a
            href="mailto:contact@qikkspace.com?subject=ChatPair%20%E2%80%93%20Account%20Deletion%20Request"
            className="email-cta"
          >
            contact@qikkspace.com
          </a>
        </p>
        <p>Use the subject:</p>
        <p className="highlight-box">ChatPair &ndash; Account Deletion Request</p>
        <p>Include:</p>
        <ul>
          <li>Your registered email address or mobile number.</li>
          <li>Your ChatPair username or account identifier, if available.</li>
          <li>A statement requesting permanent account deletion.</li>
        </ul>
        <p>Please do not send your password or OTP.</p>
        <p>
          We may request reasonable verification to confirm that the request is made by the account
          owner.
        </p>
      </section>

      <section>
        <h2>2. What Happens After Your Request?</h2>
        <p>Once we receive and verify your request:</p>
        <ul>
          <li>Your deletion request will be recorded.</li>
          <li>Your account will be scheduled for permanent deletion.</li>
          <li>Your profile information and associated account data will be deleted.</li>
          <li>Your personal information will be removed from active systems.</li>
          <li>We aim to complete the deletion process within 30 days of verification.</li>
          <li>You may lose access to your account and associated features during the process.</li>
        </ul>
      </section>

      <section>
        <h2>3. What Information Will Be Deleted?</h2>
        <p>
          Subject to applicable law and technical retention requirements, the deletion process
          covers:
        </p>
        <ul>
          <li>User account information.</li>
          <li>Name and display name.</li>
          <li>Email address and mobile number associated with the account.</li>
          <li>Profile photographs.</li>
          <li>Profile biography and preferences.</li>
          <li>Location information associated with the account.</li>
          <li>Chat messages and attachments associated with the account.</li>
          <li>Account authentication records and identifiers.</li>
          <li>Associated personal information stored in our systems.</li>
        </ul>
      </section>

      <section>
        <h2>4. Information That May Be Retained</h2>
        <p>
          Certain limited information may be retained where required or permitted by applicable law,
          including:
        </p>
        <ul>
          <li>Information necessary to comply with legal obligations.</li>
          <li>Records required for fraud prevention and security.</li>
          <li>Information needed to resolve disputes.</li>
          <li>Records required for legitimate legal claims.</li>
        </ul>
        <p>
          Such information will be restricted to the necessary purposes and retained only for the
          applicable period.
        </p>
        <p>
          Backup copies may remain temporarily in protected backups until their scheduled deletion,
          and will not be used for ordinary application operations.
        </p>
      </section>

      <section>
        <h2>5. Important Information</h2>
        <ul>
          <li>Deleting the ChatPair app from your phone does not delete your account.</li>
          <li>
            Account deletion is different from temporarily logging out or deactivating your account.
          </li>
          <li>
            Once deletion is completed, you may not be able to recover your profile, conversations,
            or other account information.
          </li>
          <li>Creating a new account later will not automatically restore deleted information.</li>
        </ul>
      </section>

      <section>
        <h2>6. Need Help?</h2>
        <p>If you have questions about account deletion or your personal information, contact:</p>
        <div className="contact-details">
          <p><strong>ChatPair Support</strong></p>
          <p>
            <strong>Email:</strong>{' '}
            <a href="mailto:contact@qikkspace.com?subject=Account%20Deletion%20Support">
              contact@qikkspace.com
            </a>
          </p>
          <p><strong>Subject:</strong> Account Deletion Support</p>
        </div>
        <p>We aim to complete verified deletion requests within 30 days.</p>
        <p>Thank you for being part of ChatPair.</p>
        <p><strong>ChatPair &ndash; Find Your Connection.</strong></p>
      </section>
    </article>
  )
}
