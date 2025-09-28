export default function TermsPage() {
  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 bg-white text-gray-800">
      <div className="prose prose-indigo lg:prose-xl mx-auto">
        <h1>Terms of Service</h1>
        <p className="lead">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using LuxeMatch (&quot;the Service&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to all the terms and conditions, you may not access or use the service.
        </p>

        <h2>2. Eligibility</h2>
        <p>
          You must be at least 18 years of age to use the Service. By using the Service, you represent and warrant that you have the right, authority, and capacity to enter into this Agreement.
        </p>

        <h2>3. User Conduct</h2>
        <p>
          You are solely responsible for your interactions with other members. You agree to act responsibly and respectfully. The following is a non-exhaustive list of prohibited actions:
        </p>
        <ul>
          <li>Engaging in any form of harassment, spamming, or solicitation.</li>
          <li>Posting content that is hateful, threatening, or pornographic.</li>
          <li>Impersonating any person or entity.</li>
          <li>Using the service for any illegal or unauthorized purpose.</li>
        </ul>

        <h2>4. Content Ownership</h2>
        <p>
          You retain all ownership rights to the content you post. However, by posting content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, and display such content in connection with the Service.
        </p>

        <h2>5. Termination</h2>
        <p>
          We may terminate or suspend your account at any time, without prior notice or liability, for any reason, including breach of these Terms.
        </p>

        <h2>6. Disclaimers</h2>
        <p>
          The Service is provided &quot;as is&quot;. We make no warranties, expressed or implied, and hereby disclaim all other warranties.
        </p>

        <h2>7. Limitation of Liability</h2>
        <p>
          In no event shall LuxeMatch be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of the Service.
        </p>

        <h2>8. Governing Law</h2>
        <p>
          These Terms shall be governed by the laws of the jurisdiction in which the company is based, without regard to its conflict of law provisions.
        </p>

        <h2>9. Changes to Terms</h2>
        <p>
          We reserve the right to modify these terms at any time. We will notify you of any changes by posting the new Terms of Service on this page.
        </p>
      </div>
    </div>
  )
}
