import { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Send, Music2 } from 'lucide-react';
import FadeIn from '../components/FadeIn';

const WHATSAPP_URL = 'https://wa.me/2348116354898?text=Hi!%20I\'d%20like%20to%20inquire%20about%20a%20cake';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="section-label mb-3">Get in Touch</p>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate mb-4">
              Contact Us
            </h1>
            <p className="text-muted max-w-md mx-auto leading-relaxed">
              Have a question or want to place an order? We'd love to hear from you.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <FadeIn>
            <div>
              <h2 className="text-xl font-heading font-bold text-chocolate mb-8">
                Reach out anytime
              </h2>

              <div className="space-y-6 mb-10">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-full bg-green-light flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-green" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-chocolate text-sm mb-0.5 group-hover:text-rose transition-colors">WhatsApp</p>
                    <p className="text-muted text-sm">0811 635 4898</p>
                    <p className="text-xs text-muted/40 mt-1">Fastest way to reach us</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-rose-50 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-rose" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-chocolate text-sm mb-0.5">Email</p>
                    <p className="text-muted text-sm">hello@mhidecakes.com</p>
                  </div>
                </div>

                <a href="https://www.instagram.com/irem41779?igsh=NGdtdDg4d2p3MDVt" target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-full bg-rose-50 flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-5 h-5 text-rose" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-chocolate text-sm mb-0.5 group-hover:text-rose transition-colors">Instagram</p>
                    <p className="text-muted text-sm">@mhidecakes</p>
                  </div>
                </a>

                <a href="https://www.tiktok.com/@mhidescakesandsuprise1?_r=1&_t=ZS-95E1LRrwOii" target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-full bg-rose-50 flex items-center justify-center flex-shrink-0">
                    <Music2 className="w-5 h-5 text-rose" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-chocolate text-sm mb-0.5 group-hover:text-rose transition-colors">TikTok</p>
                    <p className="text-muted text-sm">@mhidescakesandsuprise1</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-gold-light flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-semibold text-chocolate text-sm mb-0.5">Location</p>
                    <p className="text-muted text-sm">123 Baker St, Sweet City</p>
                  </div>
                </div>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp px-8 py-3.5"
              >
                <Phone className="w-4 h-4" strokeWidth={2} />
                Message on WhatsApp
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-7 sm:p-9 shadow-sm">
              <h3 className="font-heading font-semibold text-lg text-chocolate mb-6">Send a Message</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-green-light flex items-center justify-center">
                    <Send className="w-6 h-6 text-green" strokeWidth={1.5} />
                  </div>
                  <h4 className="font-heading font-semibold text-chocolate mb-2">Message Sent!</h4>
                  <p className="text-sm text-muted">We'll get back to you as soon as possible.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                    className="text-rose text-sm font-medium mt-4 hover:underline">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-xs font-semibold text-muted/60 uppercase tracking-widest mb-2 block">Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted/60 uppercase tracking-widest mb-2 block">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-field"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-muted/60 uppercase tracking-widest mb-2 block">Message</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="input-field resize-none"
                      placeholder="Tell us about your cake idea..."
                      rows={5}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full py-3.5">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
