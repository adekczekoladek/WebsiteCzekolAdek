import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';

interface Props {
  preselectedTopic: string;
}

const TARGET_EMAIL = 'kontakt@czekoladek.pl';

export const ContactSection: React.FC<Props> = ({ preselectedTopic }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [copiedMail, setCopiedMail] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setMessage((prev) => (prev ? prev : `${preselectedTopic}\n\n`));
    }
  }, [preselectedTopic]);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(TARGET_EMAIL);
    setCopiedMail(true);
    setTimeout(() => setCopiedMail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;

    setStatus('sending');

    try {
      // Statyczna wysyłka przez FormSubmit bez własnego backendu.
      // Przy PIERWSZEJ wysyłce kliknij "Activate Form" w mailu, który przyjdzie na kontakt@czekoladek.pl.
      const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: '[czekoladek.pl] Nowa wiadomość',
          _replyto: email,
          nadawca: name || 'Anonimowy',
          email,
          wiadomosc: message,
        }),
      });

      if (!response.ok) throw new Error('Request failed');

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
    '[czekoladek.pl] Kontakt'
  )}&body=${encodeURIComponent(message)}`;

  return (
    <section id="kontakt" className="border-t border-line py-14 sm:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Lewa kolumna */}
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Kontakt
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
            Napisz wiadomość
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
            Zgłoś temat do analizy, podrzuć pomysł na kolejny kalkulator albo daj znać, jeśli
            widzisz coś do poprawy w wyliczeniach.
          </p>

          <div className="mt-6 border border-line bg-surface p-4">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Adres e-mail
            </span>
            <div className="mt-2 flex items-center justify-between gap-2">
              <a
                href={`mailto:${TARGET_EMAIL}`}
                className="flex items-center gap-2 font-mono text-sm font-semibold text-white hover:underline"
              >
                <Mail className="h-4 w-4 text-muted" />
                {TARGET_EMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 border border-line bg-bg px-2.5 py-1 font-mono text-[11px] text-[#D4D4D4] transition-colors hover:border-[#555] hover:text-white"
              >
                {copiedMail ? (
                  <>
                    <Check className="h-3 w-3 text-gain" />
                    Skopiowano
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Kopiuj
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Prawa kolumna: sam formularz */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="border border-line bg-surface p-5 sm:p-6">
            {/* Honeypot na boty */}
            <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                  >
                    Imię / nick (opcjonalnie)
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="np. @nick lub Jan"
                    className="w-full border border-line bg-bg px-3 py-2.5 text-sm text-white placeholder-[#525252] outline-none focus:border-[#666]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                  >
                    Twój e-mail *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="twoj@mail.pl"
                    className="w-full border border-line bg-bg px-3 py-2.5 text-sm text-white placeholder-[#525252] outline-none focus:border-[#666]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                >
                  Wiadomość *
                </label>
                <textarea
                  id="contact-msg"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Wpisz wiadomość, temat do analizy albo uwagi do kalkulatora..."
                  className="w-full resize-y border border-line bg-bg px-3 py-2.5 text-sm text-white placeholder-[#525252] outline-none focus:border-[#666]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-black transition-colors hover:bg-[#E5E5E5] disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  {status === 'sending' ? 'Wysyłanie...' : 'Wyślij wiadomość'}
                </button>

                <a
                  href={mailtoHref}
                  className="font-mono text-[11px] text-muted underline underline-offset-4 hover:text-white"
                >
                  Otwórz w programie pocztowym
                </a>
              </div>

              {status === 'success' && (
                <div className="border border-gain/40 bg-gain/10 p-3 font-mono text-xs text-gain">
                  Wysłano. Wiadomość trafiła na {TARGET_EMAIL}.
                </div>
              )}

              {status === 'error' && (
                <div className="border border-loss/40 bg-loss/10 p-3 font-mono text-xs text-loss">
                  Nie udało się wysłać automatycznie. Napisz bezpośrednio na{' '}
                  <a href={mailtoHref} className="underline">
                    {TARGET_EMAIL}
                  </a>
                  .
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};