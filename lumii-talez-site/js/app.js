/* LUMII TALEZ - page logic (state, forms, lightbox, estimator). Edit the WhatsApp number below. */
class Component extends DCLogic {
constructor(props) { super(props); this.state = { rx: 0, ry: 0, mx: 900, my: 360, q: {}, lb: null, fo: false, pre: '', err: '', sent: false, msg: '', nm: '', copied: false }; }
renderVals() {
const embers = Array.from({ length: 16 }, (_, i) => ({ l: (i * 37 + 11) % 100, s: 2 + (i % 3) * 2, d: 9 + (i % 5) * 3, dl: (i * 1.7) % 9 }));
const layers = Array.from({ length: 8 }, (_, i) => ({ z: -(i + 1) * 7, b: (0.78 - i * 0.07).toFixed(2) }));
const hearts = Array.from({ length: 7 }, (_, i) => ({ l: 8 + ((i * 41) % 80), d: (i * 1.1).toFixed(1) }));
const works = [{ c:'Webpage', n:'01' },{ c:'Designing', n:'02' },{ c:'Editing', n:'03' },{ c:'Video Shooting', n:'04' },{ c:'Digital Marketing', n:'05' },{ c:'Ad Modelling', n:'06' }];
const models = [
{ src:'assets/images/model1-portrait.jpg', alt:'Model smiling in a black shirt against an old wooden lattice door', pos:'50% 28%', cap:'Portrait', n:'01', cls:'rl', mt:0 },
{ src:'assets/images/model1-editorial.jpg', alt:'Model standing in the arched doorway of a wooden lattice building', pos:'50% 68%', cap:'Editorial', n:'02', cls:'rm', mt:64 },
{ src:'assets/images/model1-fashion.jpg', alt:'Model in sunglasses and a black shirt with arms crossed', pos:'50% 32%', cap:'Fashion', n:'03', cls:'rm', mt:0 },
{ src:'assets/images/model1-lifestyle.jpg', alt:'Model in sunglasses sitting on a black motorcycle in front of green foliage', pos:'78% 30%', cap:'Lifestyle', n:'04', cls:'rr', mt:64 }
].map((m) => ({ ...m, open: () => this.setState({ lb: { t: 'img', src: m.src, alt: m.alt } }) }));
const projects = [
{ src:'assets/images/project-pothole-ai.jpg', alt:'Pothole AI Road Intelligence poster with a laptop showing the detection dashboard', tag:'AI · Computer Vision', n:'01', name:'Pothole AI', desc:'Road pothole detection dashboard that uses edge enhancement techniques for smarter, safer roads.' },
{ src:'assets/images/project-interview-coach.jpg', alt:'AI Interview Coach poster with a dashboard on a tablet', tag:'AI · Web App', n:'02', name:'AI Interview Coach', desc:'Real-time voice interview practice with adaptive follow-up questions and personalised feedback.' },
{ src:'assets/images/project-mindcare-ai.jpg', alt:'MindCare AI poster with a laptop and phone showing the wellness dashboard', tag:'AI · Wellness App', n:'03', name:'MindCare AI', desc:'A personal mental wellness companion with mood tracking, insights and private, secure support.' },
{ src:'assets/images/project-ai-closet.jpg', alt:'AI Closet poster with a laptop and phone showing the wardrobe planner', tag:'AI · Fashion App', n:'04', name:'AI Closet', desc:'A wardrobe and outfit planner with AI style recommendations and weather-based suggestions.' },
{ src:'assets/images/project-gym-manager.jpg', alt:'LUMII TALEZ Gym Manager poster with a laptop and phone showing the membership dashboard', tag:'Web App · Gym', n:'05', name:'Gym Manager', desc:'Automated gym membership and fee tracking with instant bills, alerts and PIN-secured access.' },
{ src:'assets/images/project-gym-website.jpg', alt:'LUMII TALEZ Gym Website poster with a laptop and phone showing a 3D animated gym site', tag:'Website · Gym', n:'06', name:'Gym Website', desc:'A cinematic, 3D animated website for a gym, with plans, WhatsApp enquiries and a live map.' },
{ src:'assets/images/project-startup-builder.jpg', alt:'AI Startup Builder poster with a laptop showing the startup planning dashboard', tag:'AI · Web App', n:'07', name:'AI Startup Builder', desc:'Turns an idea into a complete startup plan with a team of 13 AI agents and market insights.' }
].map((p) => ({ ...p, open: () => this.setState({ lb: { t: 'img', src: p.src, alt: p.alt } }), ask: () => openWith('A project like ' + p.name)() }));
const models2 = [
{ src:'assets/images/model2-editorial.jpg', alt:'Second model in a grey blazer and black shirt adjusting sunglasses against green foliage', pos:'50% 22%', cap:'Editorial', n:'01', cls:'rl', mt:0 },
{ src:'assets/images/model2-runway.jpg', alt:'Second model walking the runway in a long black fur coat and sunglasses', pos:'50% 30%', cap:'Runway', n:'02', cls:'rm', mt:48 },
{ src:'assets/images/model2-monochrome.jpg', alt:'Black and white photo of the second model sitting on steps in a fur coat', pos:'55% 25%', cap:'Monochrome', n:'03', cls:'rm', mt:0 },
{ src:'assets/images/model2-portrait.jpg', alt:'Black and white photo of the second model in a white shirt with a cross necklace, head tilted down', pos:'50% 20%', cap:'Portrait', n:'04', cls:'rm', mt:48 },
{ src:'assets/images/model2-noir.jpg', alt:'Black and white photo of the second model in a black suit leaning on a white column', pos:'60% 22%', cap:'Noir', n:'05', cls:'rr', mt:0 }
].map((m) => ({ ...m, open: () => this.setState({ lb: { t: 'img', src: m.src, alt: m.alt } }) }));
const st = this.state;
const lb = st.lb;
const openTile = () => this.setState({ lb: { t: 'img', src: 'assets/images/model1-fashion.jpg', alt: 'Model in sunglasses and a black shirt with arms crossed' } });
const openVideo = () => this.setState({ lb: { t: 'video', src: 'assets/video/sample-reel.mp4', alt: 'Sample edited reel' } });
const openLogo = () => this.setState({ lb: { t: 'img', src: 'assets/images/logo.png', alt: 'LUMII TALEZ faceted crimson LT logo' } });
const closeLb = () => this.setState({ lb: null });
const cat = [{id:'web',n:'Webpage Developing',u:'per website',p:6999},{id:'des',n:'Designing',u:'per design',p:499},{id:'edit',n:'Editing',u:'per reel',p:799},{id:'shoot',n:'Video Shooting',u:'per half-day shoot',p:3999},{id:'mkt',n:'Digital Marketing',u:'per month',p:7999},{id:'mod',n:'Model for any Ads',u:'per shoot day',p:2999},{id:'proj',n:'Mini Project for Students',u:'per project',p:3999},{id:'wish',n:'Wish Website',u:'per website',p:799}];
const fmt = (n) => '\u20B9' + n.toLocaleString('en-IN');
const q = st.q || {};
const items = cat.map((c) => { const n = q[c.id] || 0; return { name: c.n, unit: c.u, price: fmt(c.p), qty: n, line: n ? fmt(c.p * n) : '', rowBg: n > 0 ? '#14090D' : 'transparent', inc: () => this.setState({ q: { ...q, [c.id]: Math.min(n + 1, 20) } }), dec: () => this.setState({ q: { ...q, [c.id]: Math.max(n - 1, 0) } }) }; });
const total = cat.reduce((a, c) => a + c.p * (q[c.id] || 0), 0);
const count = cat.reduce((a, c) => a + (q[c.id] || 0), 0);
const clear = () => this.setState({ q: {} });
const WA = '916380909423'; // WhatsApp number with country code, no plus sign
const openWith = (pre) => () => this.setState({ fo: true, pre: pre, err: '', sent: false, msg: '', copied: false });
const picked = cat.filter((c) => (q[c.id] || 0) > 0).map((c) => c.n + ' x' + q[c.id]);
const quotePre = picked.length ? 'Custom package: ' + picked.join(', ') + '. Estimated starting total ' + fmt(total) : 'Custom package';
const closeForm = () => this.setState({ fo: false });
const again = () => this.setState({ sent: false, err: '', copied: false });
const submit = (e) => {
e.preventDefault();
const fd = new FormData(e.currentTarget);
const name = String(fd.get('name') || '').trim();
const phone = String(fd.get('phone') || '').trim();
const email = String(fd.get('email') || '').trim();
const svc = fd.getAll('svc').map(String);
const budget = String(fd.get('budget') || '');
const time = String(fd.get('time') || '');
const details = String(fd.get('details') || '').trim();
const pre = st.pre || '';
if (!name || !phone || (!pre && svc.length === 0)) {
this.setState({ err: !name ? 'Please enter your name.' : !phone ? 'Please enter your phone or WhatsApp number.' : 'Please choose at least one thing you need.' });
return;
}
const lines = ['Hi LUMII TALEZ, I would like to start a project.', '', 'Name: ' + name, 'Phone: ' + phone];
if (email) lines.push('Email: ' + email);
if (pre) lines.push('Interested in: ' + pre);
if (svc.length) lines.push('Services: ' + svc.join(', '));
if (budget) lines.push('Budget: ' + budget);
if (time) lines.push('Timeline: ' + time);
if (details) lines.push('Details: ' + details);
this.setState({ sent: true, err: '', msg: lines.join('\n'), nm: name, copied: false });
};
const copyMsg = () => {
const fail = () => this.setState({ err: 'Could not copy. Please select the text and copy it.' });
try { navigator.clipboard.writeText(st.msg).then(() => this.setState({ copied: true, err: '' }), fail); } catch (er) { fail(); }
};
const openChat = () => { if (WA) { try { window.open('https://wa.me/' + WA, '_blank', 'noopener'); } catch (er) {} } else { this.setState({ fo: true, pre: '', err: '', sent: false, msg: '', copied: false }); } };
const waHref = WA ? 'https://wa.me/' + WA + '?text=' + encodeURIComponent(st.msg) : '#';


const spot = (e) => {
try { const d = e.currentTarget.ownerDocument.getElementById('spot'); if (d) d.style.background = 'radial-gradient(460px circle at ' + e.clientX + 'px ' + e.clientY + 'px,rgba(255,80,105,.14),rgba(255,80,105,0) 62%)'; } catch (er) {}
};
const onMove = (e) => {
const r = e.currentTarget.getBoundingClientRect();
const x = (e.clientX - r.left) / r.width - 0.5;
const y = (e.clientY - r.top) / r.height - 0.5;
this.setState({ rx: -y * 24, ry: x * 34, mx: e.clientX - r.left, my: e.clientY - r.top });
};
const onLeave = () => this.setState({ rx: 0, ry: 0 });
const tilt = 'rotateX(' + st.rx.toFixed(1) + 'deg) rotateY(' + st.ry.toFixed(1) + 'deg)';
const names = ['Webpage Developing','Designing','Editing','Video Shooting','Digital Marketing','Model for any Ads','Mini Projects','Wish Websites'];
const marquee = names.concat(names).concat(names).concat(names).map((t) => ({ t }));
const services = [
{ n:'01', title:'Webpage Developing', desc:'Fast, polished websites and landing pages built to look expensive and turn attention into enquiries.' },
{ n:'02', title:'Designing', desc:'Posters, social creatives, brand visuals and ad designs with a bold, premium finish.' },
{ n:'03', title:'Editing', desc:'Videos, reels and photos cut with cinematic colour, rhythm and sound, made to hold attention.' },
{ n:'04', title:'Video Shooting', desc:'Brand films, product shoots and ad spots, lit and directed like a real campaign.' },
{ n:'05', title:'Digital Marketing', desc:'Social, search and paid campaigns built around one idea so your brand shows up where it counts. We currently handle 2+ Instagram accounts.' },
{ n:'06', title:'Model for any Ads', desc:'Fresh faces and screen presence for product, fashion, lifestyle and brand ads, matched to your look.' },
{ n:'07', title:'Mini Projects for Students', desc:'Mini projects planned and built with students, explained step by step so you can present them with confidence.' },
{ n:'08', title:'Anniversary & Birthday Wish Websites', desc:'Personal wish websites for couples and loved ones, made with your photos, your story and your message.' }
];
const steps = [
{ act:'Act I', scene:'Scene 01', tc:'00:00:08:00', cls:'rl', n:'01', t:'Brief', d:'Share your brand, your goal and your audience. We shape the idea and the plan.' },
{ act:'Act II', scene:'Scene 02', tc:'00:00:16:00', cls:'rm', n:'02', t:'Create', d:'We build, design, shoot, edit and cast. Every frame is made to feel premium.' },
{ act:'Act III', scene:'Scene 03', tc:'00:00:24:00', cls:'rr', n:'03', t:'Launch', d:'Your site, film or campaign goes live, ready to be seen and remembered.' }
];
return { accent: this.props.accent ?? '#B3122B', marquee, services, steps, embers, hearts, works, models, models2, projects, fo: st.fo, showForm: !st.sent, sent: st.sent, hasErr: !!st.err, err: st.err, hasPre: !!st.pre, pre: st.pre, msg: st.msg, nm: st.nm, hasWa: !!WA, noWa: !WA, waHref, copyLabel: st.copied ? 'Copied' : 'Copy request', closeForm, again, submit, copyMsg, openChat, spot, formDisp: st.sent ? 'none' : 'block',
openForm: openWith(''), openLaunch: openWith('Launch package (starting at \u20B99,999)'), openGrowth: openWith('Growth package (starting at \u20B924,999)'), openCine: openWith('Cinematic Brand package (starting at \u20B949,999)'), openMini: openWith('Mini Project for Students (starting at \u20B93,999)'), openWish: openWith('Anniversary / Birthday Wish Website (\u20B9799 to \u20B9999)'), openModelForm: openWith('Model for any Ads'), openQuote: openWith(quotePre), openTile, openVideo, openLogo, closeLb, lbOpen: !!lb, lbImg: !!lb && lb.t === 'img', lbVideo: !!lb && lb.t === 'video', lbSrc: lb ? lb.src : '', lbAlt: lb ? lb.alt : '', items, clear, hasTotal: total > 0, noTotal: total === 0, totalText: fmt(total), countText: count + (count === 1 ? ' item' : ' items'), layers, tilt, mx: Math.round(st.mx), my: Math.round(st.my), onMove, onLeave };
}
}
