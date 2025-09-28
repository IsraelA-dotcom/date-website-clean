export default function PrivacyPage() {
  return (
    <div className="w-full max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8 bg-white text-gray-800">
      <div className="prose prose-indigo lg:prose-xl mx-auto">
        <h1>Privacy Policy</h1>
        <p className="lead">Last updated: {new Date().toLocaleDateString()}</p>

        <h2>1. Introduction</h2>
        <p>
          LuxeMatch (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service.
        </p>

        <h2>2. Information We Collect</h2>
        <p>
          We may collect personal information that can identify you, such as your name and email address, and other information that does not identify you. This includes:
        </p>
        <ul>
          <li><strong>Personal Data:</strong> Email address, name, username, bio, photos, and preferences you provide during registration.</li>
          <li><strong>Usage Data:</strong> Information your browser sends whenever you visit our Service, such as your computer's IP address, browser type, and pages visited.</li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <p>
          We use the information we collect to:
        </p>
        <ul>
          <li>Create and manage your account.</li>
          <li>Provide and improve our services.</li>
          <li>Communicate with you about promotions, and updates.</li>
          <li>Monitor and analyze usage and trends to improve your experience.</li>
          <li>Detect and prevent fraudulent or unauthorized activity.</li>
        </ul>

        <h2>4. Sharing Your Information</h2>
        <p>
          We do not share your personal information with third parties except as described in this Privacy Policy. We may share information with:
        </p>
        <ul>
          <li><strong>Service Providers:</strong> We may share your information with third-party vendors who perform services for us, such as payment processing and data analysis.</li>
          <li><strong>Legal Requirements:</strong> We may disclose your information if required to do so by law or in response to valid requests by public authorities.</li>
        </ul>

        <h2>5. Data Security</h2>
        <p>
          We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
        </p>

        <h2>6. Your Data Rights</h2>
        <p>
          You have the right to access, update, or delete the information we have on you. You can do this at any time by accessing your account settings.
        </p>

        <h2>7. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
        </p>
      </div>
    </div>
  )
}
