const messages = [
  'FREE SHIPPING ON ORDERS OVER PKR 15,000',
  'AUTHENTIC ORIENTAL FRAGRANCES',
  'FREE SHIPPING ON ORDERS OVER PKR 15,000',
  'AUTHENTIC ORIENTAL FRAGRANCES',
];

export default function AnnouncementBar() {
  return (
    <div className="bg-black text-white overflow-hidden h-9 flex items-center">
      <div className="ticker-track">
        {[...messages, ...messages].map((msg, i) => (
          <span key={i} className="whitespace-nowrap text-[11px] tracking-[0.22em] uppercase font-medium px-10">
            {msg}
            <span className="mx-8 opacity-40">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
