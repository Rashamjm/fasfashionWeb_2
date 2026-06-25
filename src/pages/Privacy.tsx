export default function Privacy() {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl font-bold text-stone-900 mb-6">Privacy Policy</h1>
        <div className="prose prose-stone max-w-none text-stone-600">
          <p className="mb-4">
            At fasfashion, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or make a purchase.
          </p>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Information We Collect</h2>
          <p className="mb-4">
            We collect information you provide directly to us, including your name, email address, phone number, shipping address, and payment details when you place an order.
          </p>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">How We Use Your Information</h2>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>To process and deliver your orders</li>
            <li>To communicate with you about your orders and account</li>
            <li>To improve our website and customer experience</li>
            <li>To send promotional emails (only if you subscribe)</li>
          </ul>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Data Security</h2>
          <p className="mb-4">
            We use appropriate security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Third-Party Services</h2>
          <p className="mb-4">
            We may use trusted third-party services for payment processing and shipping. These providers have their own privacy policies.
          </p>

          <h2 className="text-xl font-semibold text-stone-900 mt-8 mb-4">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at hello@fasfashion.com.
          </p>
        </div>
      </div>
    </div>
  );
}
