import SiteNav from '../components/SiteNav';
import SiteFooter from '../components/SiteFooter';

export const metadata = { title: 'Pay | StationeryHub' };

const steps = [
  ['Get your quote or invoice', 'Every StationeryHub order starts with a quote or invoice number. No number yet? Ask for an instant quote first.'],
  ['Pay by bank transfer', 'Use the bank details printed on your quote or invoice, in Pula. Use the quote or invoice number as the payment reference.'],
  ['Send your proof of payment', 'Email the proof of payment to sales@stationeryhub.co.bw or send it on WhatsApp. We confirm and arrange delivery or collection.'],
];

export default function PayPage() {
  return (
    <main className="min-h-screen bg-[#f0ede8] text-[#0e0e0e]">
      <SiteNav />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-[#c8481a]">Pay</p>
        <h1 className="mt-2 text-4xl font-black uppercase tracking-tight sm:text-6xl">Pay StationeryHub</h1>
        <p className="mt-4 max-w-2xl text-lg text-black/70">Paying for a quote or an invoice? Follow these three steps. Government and company orders can also pay on their usual purchase order terms.</p>

        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="border border-black/10 bg-white p-6">
              <span className="inline-flex h-9 w-9 items-center justify-center bg-[#c8481a] text-sm font-black text-white">{i + 1}</span>
              <h2 className="mt-4 text-xl font-black uppercase">{t}</h2>
              <p className="mt-2 text-black/70">{d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <section className="bg-[#0e0e0e] p-6 text-[#f0ede8]">
            <h2 className="text-2xl font-black uppercase">Proof of payment</h2>
            <p className="mt-2 text-white/70">Email <b className="text-white">sales@stationeryhub.co.bw</b> or WhatsApp <b className="text-white">+267 75 560 140</b> with your quote or invoice number.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="https://wa.me/26775560140?text=Hi%20StationeryHub%2C%20here%20is%20my%20proof%20of%20payment%20for%20quote%2Finvoice%20no.%20" target="_blank" rel="noopener noreferrer" className="bg-[#25d366] px-5 py-3 text-sm font-black uppercase tracking-widest text-black">Send on WhatsApp</a>
              <a href="mailto:sales@stationeryhub.co.bw?subject=Proof%20of%20payment" className="border border-white/30 px-5 py-3 text-sm font-black uppercase tracking-widest">Email us</a>
            </div>
          </section>
          <section className="border border-black/10 bg-white p-6">
            <h2 className="text-2xl font-black uppercase">No quote yet?</h2>
            <p className="mt-2 text-black/70">Build your list and get prices in minutes, then pay against the quote number.</p>
            <a href="/quote" className="mt-5 inline-block bg-[#0e0e0e] px-5 py-3 text-sm font-black uppercase tracking-widest text-[#f0ede8] hover:bg-[#c8481a]">Get an instant quote</a>
          </section>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
