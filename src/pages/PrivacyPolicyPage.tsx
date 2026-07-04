import LegalPage from '../components/LegalPage';

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How OudGlobal collects, uses, and protects your personal information when you shop with us."
      updated="July 2026"
      seoTitle="Privacy Policy — OudGlobal"
      seoDescription="Read the OudGlobal privacy policy — how we collect, use and protect your personal data when you buy Arabian oud perfume in Pakistan."
      sections={[
        {
          heading: 'Information We Collect',
          body: [
            'When you place an order or create an account, we collect your name, email address, phone number, and shipping address. We also collect order details such as the products you purchase and your delivery preferences.',
            'We do not store full payment card details on our servers. Payments are processed securely and encrypted at checkout.',
          ],
        },
        {
          heading: 'How We Use Your Information',
          body: [
            'We use your information to process and deliver your orders, provide customer support, send order updates via email or WhatsApp, and — with your consent — share news about new arrivals and offers.',
          ],
        },
        {
          heading: 'Sharing Your Information',
          body: [
            'We share your details only with the courier partners required to deliver your order. We never sell your personal information to third parties.',
          ],
        },
        {
          heading: 'Cookies',
          body: [
            'Our website uses cookies and local storage to keep items in your cart, remember your login session, and improve your browsing experience. You can disable cookies in your browser, though some features may not work as intended.',
          ],
        },
        {
          heading: 'Your Rights',
          body: [
            'You may request access to, correction of, or deletion of your personal data at any time by contacting us. You can also unsubscribe from marketing emails using the link in any newsletter.',
          ],
        },
      ]}
    />
  );
}
