
import { useEffect, useRef, useState } from 'react'

const company = 'Prahas Insurance'
const contacts = [
  ['Quotes and policies', 'Nikita Berade', '', 'prahascare@gmail.com'],
  ['Claims', 'Aniket Pawar', '', 'claims@prahasgroup.in'],
  ['Accounts and ledgers', 'Sheetal Padaya', '', 'prahasaccnts@gmail.com'],
  ['Founder', 'Amit Bhanushali', '+91 9833 74 0011', 'amit@prahasgroup.in'],
]
const offices = [['Head office', 'Vidyavihar, Mumbai'], ['Branch', 'Kalamboli, Navi Mumbai'], ['Branch', 'Vapi, Gujarat']]
const shield = 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-11 3 3 5-5'
const nav = ['Home', 'About', 'Services', 'FAQ', 'Contact']
const services = [
  ['Health', 'Explore cover for medical expenses and unexpected health needs.', 'M12 21S3 15 3 8a5 5 0 0 1 9-2 5 5 0 0 1 9 2c0 7-9 13-9 13Z'],
  ['Motor', 'Find cover for your vehicle and the risks you face on the road.', 'M3 16v-5l3-6h12l3 6v5H3Zm2 0v3m14-3v3M3 11h18m-14 2h2m6 0h2'],
  ['Commercial Vehicle', 'Explore cover for vehicles used to run your business.', 'M2 5h13v12H2zM15 9h3l4 4v4h-7M5 17v3m13-3v3'],
  ['Property', 'Explore cover for buildings, contents and other property.', 'M3 22h18M5 22V3h10v19m0-13h4v13M8 7h4m-4 4h4m-4 4h4'],
  ['Marine', 'Explore protection for goods in transit.', 'M3 13h18l-3 6H6l-3-6Zm4 0V7h10v6m-5-6V3'],
  ['Engineering', 'Find out about cover for machinery, equipment and engineering projects.', 'M3 21h18M5 21V7h14v14M8 7V3h8v4M9 12h6m-6 4h6'],
  ['Liability', 'Explore cover for eligible claims arising from legal liability to others.', shield],
]
const benefits = [
  ['12+ years of experience', 'In-depth knowledge of the general insurance industry.'],
  ['Strong business network', 'Serving customers and businesses across India.'],
  ['Expert guidance', 'Helping customers choose cover based on their requirements.'],
  ['12+ leading insurance partners', 'More choice when comparing insurance solutions.'],
  ['Competitive premiums', 'Value-driven options through our insurance network.'],
  ['Dedicated claims support', 'Assistance from notifying the insurer through to settlement.'],
  ['Transparent approach', 'Honesty, clarity and professionalism in every interaction.'],
  ['Personalised service', 'Reliable support that helps build long-term relationships.'],
]
const goals = ['Medical expenses', 'My vehicle', 'Commercial vehicles', 'Property', 'Goods in transit', 'Machinery and projects', 'Business liability']
const purpose = [
  ['Our vision', 'To become one of India’s most trusted and preferred insurance solution providers by delivering innovative, transparent and customer-focused insurance services.'],
  ['Our mission', 'To simplify insurance for everyone by providing the right coverage, expert guidance, competitive solutions and dependable claims assistance while maintaining the highest standards of integrity and professionalism.'],
]
const faqs = [
  ['What should I compare before choosing a policy?', 'Look beyond the premium. Compare coverage limits, exclusions, deductibles, waiting periods and how claims are handled.'],
  ['Can I explore more than one type of insurance?', 'Yes. Use the coverage finder to explore different categories, and mention any other needs in your enquiry.'],
  ['What information should I have ready when requesting an insurance quote?', "Having the type of insurance you need and a few basic details about what you want to insure will help us get started. Depending on the insurance type, this may include details about your vehicle, property, travel plans or coverage requirements. If you're unsure, our team will guide you through the process."],
]
function Icon({ path = shield }: { path?: string }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
}
const wrap = 'mx-auto w-full max-w-[1280px] px-6 lg:px-12'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-lg px-5 text-sm font-semibold transition-colors'
const primary = `${button} bg-[#102B46] text-white hover:bg-[#234969]`
const eyebrow = 'text-sm font-bold uppercase tracking-[.17em] text-[#226e6d]'
function Heading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div><p className={eyebrow}>{label}</p><h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-[42px] md:leading-tight">{title}</h2>{description && <p className="mt-4 leading-7 text-slate-600">{description}</p>}</div>
}
function Brand() {
  const [logoFailed, setLogoFailed] = useState(false)
  return <a href="#home" aria-label="Prahas home" className="inline-flex min-h-11 min-w-0 max-w-[calc(100%-6rem)] items-center sm:max-w-none">{logoFailed ? <span className="text-lg font-bold tracking-wide">PRAHAS</span> : <img src="/prahas-logo.webp" alt="PRAHAS — A world of Insurance solutions" onError={() => setLogoFailed(true)} className="h-auto w-52 sm:w-56" />}</a>
}
const chatCoverage = [
  { match: /\b(health|hospital\w*|medical)\b/, cover: 'Health insurance can help pay eligible medical expenses, such as hospital treatment. Outpatient care, medicines and diagnostics depend on the plan.', claim: 'For a health claim, ask the insurer whether cashless treatment is available or if you need to pay first and claim reimbursement. Keep itemised bills and discharge records.' },
  { match: /\b(motor|vehicle|cars?|bike|auto)\b/, cover: 'Motor insurance can cover liability to others. Depending on the policy, it may also cover damage to or theft of your own vehicle.', claim: 'For a motor claim, notify your insurer promptly, document the incident when safe, and ask whether an inspection is required before repairs.' },
  { match: /\b(life|dependants?|dependents?)\b/, cover: 'Life insurance typically pays a benefit to your beneficiaries if you die while the policy is active and its terms are met.', claim: 'For a life insurance claim, the beneficiary can ask the insurer for its claim form and document checklist. These often include a death certificate and proof of identity.' },
  { match: /\b(travel|trip|flight|baggage)\b/, cover: 'Travel insurance may cover eligible medical emergencies, cancellations, delays or baggage loss. Check which events your policy lists and what it excludes.', claim: 'For a travel claim, keep receipts and ask the airline or travel provider for written confirmation of the delay, cancellation or baggage loss, as applicable.' },
  { match: /\b(commercial|business)\b/, cover: 'Commercial insurance can cover risks such as damage to business property or liability to others. The right type depends on what your business does and owns.', claim: 'For a commercial claim, notify the insurer and keep records of the incident, damaged property, and related expenses. Ask what evidence your policy requires.' },
]

function chatAnswer(question: string) {
  const text = question.toLowerCase()
  const categories = chatCoverage.filter(item => item.match.test(text))
  if (/\bnew\b.{0,35}\b(policy|insurance|cover(?:age)?)\b|\b(?:apply for|buy|purchase|take out|get)\s+(?:(?:a|an|some|my own)\s+)?(?:[\w-]+\s+){0,3}(?:policy|insurance|cover(?:age)?)\b/.test(text)) {
    return `You can apply for a new insurance policy. Eligibility and price depend on the insurer and the cover you choose. Compare quotes, coverage limits and exclusions, and confirm when cover starts before buying. ${categories.length ? 'I can explain common benefits and exclusions, but I can’t issue a policy here.' : 'What type of cover are you looking for: health, motor, life, travel or commercial?'}`
  }
  if (/\b(cash[\s-]?less|network hospitals?)\b/.test(text)) return 'With cashless treatment, the insurer may settle eligible charges directly with a participating hospital after approval. Confirm hospital participation and authorisation before treatment when possible.'
  if (/\b(claims?|reimburse\w*)\b/.test(text) && /\b(status|track|pending)\b/.test(text)) return 'I can’t look up claim status. Check your insurer’s official claims portal or contact its claims team using your reference number. Don’t share that number here.'
  if (/\b(third[\s-]?party|comprehensive)\b/.test(text)) return 'For motor insurance, third-party cover generally addresses liability to others. Comprehensive policies typically include some protection for your own vehicle too. Compare the exact inclusions and exclusions.'
  if (/\b(term life|term plan|whole life)\b/.test(text)) return 'Term life insurance covers a fixed period. Whole life insurance is designed to last for your lifetime as long as the policy remains in force. Benefits and costs vary by policy.'
  if (/\b(baggage|flight delay|trip cancellation)\b/.test(text) && !/\bclaims?\b/.test(text)) return 'Some travel policies cover baggage loss, flight delays or cancellations, but each benefit has its own limits and qualifying events. Check whether the reason for your loss is listed.'
  if (/\b(renew\w*|expir\w*)\b/.test(text)) return 'Check the expiry date on your policy and ask the insurer about renewal before cover ends. Review any changes to the premium, benefits or exclusions before renewing.'
  if (/\b(enquir\w*|inquir\w*)\b/.test(text)) return 'To request a quote, contact the Prahas team and share the type of insurance you need. They can guide you through the details required.'
  if (/\b(compare|comparison)\b/.test(text)) return faqs[0][1]
  if (/\b(claims?|reimburse\w*)\b/.test(text)) return categories[0]?.claim ?? 'To start a claim, notify your insurer through its official claims channel, check the reporting deadline, and ask for its document checklist. Is this a health, motor, life, travel or commercial claim?'
  if (/\b(deductible|deductibles|excess)\b/.test(text)) return 'A deductible (sometimes called an excess) is the amount you may need to pay toward a covered claim before the insurer pays its share. Check when it applies in your policy.'
  if (/\b(waiting period|pre.existing)\b/.test(text)) return 'A waiting period is a set time before certain benefits become available. Check the policy for waiting periods, including any rules for pre-existing conditions.'
  if (/\b(cost|price|prices|premium|premiums|quote|quotes|how much)\b/.test(text)) return 'A premium is what you pay for insurance. The amount varies by insurer, coverage and the risk being insured. This guide can explain options but cannot provide a quote.'
  if (/\b(exclusion|exclusions)\b/.test(text)) return 'Exclusions are situations, losses or conditions a policy does not cover. Check the exclusions and coverage limits before choosing a policy.'
  if (/\b(?:existing|current|returning|already a[n]?) (?:customer|client|policy[\s-]?holder)\b|\balready (?:have|hold)\b.{0,35}\b(?:policy|insurance|cover)\b/.test(text)) {
    return 'If you already have a policy, start with your policy documents or your insurer’s official portal. Check your renewal date, download a copy of your policy, or use the insurer’s verified contact details to request a change or get help with a claim. I can explain the steps here, but I can’t access your policy. What do you need help with? Please don’t share your policy number in chat.'
  }
  const product = services.find(([name]) => text.includes(name.toLowerCase()))
  if (product) return `${product[0]} Insurance: ${product[1]} Ask about the policy’s limits and exclusions before choosing cover.`
  if (categories[0]) return categories[0].cover
  return 'I’m not sure what you’d like to know. Try naming the insurance type and asking about a specific benefit or next step, such as “How do I file a motor claim?”'
}
function InsuranceChat() {
  const [open, setOpen] = useState(false)
  const [topic, setTopic] = useState('')
  const [question, setQuestion] = useState('')
  const messages = useRef<HTMLDivElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  useEffect(() => { if (open) closeButton.current?.focus() }, [open])
  const answer = topic ? chatAnswer(topic) : ''
  useEffect(() => { if (open && topic && messages.current) messages.current.scrollTop = messages.current.scrollHeight }, [open, topic])
  function close() {
    setOpen(false)
    launcher.current?.focus()
  }
  return <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6" onKeyDown={event => { if (open && event.key === 'Escape') { event.stopPropagation(); close() } }}>
    {open && <section id="insurance-chat" aria-labelledby="insurance-chat-title" className="absolute bottom-full right-0 mb-3 flex max-h-[calc(100dvh-6.5rem)] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#cbdede] bg-white shadow-2xl motion-safe:animate-[arrive_.2s_ease-out_both]">
      <div className="flex items-center gap-3 bg-[#102B46] px-4 py-3 text-white"><span className="text-[#a3dfda]"><Icon /></span><div className="grow"><h2 id="insurance-chat-title" className="text-base font-semibold">Prahas Insurance Guide</h2><p className="text-sm text-[#c1e7e5]">Automated help</p></div><button ref={closeButton} type="button" aria-label="Close insurance chat" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-lg text-2xl hover:bg-[#234969]">×</button></div>
      <div ref={messages} className="grid gap-3 overflow-y-auto p-4 text-sm">
        <p className="rounded-xl bg-[#edf6f6] p-3 leading-6">Ask a basic insurance question or pick a topic below. I’ll answer here in the chat.</p>
        <div className="flex flex-wrap gap-2" aria-label="Chat topics" role="group">{[...services.map(([name]) => name), 'Compare policies', 'How do claims work?'].map(label => <button type="button" key={label} aria-pressed={topic === label} onClick={() => setTopic(label)} className="min-h-11 rounded-full border border-[#a0c7c5] px-3 font-medium text-[#226e6d] hover:bg-[#edf6f6] aria-pressed:bg-[#dceeed]">{label}</button>)}</div>
        <div aria-live="polite" className={answer ? 'grid min-w-0 gap-2' : ''}>{answer && <><p className="max-w-full justify-self-end rounded-xl bg-[#102B46] px-3 py-2 text-white [overflow-wrap:anywhere]"><span className="sr-only">You asked: </span>{topic}</p><p className="rounded-xl bg-[#edf6f6] p-3 leading-6"><span className="sr-only">Guide: </span>{answer}</p></>}</div>
      </div>
      <form className="grid shrink-0 gap-2 border-t border-slate-200 p-3 text-sm" onSubmit={event => { event.preventDefault(); if (question.trim()) { setTopic(question.trim()); setQuestion('') } }}>
        <div className="flex gap-2"><input aria-label="Your insurance question" placeholder="Ask an insurance question" value={question} onChange={event => setQuestion(event.target.value)} maxLength={300} className="min-w-0 grow rounded-lg border border-slate-400 px-3" /><button className={primary} disabled={!question.trim()}>Ask</button></div>
        <p className="text-slate-600">General information only. Don’t share personal details.</p>
      </form>
    </section>}
    <button ref={launcher} type="button" aria-controls={open ? 'insurance-chat' : undefined} aria-expanded={open} onClick={() => open ? close() : setOpen(true)} className={`${primary} rounded-full border border-[#a3dfda] shadow-lg`}><Icon path="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.6-4A8.5 8.5 0 1 1 21 11.5ZM8 11h8m-8 4h5" />{open ? 'Close chat' : 'Insurance chat'}</button>
  </div>
}
export default function App() {
  const [menu, setMenu] = useState(false)
  const [service, setService] = useState('')
  const [photoFailed, setPhotoFailed] = useState(false)
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [goal, setGoal] = useState(0)
  const [match, summary, symbol] = services[goal]
  const enquiryTypes = ['Motor Insurance', 'Health Insurance', 'Fire Insurance', 'Travel Insurance', 'Workmen Compensation Insurance', 'Other']
  const enquiryTypeFor = (name: string) => {
    const value = name.toLowerCase()
    if (/health|medical/.test(value)) return 'Health Insurance'
    if (/motor|vehicle/.test(value)) return 'Motor Insurance'
    if (/fire/.test(value)) return 'Fire Insurance'
    if (/travel/.test(value)) return 'Travel Insurance'
    if (/workmen|compensation/.test(value)) return 'Workmen Compensation Insurance'
    return name ? 'Other' : ''
  }
  const enquire = (name: string) => {
    setService(enquiryTypeFor(name))
    setEnquiryOpen(true)
    setMenu(false)
  }
  useEffect(() => {
    if (!enquiryOpen) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setEnquiryOpen(false)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [enquiryOpen])
  return <div id="home">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className={`${wrap} flex min-h-[80px] flex-wrap items-center justify-between gap-x-5 py-3`}>
        <Brand />
        <button className={`${button} border border-slate-300 md:hidden`} aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
        <nav id="navigation" aria-label="Main navigation" className={`${menu ? 'flex' : 'hidden'} w-full flex-col gap-1 pt-3 md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:pt-0`}>{nav.filter(item => item !== 'Contact').map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenu(false)} className="flex min-h-11 items-center text-sm font-medium hover:underline">{item}</a>)}<a href="#contact" onClick={() => setMenu(false)} className={primary}>Contact Us <span aria-hidden="true">↗</span></a></nav>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      <section className="bg-[radial-gradient(ellipse_at_90%_12%,#d8eeeb,transparent_60%),linear-gradient(120deg,#f5f9fc,#edf5f6)]">
        <div className={`${wrap} grid items-center gap-12 py-14 md:grid-cols-2 lg:gap-14 lg:py-[76px]`}>
          <div className="motion-safe:animate-[arrive_.6s_ease-out_both]"><p className={`${eyebrow} inline-flex items-center gap-2 rounded-full bg-[#dceeed] px-3 py-2`}><span className="size-2 rounded-full bg-[#3A9B9A]" /> Insurance solutions</p>
            <h1 className="mt-6 text-[clamp(2.45rem,4.6vw,4.25rem)] font-semibold leading-[1.1] tracking-[-.05em]">Transparent. Trusted. <span className="block text-[#226e6d]">Always With You.</span></h1>
            <p className="mt-4 max-w-md leading-7 text-slate-600">Your trusted partner in general insurance, serving individuals, businesses and corporate clients across India.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#services" className={primary}>Explore Services <span aria-hidden="true">→</span></a><a href="#contact" className={`${button} border border-[#92a8b7] bg-white hover:bg-slate-100`}>Get in Touch</a></div>
          </div>
          <div className="relative pb-4 pl-3 motion-safe:animate-[arrive_.75s_ease-out_both] sm:pl-5">
            {photoFailed ? <div className="grid aspect-[1.25] place-items-center rounded-[24px] bg-[#dceeed]"><Icon /></div> : <img src="/family.png" alt="A family sitting together at home" onError={() => setPhotoFailed(true)} className="aspect-[1.25] w-full rounded-[24px] object-cover shadow-xl shadow-[#102b4618]" />}
          </div>
        </div>
      </section>
      <section id="finder" aria-labelledby="finder-title" className={`${wrap} relative -mt-3`}>
        <div className="grid gap-6 rounded-3xl border border-[#cbdede] bg-white p-5 shadow-[0_14px_45px_#102b4610] sm:p-8 lg:grid-cols-[1.2fr_1fr]">
          <fieldset className="min-w-0"><legend id="finder-title" className={eyebrow}>Quick coverage finder</legend>
            <p className="mb-4 mt-2 font-[Poppins] text-xl font-semibold">What would you like to protect?</p>
            <div className="flex flex-wrap gap-2">{goals.map((label, index) => <label key={label} className="cursor-pointer"><input className="peer sr-only" type="radio" name="coverage-goal" checked={goal === index} onChange={() => setGoal(index)} /><span className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-3 text-sm font-medium transition-colors hover:border-[#226e6d] peer-checked:border-[#102B46] peer-checked:bg-[#102B46] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#226e6d]">{label}</span></label>)}</div>
          </fieldset>
          <div className="rounded-2xl bg-[#edf6f6] p-5">
            <div aria-live="polite"><div key={match} className="motion-safe:animate-[arrive_.25s_ease-out_both]"><div className="flex items-center gap-3 text-[#226e6d]"><Icon path={symbol} /><h2 className="text-lg font-semibold text-[#102B46]">{match} Insurance</h2></div><p className="mt-2 text-sm leading-6 text-slate-600">{summary}</p></div></div>
            <a href="#contact" onClick={event => { event.preventDefault(); enquire(match) }} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#226e6d] hover:underline">Enquire about {match.toLowerCase()} cover <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
      <section id="about" className={`${wrap} grid gap-8 py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-24`}>
        <div><Heading label="01 / About us" title="About Prahas Insurance" description="At Prahas Insurance, insurance is about more than policies. It’s about protecting what matters most and building relationships based on trust, transparency and commitment." /><p className="mt-4 leading-7 text-slate-600">With over 12 years in general insurance, we provide customised cover to individuals, businesses and corporate clients across India. Our head office is in Vidyavihar, Mumbai, with branches in Kalamboli, Navi Mumbai, and Vapi, Gujarat.</p></div>
        <div className="grid gap-4 sm:grid-cols-2">{purpose.map(([title, text]) => <article key={title} className="rounded-2xl border border-slate-200 bg-[#f7fafb] p-6"><span className="mb-5 grid size-11 place-items-center rounded-xl bg-[#dceeed] text-[#226e6d]"><Icon /></span><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
      </section>
      <section id="services" className="bg-[#f1f6f8] py-16 lg:py-24"><div className={wrap}>
        <div className="mx-auto max-w-xl text-center"><Heading label="02 / Our services" title="General insurance for what matters" description="Explore customised cover for personal and business needs. If you don’t see what you need below, ask us about other general insurance products." /></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{services.map(([name, text, path]) => <article key={name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:border-[#3A9B9A] hover:shadow-lg focus-within:border-[#226e6d] motion-safe:hover:-translate-y-1"><span className="grid size-11 place-items-center rounded-xl bg-[#dceeed] text-[#226e6d]"><Icon path={path} /></span><h3 className="mt-5 text-lg font-semibold">{name} Insurance</h3><p className="mb-3 mt-2 grow text-sm leading-6 text-slate-600">{text}</p><a href="#contact" onClick={event => { event.preventDefault(); enquire(name) }} aria-label={`Enquire about ${name} Insurance`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#226e6d] hover:underline">Enquire <span aria-hidden="true">→</span></a></article>)}</div>
      </div></section>
      <section className={`${wrap} py-16 lg:py-24`}><Heading label="03 / Why choose us" title="Why choose Prahas Insurance?" /><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{benefits.map(([title, text]) => <article key={title} className="rounded-2xl border border-slate-200 p-5"><span className="text-[#226e6d]"><Icon path="m5 12 4 4L19 6" /></span><h3 className="mt-3 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
        <div className="mt-8 grid gap-4 md:grid-cols-2"><article className="rounded-2xl border border-slate-200 p-6"><Heading label="Our commitment" title="Support beyond the policy" description="Our relationship doesn’t end when a policy is issued. We help customers through challenging times with documentation, coordination and dedicated claims assistance." /></article><article className="rounded-2xl bg-[#edf6f6] p-6"><Heading label="Our achievement" title="100% claim approval ratio" description="Prahas Insurance reports that 100% of claims handled by its team over the last five years were approved. This track record is not a guarantee of approval for future claims." /></article></div>
      </section>
      <aside className={wrap}><div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#102B46] p-8 text-white lg:p-12"><div><p className="text-sm font-semibold uppercase tracking-widest text-[#a3dfda]">Let’s talk protection</p><h2 className="mt-3 text-3xl font-semibold lg:text-4xl">Your Insurance Journey Starts Here.</h2></div><a href="#contact" className={`${button} bg-[#a3dfda] text-[#102B46] hover:bg-white`}>Get in Touch <span aria-hidden="true">→</span></a></div></aside>
      <section id="faq" className={`${wrap} grid gap-8 pt-16 md:grid-cols-[.75fr_1.25fr] lg:gap-16 lg:pt-24`}>
        <Heading label="Insurance FAQs" title="Good to know" description="A few things to consider before you choose cover or prepare an enquiry." />
        <div className="grid content-start gap-3">{faqs.map(([question, answer]) => <details key={question} className="group rounded-xl border border-slate-200 bg-[#f7fafb] open:border-[#a0c7c5] open:bg-[#edf6f6]"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">{question}<span aria-hidden="true" className="text-xl text-[#226e6d] motion-safe:transition-transform group-open:rotate-45">+</span></summary><p className="px-5 pb-5 text-sm leading-6 text-slate-600">{answer}</p></details>)}</div>
      </section>
      <section id="contact" className={`${wrap} grid gap-9 py-16 md:grid-cols-2 lg:gap-16 lg:py-24`}>
        <div><Heading label="04 / Contact" title="Talk to the right team" description="Contact us directly for quotes and policies, claims, or accounts. Our team will be happy to guide you." />
          <div className="mt-7 grid gap-3 lg:grid-cols-2">{contacts.map(([role, name, phone, email]) => <article key={role} className="min-w-0 rounded-xl border border-slate-200 p-4"><h3 className="font-semibold">{role}</h3><p className="mt-1 text-sm text-slate-600">{name}</p>{phone && <a className="flex min-h-11 items-center text-sm text-[#226e6d] underline" href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>}<a className="flex min-h-11 items-center text-sm text-[#226e6d] underline [overflow-wrap:anywhere]" href={`mailto:${email}`}>{email}</a></article>)}</div>
          <h3 className="mt-6 font-semibold">Our offices</h3><ul className="mt-2 space-y-2 text-sm text-slate-600">{offices.map(([role, location]) => <li key={location}><strong className="text-[#102B46]">{role}:</strong> {location}</li>)}</ul>
        </div>

      </section>
    </main>
    {enquiryOpen && <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[#102b46]/65 p-4" onClick={event => { if (event.target === event.currentTarget) setEnquiryOpen(false) }}>
      <section role="dialog" aria-modal="true" aria-labelledby="enquiry-title" className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#cbdede] bg-white p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div><p className={eyebrow}>Prahas Insurance</p><h2 id="enquiry-title" className="mt-2 text-2xl font-semibold text-[#102B46]">Enquire Now</h2><p className="mt-2 text-sm leading-6 text-slate-600">Share a few details and our team can guide you with your insurance enquiry.</p></div>
          <button type="button" aria-label="Close enquiry form" onClick={() => setEnquiryOpen(false)} className="grid size-11 shrink-0 place-items-center rounded-lg text-2xl text-slate-600 hover:bg-slate-100">×</button>
        </div>
        <form className="mt-6 grid gap-4" onSubmit={event => event.preventDefault()}>
          <label className="grid gap-2 text-sm font-semibold">Full Name<input name="name" type="text" autoComplete="name" required className="min-h-11 rounded-lg border border-slate-400 bg-white px-3 font-normal" /></label>
          <label className="grid gap-2 text-sm font-semibold">Email Address<input name="email" type="email" autoComplete="email" required className="min-h-11 rounded-lg border border-slate-400 bg-white px-3 font-normal" /></label>
          <label className="grid gap-2 text-sm font-semibold">Phone Number<input name="phone" type="tel" autoComplete="tel" required className="min-h-11 rounded-lg border border-slate-400 bg-white px-3 font-normal" /></label>
          <label className="grid gap-2 text-sm font-semibold">Insurance Type<select name="service" value={service} onChange={event => setService(event.target.value)} className="min-h-11 rounded-lg border border-slate-400 bg-white px-3 font-normal"><option value="">Select an option</option>{enquiryTypes.map(type => <option key={type} value={type}>{type}</option>)}</select></label>
          <label className="grid gap-2 text-sm font-semibold">Your Message<textarea name="message" required rows={4} className="rounded-lg border border-slate-400 bg-white p-3 font-normal" placeholder="Tell us briefly what you need help with." /></label>
          <p className="rounded-lg bg-[#edf6f6] p-3 text-sm leading-6 text-slate-700">Online enquiry submission is currently being set up. This form does not send or save your details yet. Please contact the team using the contact details on this page.</p>
          <button type="submit" disabled className={`${primary} w-full cursor-not-allowed opacity-55`}>Submit — Coming Soon</button>
        </form>
      </section>
    </div>}
    <button type="button" onClick={() => enquire('')} className={`${primary} fixed bottom-4 left-4 z-40 rounded-full border border-[#a3dfda] shadow-lg sm:bottom-6 sm:left-6`}>Enquire Now</button>
    <InsuranceChat />
    <footer className="bg-[#102B46] text-white"><div className={`${wrap} py-10`}><div className="flex flex-wrap items-center justify-between gap-4"><span className="font-semibold">{company}</span><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6">{nav.map(item => <a key={item} className="inline-flex min-h-11 items-center text-sm hover:underline" href={`#${item.toLowerCase()}`}>{item}</a>)}</nav></div><p className="mt-5 border-t border-slate-500 pt-5 text-sm leading-6 text-slate-200">This website provides general information, not a policy offer. Coverage, exclusions and eligibility are subject to the insurer’s policy terms.</p></div></footer>
  </div>
}
