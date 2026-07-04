import { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, Clock, ChevronDown } from 'lucide-react';
import { useSEO } from '../lib/seo';
import { Newsletter } from '../components/common/Newsletter';

const faqs = [
  {
    question: 'How long does shipping take?',
    answer: 'Standard delivery takes 3–5 business days within Pakistan. International orders take 7–14 business days depending on destination and customs.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We accept returns on unopened, unused products within 14 days of delivery. Contact us to initiate a return.',
  },
  {
    question: 'Can I track my order?',
    answer: "Yes. Once your order ships, you'll receive a tracking link via email and WhatsApp (if provided at checkout).",
  },
];

const inputCls =
  'w-full border border-black/20 bg-white px-4 py-3 text-sm focus:outline-none focus:border-[color:var(--gold)] transition-colors';

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  useSEO({
    title: 'Contact OudGlobal — Buy Arabian Oud Perfume in Pakistan',
    description:
      'Contact OudGlobal for Arabian oud perfume orders, oud perfume price in Pakistan, WhatsApp support and boutique visits in Karachi.',
    keywords: 'oud global contact, oud perfume price in pakistan, arabian oud pakistan, buy oud perfume',
  });

  return (
    <div>
      {/* ── Contact content ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[11px] tracking-[0.4em] uppercase text-black/50 mb-3">We're Here to Help</p>
          <h1 className="font-display text-4xl md:text-5xl font-normal uppercase">CONTACT</h1>
          <p className="text-sm text-muted mt-3 max-w-md mx-auto leading-7">
            Questions about our Arabian oud perfumes? Reach out via the form, WhatsApp, or visit us in person.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — form card */}
          <div className="bg-cream p-8 sm:p-10">
            <h2 className="font-display text-2xl font-normal uppercase mb-1">Send a Message</h2>
            <p className="text-sm text-muted mb-8">We usually reply within one business day.</p>
            {sent ? (
              <div className="py-10 text-center">
                <p className="text-sm font-semibold tracking-widest uppercase text-[color:var(--gold)]">
                  Message sent ✓
                </p>
                <p className="text-sm text-muted mt-2">Thank you — we'll be in touch soon.</p>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="firstName" className="block text-[11px] uppercase tracking-[0.25em] mb-2 text-black/60">First Name</label>
                    <input id="firstName" type="text" required className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-[11px] uppercase tracking-[0.25em] mb-2 text-black/60">Last Name</label>
                    <input id="lastName" type="text" className={inputCls} />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-[11px] uppercase tracking-[0.25em] mb-2 text-black/60">Email</label>
                  <input id="email" type="email" required className={inputCls} />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-[11px] uppercase tracking-[0.25em] mb-2 text-black/60">Phone (optional)</label>
                  <input id="phone" type="tel" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="message" className="block text-[11px] uppercase tracking-[0.25em] mb-2 text-black/60">Message</label>
                  <textarea id="message" rows={5} required className={`${inputCls} resize-none`} />
                </div>
                <button
                  type="submit"
                  className="w-full bg-black text-white text-[11px] uppercase tracking-[0.3em] px-8 py-4 hover:bg-[color:var(--gold)] hover:text-black transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right — info + FAQs */}
          <div>
            <h2 className="font-display text-2xl font-normal uppercase mb-6">Get in Touch</h2>
            <div className="space-y-4 mb-12">
              <a href="tel:+923001234567" className="flex items-center gap-4 group border border-black/10 p-4 hover:border-[color:var(--gold)] transition-colors">
                <div className="w-10 h-10 bg-black text-white grid place-items-center shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted">Phone</p>
                  <p className="text-sm font-semibold group-hover:text-[color:var(--gold)] transition-colors">+92 300 123 4567</p>
                </div>
              </a>
              <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group border border-black/10 p-4 hover:border-[color:var(--gold)] transition-colors">
                <div className="w-10 h-10 bg-black text-white grid place-items-center shrink-0">
                  <MessageCircle size={16} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted">WhatsApp</p>
                  <p className="text-sm font-semibold group-hover:text-[color:var(--gold)] transition-colors">Chat with us instantly</p>
                </div>
              </a>
              <a href="mailto:hello@oudglobal.com" className="flex items-center gap-4 group border border-black/10 p-4 hover:border-[color:var(--gold)] transition-colors">
                <div className="w-10 h-10 bg-black text-white grid place-items-center shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted">Email</p>
                  <p className="text-sm font-semibold group-hover:text-[color:var(--gold)] transition-colors">hello@oudglobal.com</p>
                </div>
              </a>
              <div className="flex items-center gap-4 border border-black/10 p-4">
                <div className="w-10 h-10 bg-black text-white grid place-items-center shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted">Head Office</p>
                  <p className="text-sm font-semibold">Zamzama Boulevard, DHA Phase V, Karachi</p>
                </div>
              </div>
              <div className="flex items-center gap-4 border border-black/10 p-4">
                <div className="w-10 h-10 bg-black text-white grid place-items-center shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted">Service Hours</p>
                  <p className="text-sm font-semibold">Saturday – Thursday, 10:00 – 22:00 PKT</p>
                </div>
              </div>
            </div>

            {/* FAQs */}
            <h2 className="font-display text-2xl font-normal uppercase mb-4">FAQs</h2>
            <div className="divide-y divide-black/10 border-t border-black/10">
              {faqs.map((faq, i) => (
                <div key={i}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between py-4 text-sm font-semibold text-left hover:text-[color:var(--gold)] transition-colors"
                  >
                    {faq.question}
                    <ChevronDown
                      size={15}
                      className={`shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openFaq === i && <p className="pb-4 text-sm text-muted leading-7">{faq.answer}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Visit us — real Google Map ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-8">
          <p className="text-[11px] tracking-[0.4em] uppercase text-black/50 mb-3">Visit Us</p>
          <h2 className="font-display text-3xl md:text-4xl font-normal uppercase">OUR KARACHI FLAGSHIP</h2>
          <p className="text-sm text-muted mt-3">Zamzama Boulevard, DHA Phase V, Karachi</p>
        </div>
        <div className="overflow-hidden border border-black/10">
          <iframe
            title="OudGlobal — Karachi Flagship location"
            src="https://www.google.com/maps?q=Zamzama+Boulevard,+DHA+Phase+V,+Karachi&output=embed"
            className="w-full h-[380px] md:h-[440px]"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
