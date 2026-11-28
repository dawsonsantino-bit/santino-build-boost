import { createContext, useContext, useEffect, useState, type ReactNode, type FormEvent } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { ArrowUpRight, ChevronDown, Menu, Phone, Mail, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { business, industries, tiers, requestSelection, type RequestMode, type Tier } from '@/lib/site-data';

const LeadContext = createContext<{ openForm: (mode: RequestMode, tier?: Tier) => void }>({ openForm: () => {} });
export function useLead() { return useContext(LeadContext); }
const nav = [{ name: 'Features', path: '/features' }, { name: 'Industries', path: '/industries' }, { name: 'Pricing', path: '/pricing' }, { name: 'FAQ', path: '/faq' }] as const;
export function Logo() { return <Link to="/" aria-label="SantinoTech home" className="flex shrink-0 items-center gap-2.5"><span className="grid size-8 place-items-center rounded bg-primary font-mono text-xs font-semibold text-primary-foreground">ST</span><span className="font-display text-lg font-semibold">Santino<span className="text-primary">Tech</span></span></Link>; }

export function SiteShell({ children }: { children: ReactNode }) {
  const [selection, setSelection] = useState<{ mode: RequestMode; tier: Tier | '' }>({ mode: 'demo', tier: '' });
  const [shrunk, setShrunk] = useState(false);
  const pathname = useLocation({ select: location => location.pathname });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', message: '' });
  useEffect(() => {
    const update = () => setShrunk(window.scrollY > 40);
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.06 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => { observer.disconnect(); document.documentElement.classList.remove('motion-ready'); };
  }, [pathname]);
  function openForm(mode: RequestMode, tier?: Tier) {
    setSelection(requestSelection(mode, tier)); setSent(false); setError(false);
    document.getElementById('contact-form')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => document.getElementById('contact-name')?.focus({ preventScroll: true }), 500);
  }
  async function handleSubmit(event: FormEvent) {
    event.preventDefault(); if (sending) return;
    setSending(true); setError(false);
    const type = selection.mode === 'demo' ? 'Demo request' : 'Quote request';
    try {
      const response = await fetch('https://formsubmit.co/ajax/dawson.santino@gmail.com', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: `[SantinoTech] ${type} — ${form.name}`, _template: 'table', _captcha: 'false', _replyto: form.email, Type: type, Tier: selection.tier || 'Not selected', Name: form.name, Company: form.company || '—', Phone: form.phone || '—', Email: form.email, Message: form.message || '—' }),
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok || (json.success !== true && json.success !== 'true')) throw new Error('send failed');
      setSent(true); setForm({ name: '', company: '', phone: '', email: '', message: '' });
    } catch { setError(true); } finally { setSending(false); }
  }
  return <LeadContext.Provider value={{ openForm }}>
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-background focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className={`site-container flex items-center justify-between gap-4 transition-[height] duration-300 ${shrunk ? 'h-16' : 'h-20'}`}>
          <Logo />
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {nav.slice(0, 2).map(item => <Button key={item.path} variant="ghost" asChild className="text-muted-foreground"><Link to={item.path} activeProps={{ className: 'text-primary' }}>{item.name}</Link></Button>)}
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" className="text-muted-foreground">Compare <ChevronDown /></Button></DropdownMenuTrigger><DropdownMenuContent align="start"><DropdownMenuItem asChild><Link to="/compare">All platforms</Link></DropdownMenuItem><DropdownMenuItem asChild><Link to="/compare/gohighlevel">vs GoHighLevel</Link></DropdownMenuItem><DropdownMenuItem asChild><Link to="/compare/salesforce">vs Salesforce</Link></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
            {nav.slice(2).map(item => <Button key={item.path} variant="ghost" asChild className="text-muted-foreground"><Link to={item.path} activeProps={{ className: 'text-primary' }}>{item.name}</Link></Button>)}
          </nav>
          <div className="flex items-center gap-4">
            <a href={business.phoneHref} className="hidden items-center gap-2 whitespace-nowrap font-mono text-xs hover:text-primary lg:flex"><Phone className="size-3.5 text-primary" />{business.phone}</a>
            <Button className="primary-glow hidden sm:inline-flex" onClick={() => openForm('demo')}>Free demo <ArrowUpRight /></Button>
            <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="icon" aria-label="Open navigation" className="lg:hidden"><Menu /></Button></DropdownMenuTrigger><DropdownMenuContent align="end" className="min-w-56">
              {nav.map(item => <DropdownMenuItem key={item.path} asChild><Link to={item.path}>{item.name}</Link></DropdownMenuItem>)}
              <DropdownMenuItem asChild><Link to="/compare">Compare all platforms</Link></DropdownMenuItem><DropdownMenuItem asChild><Link to="/compare/gohighlevel">vs GoHighLevel</Link></DropdownMenuItem><DropdownMenuItem asChild><Link to="/compare/salesforce">vs Salesforce</Link></DropdownMenuItem><DropdownMenuItem onSelect={() => openForm('demo')}>Free demo</DropdownMenuItem>
            </DropdownMenuContent></DropdownMenu>
          </div>
        </div>
      </header>
      <main id="main-content">{children}
        <section className="border-t border-border bg-graphite section-space">
          <div className="site-container grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="reveal">
              <p className="mb-4 font-mono text-xs text-primary">/ 10 — LET’S BUILD</p>
              <h2 className="section-heading max-w-lg">Your workflow.<br />Your CRM.<br /><span className="text-primary">Your software.</span></h2>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">Tell us where your current tools fall short. Start with a free 30-minute call and a CRM demo tailored to your business.</p>
              <div className="mt-8 space-y-4">
                <a href={business.phoneHref} className="flex items-center gap-3 font-display text-2xl font-semibold hover:text-primary"><Phone className="size-5 text-primary" />{business.phone}</a>
                <a href={`mailto:${business.email}`} className="flex items-center gap-3 break-all text-sm hover:text-primary"><Mail className="size-5 shrink-0 text-primary" />{business.email}</a>
              </div>
              <p className="mt-8 font-mono text-xs leading-relaxed text-muted-foreground">Allen, TX · Local in DFW. Remote nationwide.<br />No long-term contract. No per-seat fees.</p>
              <Button variant="outline" className="mt-6" onClick={() => openForm('quote')}>Get a quote <ArrowRight /></Button>
            </div>
            <div id="contact-form" className="scroll-mt-24 rounded-lg border border-border bg-background p-5 sm:p-8">
              <div className="mb-6 flex gap-2" role="group" aria-label="Request type"><Button variant={selection.mode === 'demo' ? 'default' : 'outline'} onClick={() => { setSelection(requestSelection('demo')); setSent(false); setError(false); }}>Demo request</Button><Button variant={selection.mode === 'quote' ? 'default' : 'outline'} onClick={() => { setSelection(requestSelection('quote')); setSent(false); setError(false); }}>Quote request</Button></div>
              <form onSubmit={handleSubmit} className="space-y-4">
                {selection.mode === 'quote' && <div><p className="mb-2 text-xs text-muted-foreground">CRM tier</p><DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" className="w-full justify-between" aria-label="CRM tier">{selection.tier || 'Not sure yet'}<ChevronDown /></Button></DropdownMenuTrigger><DropdownMenuContent className="min-w-60">{tiers.map(tier => <DropdownMenuItem key={tier.name} onSelect={() => setSelection({ mode: 'quote', tier: tier.name })}>{tier.name}</DropdownMenuItem>)}<DropdownMenuItem onSelect={() => setSelection({ mode: 'quote', tier: '' })}>Not sure yet</DropdownMenuItem></DropdownMenuContent></DropdownMenu></div>}
                <div className="grid gap-4 sm:grid-cols-2">{(['name', 'company', 'phone', 'email'] as const).map(field => <label key={field} className="block text-xs text-muted-foreground"><span className="capitalize">{field}</span>{(field === 'name' || field === 'email') && ' *'}<input id={field === 'name' ? 'contact-name' : `contact-${field}`} name={field} required={field === 'name' || field === 'email'} type={field === 'email' ? 'email' : field === 'phone' ? 'tel' : 'text'} autoComplete={field === 'company' ? 'organization' : field === 'phone' ? 'tel' : field} value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })} className="form-field" /></label>)}</div>
                <label className="block text-xs text-muted-foreground">{selection.mode === 'demo' ? 'What do you want to see in the demo?' : 'Tell us about the project'}<textarea name="message" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="form-field resize-y" /></label>
                {sent ? <div role="status" className="flex items-start gap-3 rounded-md border border-success/30 bg-success-surface p-4 text-sm text-success"><CheckCircle2 className="size-5 shrink-0" />Request sent. We’ll be in touch — or call/text 469-545-4459.</div> : <><div role="alert" className={error ? 'rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm' : 'hidden'}>Couldn’t send right now. Please <a href={business.phoneHref} className="underline">call or text 469-545-4459</a> or <a href={`mailto:${business.email}`} className="underline">email dawson.santino@gmail.com</a>.</div><Button type="submit" disabled={sending} className="primary-glow h-12 w-full">{sending ? <><Loader2 className="animate-spin" />Sending…</> : <>{selection.mode === 'demo' ? 'Send demo request' : 'Send quote request'}<ArrowUpRight /></>}</Button></>}
                <p className="text-xs leading-relaxed text-muted-foreground">By submitting, you agree to be contacted about your request. <Link to="/privacy" className="underline hover:text-primary">Privacy Policy</Link></p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border pb-24 pt-14 lg:pb-8">
        <div className="site-container">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div><Logo /><p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">Software built around your business.<br />Ownership built in.</p></div>
            <div><p className="mb-4 font-mono text-xs text-primary">EXPLORE</p><div className="flex flex-col items-start gap-3 text-sm text-muted-foreground">{nav.map(item => <Link key={item.path} to={item.path} className="hover:text-foreground">{item.name}</Link>)}<Link to="/compare" className="hover:text-foreground">Compare platforms</Link><Link to="/compare/gohighlevel" className="hover:text-foreground">vs GoHighLevel</Link><Link to="/compare/salesforce" className="hover:text-foreground">vs Salesforce</Link></div></div>
            <div><p className="mb-4 font-mono text-xs text-primary">INDUSTRIES</p><div className="flex flex-col items-start gap-3 text-sm text-muted-foreground">{industries.map(item => <Link key={item.path} to={item.path} className="hover:text-foreground">{item.name} CRM</Link>)}</div></div>
            <div><p className="mb-4 font-mono text-xs text-primary">LET’S TALK</p><a href={business.phoneHref} className="block text-lg hover:text-primary">{business.phone}</a><a href={`mailto:${business.email}`} className="mt-3 block break-all text-sm text-muted-foreground hover:text-primary">{business.email}</a><p className="mt-4 text-sm leading-relaxed text-muted-foreground">{business.serviceArea}</p></div>
          </div>
          <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted-foreground"><span>© 2026 {business.legalName}</span><Link to="/privacy" className="hover:text-primary">Privacy Policy</Link></div>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-50 flex gap-3 border-t border-border bg-background/95 px-5 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur lg:hidden"><Button asChild variant="outline" className="h-11 flex-1"><a href={business.phoneHref}><Phone />Call</a></Button><Button className="primary-glow h-11 flex-1" onClick={() => openForm('demo')}>Free demo <ArrowUpRight /></Button></div>
    </div>
  </LeadContext.Provider>;
}
