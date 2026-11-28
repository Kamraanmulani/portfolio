import { useEffect, useRef, useState } from 'react';
import { CONTACT_FORM_KEY, EMAIL } from '../data.js';

const TOPICS = ['Job / internship', 'Freelance project', 'Collaboration', 'Just saying hi'];
const MAX = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Status lines shown while sending, in the voice of the hero's retrieval log.
const STEPS = ['Validating fields', 'Embedding your message', 'Routing to Kamraan'];

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Tell me what to call you.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email doesn’t look right.';
  if (!v.topic) e.topic = 'Pick whichever fits best.';
  if (v.message.trim().length < 10) e.message = 'A couple of sentences helps (10+ characters).';
  return e;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function deliver(v) {
  if (!CONTACT_FORM_KEY) {
    // No form service configured yet: hand off to the visitor's email app.
    const subject = encodeURIComponent(`[kamraan.in] ${v.topic} from ${v.name}`);
    const body = encodeURIComponent(`${v.message}\n\n${v.name}\n${v.email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    return 'mailto';
  }
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: CONTACT_FORM_KEY,
      subject: `[kamraan.in] ${v.topic} from ${v.name}`,
      from_name: 'kamraan.in contact form',
      name: v.name,
      email: v.email,
      replyto: v.email,
      topic: v.topic,
      message: v.message,
      botcheck: v.botcheck,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.message || 'Send failed');
  return 'sent';
}

function Field({ n, id, label, error, children }) {
  return (
    <div className={'cf-field' + (error ? ' has-error' : '')}>
      <label htmlFor={id} className="cf-label"><span className="cf-num">{n}</span>{label}</label>
      <div className="cf-control">{children}</div>
      <div className="cf-error" id={id + '-err'} role="alert">{error || ''}</div>
    </div>
  );
}

export default function ContactForm() {
  const empty = { name: '', email: '', topic: '', message: '', botcheck: '' };
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState(false);
  const [phase, setPhase] = useState('idle'); // idle | sending | sent | mailto | failed
  const [step, setStep] = useState(0);
  const card = useRef(null);
  const msgRef = useRef(null);

  const set = (k) => (e) => {
    const next = { ...v, [k]: k === 'message' ? e.target.value.slice(0, MAX) : e.target.value };
    setV(next);
    if (touched) setErrors(validate(next));
  };

  // Slide the card in the first time it scrolls into view.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    if (inView) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(card.current);
    return () => io.disconnect();
  }, [inView]);

  // Grow the textarea with its content.
  useEffect(() => {
    const el = msgRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.max(132, el.scrollHeight) + 'px';
  }, [v.message, phase]);

  const submit = async (e) => {
    e.preventDefault();
    if (phase === 'sending') return;
    setTouched(true);
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      // Restart the shake animation even if it ran on the last attempt.
      const form = card.current.querySelector('form');
      form.classList.remove('cf-shake');
      void form.offsetWidth;
      form.classList.add('cf-shake');
      const first = card.current.querySelector(`[name="${Object.keys(errs)[0]}"]`);
      if (first) first.focus();
      return;
    }
    if (v.botcheck) { setPhase('sent'); return; }
    setPhase('sending');
    setStep(0);
    try {
      const run = deliver(v);
      for (let i = 1; i < STEPS.length; i++) { await wait(550); setStep(i); }
      const result = await run;
      await wait(350);
      setPhase(result);
    } catch (err) {
      setPhase('failed');
    }
  };

  const reset = () => { setV(empty); setErrors({}); setTouched(false); setPhase('idle'); };

  const done = phase === 'sent' || phase === 'mailto';
  const count = v.message.length;

  return (
    <div ref={card} className={'cf-card' + (inView ? ' is-in' : ' pre-in') + (done ? ' is-done' : '')}>
      <div className="cf-head">
        <span className="cf-dot" aria-hidden="true"></span>
        <span>New message</span>
        <span className="cf-head-r">to Kamraan Mulani</span>
      </div>

      {done ? (
        <div className="cf-done" aria-live="polite">
          <div className="cf-wipe" aria-hidden="true"></div>
          <span className="cf-big">{phase === 'sent' ? 'Sent.' : 'Almost.'}</span>
          <p className="cf-done-text">
            {phase === 'sent'
              ? <>Thanks, {v.name.split(' ')[0]}. Your message is in my inbox and I’ll reply to <strong>{v.email}</strong>.</>
              : <>Your email app should have opened with the message written for you. Just hit send. If it didn’t open, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
          </p>
          <button type="button" className="btn btn-secondary cf-again" onClick={reset}>Write another →</button>
        </div>
      ) : (
        <form className="cf-form" onSubmit={submit} noValidate>
          <div className="cf-row">
            <Field n="01" id="cf-name" label="Your name" error={errors.name}>
              <input id="cf-name" name="name" className="cf-input" value={v.name} onChange={set('name')} autoComplete="name" placeholder="Ada Lovelace" aria-invalid={!!errors.name} aria-describedby="cf-name-err" disabled={phase === 'sending'} />
            </Field>
            <Field n="02" id="cf-email" label="Your email" error={errors.email}>
              <input id="cf-email" name="email" type="email" className="cf-input" value={v.email} onChange={set('email')} autoComplete="email" placeholder="ada@company.com" aria-invalid={!!errors.email} aria-describedby="cf-email-err" disabled={phase === 'sending'} />
            </Field>
          </div>

          <fieldset className={'cf-field cf-topics' + (errors.topic ? ' has-error' : '')} aria-describedby="cf-topic-err">
            <legend className="cf-label"><span className="cf-num">03</span>What’s it about?</legend>
            <div className="cf-chips">
              {TOPICS.map((t) => (
                <label key={t} className={'cf-chip' + (v.topic === t ? ' is-on' : '')}>
                  <input type="radio" name="topic" value={t} checked={v.topic === t} onChange={set('topic')} disabled={phase === 'sending'} />
                  <span>{t}</span>
                </label>
              ))}
            </div>
            <div className="cf-error" id="cf-topic-err" role="alert">{errors.topic || ''}</div>
          </fieldset>

          <Field n="04" id="cf-message" label="Your message" error={errors.message}>
            <textarea id="cf-message" name="message" ref={msgRef} className="cf-input cf-textarea" value={v.message} onChange={set('message')} placeholder="I’m hiring for… / I’d like to build… / I read your post on…" aria-invalid={!!errors.message} aria-describedby="cf-message-err" disabled={phase === 'sending'} rows={4}></textarea>
            <span className={'cf-count' + (count > MAX * 0.9 ? ' is-near' : '')} aria-hidden="true">{count} / {MAX}</span>
          </Field>

          {/* Honeypot: hidden from people, tempting to bots. */}
          <input type="text" name="botcheck" className="cf-hp" tabIndex={-1} autoComplete="off" value={v.botcheck} onChange={set('botcheck')} aria-hidden="true" />

          <div className="cf-foot">
            <div className="cf-status" aria-live="polite">
              {phase === 'sending' ? (
                <><span className="cf-dot cf-blink" aria-hidden="true"></span>{STEPS[step]}…</>
              ) : phase === 'failed' ? (
                <span className="cf-fail">Couldn’t send that. Try again, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</span>
              ) : (
                <span className="cf-hint">I read every message.</span>
              )}
            </div>
            <button type="submit" className={'btn btn-primary cf-send' + (phase === 'sending' ? ' is-busy' : '')} disabled={phase === 'sending'}>
              <span className="cf-send-label">{phase === 'sending' ? 'Sending' : phase === 'failed' ? 'Try again' : 'Send message'}</span>
              <span className="cf-arrow" aria-hidden="true">→</span>
              {phase === 'sending' && <span className="cf-progress" aria-hidden="true" style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }}></span>}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
