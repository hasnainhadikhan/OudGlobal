import LegalPage from '../components/LegalPage';

export default function ShippingReturnsPage() {
  return (
    <LegalPage
      title="Shipping & Returns"
      intro="Everything you need to know about delivery times, charges, and our return policy."
      updated="July 2026"
      seoTitle="Shipping & Returns — OudGlobal"
      seoDescription="OudGlobal shipping and returns policy — delivery times and charges across Pakistan, free shipping over PKR 15,000, and how to return an order."
      sections={[
        {
          heading: 'Delivery Times',
          body: [
            'Standard delivery takes 3–5 business days within Pakistan. Orders to remote areas may take slightly longer. International orders take 7–14 business days depending on destination and customs.',
          ],
        },
        {
          heading: 'Shipping Charges',
          body: [
            'A flat shipping fee of PKR 800 applies to orders under PKR 15,000. Enjoy free shipping on all orders of PKR 15,000 and above within Pakistan.',
          ],
        },
        {
          heading: 'Order Tracking',
          body: [
            'Once your order ships, you will receive a tracking link via email and WhatsApp (if a number was provided at checkout). You can also view order status in your account.',
          ],
        },
        {
          heading: 'Returns & Exchanges',
          body: [
            'We accept returns on unopened, unused products within 14 days of delivery. To start a return, contact us with your order number.',
            'For hygiene reasons, opened testers and pure-oil attars cannot be returned unless faulty.',
          ],
        },
        {
          heading: 'Refunds',
          body: [
            'Approved refunds are processed within 7 business days to your original payment method or as store credit. Shipping charges are non-refundable unless the return is due to our error.',
          ],
        },
      ]}
    />
  );
}
