import { FormEvent, useState } from 'react';
import { m } from 'motion/react';
import { Mail, Phone, Send, Github, Linkedin, FileText, CheckCircle2, AlertCircle, Loader2, Copy, Check, MessageCircle } from 'lucide-react';
import Gojo4 from '../image/Gojo4.jpg';
import { useLanguage } from '../LanguageContext';
import { profile, cv } from '../data/profile';
import SectionHeading from './SectionHeading';

const inputClass =
  'w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-jjk-purple focus:ring-2 focus:ring-jjk-purple/30 transition-colors disabled:opacity-60';
const labelClass = 'block text-sm font-bold uppercase tracking-widest text-gray-300';

type SubmitStatus = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const { content } = useLanguage();
  const c = content.contact;
  const [form, setForm] = useState({ name: '', email: '', message: '', honey: '' });
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* si el navegador no permite clipboard, el enlace mailto sigue disponible */
    }
  };

  const subjectText = `${c.mailSubject}: ${form.name.trim() || 'Portafolio'}`;
  const bodyText = `${form.message.trim()}\n\nDe: ${form.name.trim()}\nCorreo: ${form.email.trim()}`;

  const mailtoFallbackHref = `mailto:${profile.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

  /**
   * Si existe VITE_WEB3FORMS_KEY, envía directamente vía Web3Forms (con timeout de 10s).
   * Si aún no está configurada, abre Gmail con el mensaje listo para enviar al instante
   * sin quedarse cargando.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    if (form.honey) {
      setStatus('success');
      return;
    }

    if (!profile.web3formsKey) {
      window.open(gmailComposeHref, '_blank', 'noopener,noreferrer');
      setStatus('success');
      setForm({ name: '', email: '', message: '', honey: '' });
      return;
    }

    setStatus('sending');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          subject: subjectText,
          from_name: form.name.trim(),
          botcheck: false,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error('Submit failed');
      }

      setStatus('success');
      setForm({ name: '', email: '', message: '', honey: '' });
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const update = (field: keyof typeof form) => (event: { target: { value: string } }) => {
    if (status === 'success' || status === 'error') setStatus('idle');
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const whatsappHref = `${profile.whatsappBase}?text=${encodeURIComponent(c.whatsappMessage)}`;

  const resourceLinks = [
    { href: profile.github, label: 'GitHub', icon: Github },
    { href: profile.linkedin, label: 'LinkedIn', icon: Linkedin },
    { href: whatsappHref, label: c.whatsapp, icon: MessageCircle },
    ...(cv.available
      ? [
          { href: cv.es, label: c.cvEs, icon: FileText },
          { href: cv.en, label: c.cvEn, icon: FileText },
        ]
      : []),
  ];

  const isSending = status === 'sending';

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="section-lazy py-24 px-6 relative overflow-hidden"
    >
      <img
        src={Gojo4}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(500px,100vw)] h-[500px] bg-jjk-purple/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <SectionHeading id="contacto-title" start={c.titleStart} accent={c.titleAccent} subtitle={c.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <m.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-black/70 p-6 sm:p-8 rounded-2xl border border-jjk-blue/60 shadow-2xl shadow-jjk-blue/30 backdrop-blur-md">
              <h3 className="text-2xl font-bold mb-6 text-jjk-blue glow-blue">{c.infoHeading}</h3>

              <ul className="space-y-6">
                <li className="flex items-center justify-between gap-3">
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-4 group min-w-0">
                    <span className="p-3 bg-jjk-blue/10 rounded-lg text-jjk-blue group-hover:bg-jjk-blue group-hover:text-white transition-colors shrink-0">
                      <Mail className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-gray-400 uppercase tracking-widest font-bold">{c.email}</span>
                      <span className="block text-base sm:text-lg font-medium break-all group-hover:text-jjk-blue transition-colors">
                        {profile.email}
                      </span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? c.copied : c.copyEmail}
                    title={copied ? c.copied : c.copyEmail}
                    className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-700 text-xs font-semibold text-gray-300 hover:border-jjk-blue hover:text-white transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-400">{c.copied}</span>
                      </>
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </li>

                <li>
                  <a href={profile.phoneHref} className="flex items-center gap-4 group">
                    <span className="p-3 bg-jjk-purple/10 rounded-lg text-jjk-purple group-hover:bg-jjk-purple group-hover:text-white transition-colors">
                      <Phone className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs text-gray-400 uppercase tracking-widest font-bold">{c.phone}</span>
                      <span className="block text-base sm:text-lg font-medium group-hover:text-jjk-purple transition-colors">
                        {profile.phone}
                      </span>
                    </span>
                  </a>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-gray-800">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-4">{c.networksHeading}</p>
                <ul className="flex flex-wrap gap-3">
                  {resourceLinks.map(({ href, label, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-700 text-sm font-bold text-gray-200 hover:border-jjk-blue hover:text-jjk-blue transition-colors"
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" /> {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <blockquote className="p-6 sm:p-8 border-l-4 border-jjk-purple bg-black/70 text-white italic shadow-2xl shadow-jjk-purple/20 backdrop-blur-md rounded-r-lg">
              "{c.quote}"
            </blockquote>
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.4 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-black/70 p-6 sm:p-8 rounded-2xl border border-jjk-purple/60 shadow-2xl shadow-jjk-purple/30 backdrop-blur-md space-y-6"
            >
              {/* Campo honeypot oculto para prevenir spam */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={form.honey}
                onChange={update('honey')}
                className="hidden"
                aria-hidden="true"
              />

              <div className="space-y-2">
                <label htmlFor="contact-name" className={labelClass}>{c.name}</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  disabled={isSending}
                  autoComplete="name"
                  value={form.name}
                  onChange={update('name')}
                  placeholder={c.placeholders.name}
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-email" className={labelClass}>{c.email}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={isSending}
                  autoComplete="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder={c.placeholders.email}
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className={labelClass}>{c.message}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  disabled={isSending}
                  value={form.message}
                  onChange={update('message')}
                  placeholder={c.placeholders.message}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <m.button
                type="submit"
                disabled={isSending}
                whileHover={isSending ? undefined : { scale: 1.02 }}
                whileTap={isSending ? undefined : { scale: 0.98 }}
                className="w-full py-4 bg-jjk-purple text-white font-bold rounded-lg border-glow-purple flex items-center justify-center gap-2 shadow-lg shadow-jjk-purple/20 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" /> {c.sending}
                  </>
                ) : (
                  <>
                    {c.submit} <Send className="w-5 h-5" aria-hidden="true" />
                  </>
                )}
              </m.button>

              <div aria-live="polite" className="min-h-[1.25rem]">
                {status === 'success' && (
                  <p className="flex items-center justify-center gap-2 text-sm font-medium text-emerald-400 text-center">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" /> {c.success}
                  </p>
                )}
                {status === 'error' && (
                  <div className="text-sm text-rose-300 text-center space-y-2">
                    <p className="flex items-center justify-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" /> {c.error}
                    </p>
                    <a
                      href={mailtoFallbackHref}
                      className="inline-block underline text-jjk-blue hover:text-white transition-colors font-semibold"
                    >
                      {c.fallbackAction} ({profile.email})
                    </a>
                  </div>
                )}
                {status === 'idle' && (
                  <p className="text-xs text-gray-400 text-center">{c.formNote}</p>
                )}
              </div>
            </form>
          </m.div>
        </div>
      </div>
    </section>
  );
}
