import { useState } from 'react';
import { useInView } from '../../hooks/useInView';

function PhoneIcon() {
  return <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.7h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.1a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
}
function MailIcon() {
  return <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>;
}
function MapPinIcon() {
  return <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>;
}
function ClockIcon() {
  return <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>;
}
function SendIcon() {
  return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>;
}

const infoCards = [
  { icon: PhoneIcon, title: 'Call Us', lines: ['+1 (800) 555-GEAR', '+1 (800) 555-4327'], color: 'from-blue-500 to-blue-700' },
  { icon: MailIcon, title: 'Email Us', lines: ['support@soundscape.com', 'sales@soundscape.com'], color: 'from-purple-500 to-purple-700' },
  { icon: MapPinIcon, title: 'Visit Us', lines: ['1234 Music Avenue', 'Los Angeles, CA 90001'], color: 'from-red to-orange-600' },
  { icon: ClockIcon, title: 'Hours', lines: ['Mon-Fri: 9AM – 8PM', 'Sat-Sun: 10AM – 6PM'], color: 'from-indigo-500 to-indigo-700' },
];

const subjects = ['General Inquiry', 'Order Support', 'Product Questions', 'Returns & Refunds', 'Wholesale'];

export default function Contact() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <section id="contact" className="section-pad bg-dark relative overflow-hidden">
      {/* Subtle bg glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div
          ref={ref}
          className="text-center mb-12"
          style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
        >
          <div className="inline-block bg-dark-card border border-white/10 rounded-full px-5 py-2 text-white/50 text-xs font-heading tracking-[0.3em] uppercase mb-6">
            Contact
          </div>
          <h2 className="font-heading font-extrabold uppercase text-4xl md:text-5xl mb-4">
            Get In <span className="text-red">Touch</span>
          </h2>
          <p className="text-white/50 text-sm max-w-md mx-auto leading-relaxed">
            Have questions about an instrument? Need expert advice? Our team of professional musicians is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left — Form */}
          <div className="lg:col-span-3 bg-dark-card border border-white/8 rounded-xl p-7">
            {/* Form header */}
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-logo-gradient flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <h3 className="font-heading font-bold uppercase tracking-wider text-white text-sm">Send a Message</h3>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white/50 text-xs mb-1.5 block">First Name</label>
                  <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="John"
                    className="w-full bg-dark-surface border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-red/50 transition-colors" />
                </div>
                <div>
                  <label className="text-white/50 text-xs mb-1.5 block">Last Name</label>
                  <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe"
                    className="w-full bg-dark-surface border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-red/50 transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-white/50 text-xs mb-1.5 block">Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com"
                  className="w-full bg-dark-surface border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-red/50 transition-colors" />
              </div>
              <div>
                <label className="text-white/50 text-xs mb-1.5 block">Subject</label>
                <select name="subject" value={form.subject} onChange={handleChange}
                  className="w-full bg-dark-surface border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-red/50 transition-colors appearance-none cursor-pointer">
                  <option value="">Select a topic</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-white/50 text-xs mb-1.5 block">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} placeholder="How can we help you?" rows={5}
                  className="w-full bg-dark-surface border border-white/10 rounded-lg px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-red/50 transition-colors resize-none" />
              </div>
              <button className="w-full btn-red justify-center rounded-lg py-3.5">
                <SendIcon /> Send Message
              </button>
            </div>
          </div>

          {/* Right — Info cards + map */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              {infoCards.map(({ icon: Icon, title, lines, color }) => (
                <div key={title} className="bg-dark-card border border-white/8 rounded-xl p-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-3`}>
                    <Icon />
                  </div>
                  <p className="font-heading font-bold uppercase tracking-wider text-white text-xs mb-2">{title}</p>
                  {lines.map(l => <p key={l} className="text-white/50 text-xs leading-relaxed">{l}</p>)}
                </div>
              ))}
            </div>
            {/* Store card */}
            <div className="flex-1 bg-dark-card border border-white/8 rounded-xl p-6 flex flex-col items-center justify-center text-center min-h-[140px]">
              <div className="w-10 h-10 rounded-full bg-red/10 border border-red/20 flex items-center justify-center mb-3">
                <MapPinIcon />
              </div>
              <p className="text-white font-heading font-bold text-sm mb-1">SoundScape Flagship Store</p>
              <p className="text-white/45 text-xs mb-4">1234 Music Avenue, Los Angeles</p>
              <button className="border border-white/20 hover:border-white/50 text-white text-xs font-heading tracking-wider px-4 py-2 rounded-lg transition-colors">
                Get Directions
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
