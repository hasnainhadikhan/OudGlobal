import LegalPage from '../components/LegalPage';

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="The terms that govern your use of the OudGlobal website and your purchases."
      updated="July 2026"
      seoTitle="Terms & Conditions — OudGlobal"
      seoDescription="Read the OudGlobal terms and conditions covering orders, pricing, payment and use of our website for buying Arabian oud perfume in Pakistan."
      sections={[
        {
          heading: 'Acceptance of Terms',
          body: [
            'By accessing or purchasing from oudglobal.com, you agree to these terms and conditions. If you do not agree, please do not use the website.',
          ],
        },
        {
          heading: 'Products & Pricing',
          body: [
            'All prices are listed in Pakistani Rupees (PKR) and are inclusive of applicable taxes unless stated otherwise. We reserve the right to update prices and product availability at any time.',
            'We make every effort to display product colours and details accurately, but actual fragrances and packaging may vary slightly.',
          ],
        },
        {
          heading: 'Orders & Payment',
          body: [
            'Placing an order constitutes an offer to purchase. We reserve the right to accept or decline any order. Accepted payment methods include Cash on Delivery, Bank Transfer, and Card.',
            'Your order is confirmed once you receive an order confirmation from us.',
          ],
        },
        {
          heading: 'Intellectual Property',
          body: [
            'All content on this website — including logos, text, images, and product names — is the property of OudGlobal and may not be reproduced without permission.',
          ],
        },
        {
          heading: 'Limitation of Liability',
          body: [
            'OudGlobal is not liable for any indirect or consequential loss arising from the use of our products or website, to the fullest extent permitted by law.',
          ],
        },
      ]}
    />
  );
}
