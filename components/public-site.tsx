import Image from 'next/image';
import Link from './motion-link';
import {Brand} from './brand';
import {PublicHeader} from './public-header';
import {Icon} from './icon';
import {ScrollReveal} from './scroll-reveal';
import {CompetitionTimeline} from './competition-timeline';
import {TimelineTabs} from './timeline-tabs';
import {SocialLinks} from './social-links';
import {FestivalHero} from './festival-hero';
import {AboutStory} from './about-story';
import {participantLabel,trackOf} from './track';
import {credit,safeUrl,text,type Publication} from '@/lib/content-model';
import {eventPrice} from '@/lib/business';
import type {FestikaEvent,Role} from '@/lib/types';
export function sectionLinks(content:Publication[],events:FestikaEvent[],demo=false){
 const prefix=demo?'/demo':'/';
 const list=[{kind:'competitions',label:'Kompetisi',id:'kompetisi',show:events.length>0},{kind:'about',label:'Tentang',id:'tentang'},{kind:'timeline',label:'Timeline',id:'timeline'},{kind:'sponsor',label:'Sponsor',id:'sponsor'},{kind:'committee',label:'Panitia',id:'panitia'},{kind:'past_event',label:'Flashback',id:'past-events'},{kind:'faq',label:'FAQ',id:'faq'}];
 return list.filter(item=>item.show??content.some(c=>c.kind===item.kind)).map(item=>({label:item.label,href:item.kind==='past_event'?'/past-events':prefix+'#'+item.id}));
}
export function WhatsApp({contact}:{contact?:Publication}){if(!contact)return null;const number=text(contact.payload,'phone').replace(/\D/g,'');if(!number)return null;const href='https://api.whatsapp.com/send/?phone='+number+'&text='+encodeURIComponent(text(contact.payload,'message'))+'&type=phone_number&app_absent=0';return <a className="button primary" href={href} target="_blank" rel="noopener noreferrer">{text(contact.payload,'button','Hubungi Kami')}<Icon name="external" size={16}/><span className="sr-only"> (WhatsApp, membuka tab baru)</span></a>;}
export function PublicFrame({content,events,children,profile=null,demo=false}:{content:Publication[];events:FestikaEvent[];children:React.ReactNode;profile?:{nama:string;role:Role}|null;demo?:boolean}){
 const footer=content.find(c=>c.kind==='footer'),contact=content.find(c=>c.kind==='contact'),links=sectionLinks(content,events,demo),logo=safeUrl(content.find(c=>c.kind==='identity')?.payload.logo);
 const socials=text(contact?.payload||{},'socials').split('\n').map(line=>line.split('|').map(s=>s.trim())).filter(([label,url])=>label&&safeUrl(url,false));
 const fp=footer?.payload||{};
 const institutions=footer?[['logo_hmif','HMIF UNAND'],['logo_fti','BEMKM FTI'],['logo_unand','UNIVERSITAS ANDALAS']].map(([key,fallback])=>({key,src:safeUrl(fp[key]),label:text(fp,key+'_label',fallback)||fallback})).filter(item=>item.src):[];
 const sponsorLogo=safeUrl(fp.sponsor_logo),sponsorText=text(fp,'sponsor_text');
 return <div className="public-site"><ScrollReveal/><PublicHeader links={links} profile={profile} demo={demo} logo={logo}/>{demo&&<div className="public-demo-bar">Demo visual lokal. Data contoh, pendaftaran dan pesan tidak dikirim dari halaman demo. <Link href="/demo/user/dashboard">Preview peserta</Link><Link href="/demo/admin/dashboard">Preview admin</Link></div>}{children}
  <footer className="public-footer">
   <div className="footer-grid">
    <div className="footer-identity"><Brand logo={logo}/><address>{text(fp,'address',text(contact?.payload||{},'address'))}</address></div>
    <div className="footer-nav"><h2>Jelajahi FESTIKA</h2><nav aria-label="Navigasi footer">{links.map(link=><Link key={link.href} href={link.href}>{link.label}</Link>)}<Link href="/message">Message</Link></nav></div>
    <div className="footer-socials"><h2>Ikuti FESTIKA</h2><SocialLinks links={socials}/></div>
   </div>
   <div className="footer-meta">
    <h2 className="sr-only">Institusi, sponsor, dan kredit</h2>
    {institutions.length>0&&<div className="footer-institutions"><h3>Institusi</h3><div className="institution-logos">{institutions.map(item=><span key={item.key}><Image src={item.src} alt="" width={64} height={64} unoptimized={item.src.startsWith('/media/')}/><small>{item.label}</small></span>)}</div></div>}
    <div className="footer-sponsor"><h3>{text(fp,'sponsor_heading','Sponsor Kami')||'Sponsor Kami'}</h3>{sponsorLogo||sponsorText?<div className="footer-sponsor-content">{sponsorLogo&&<Image src={sponsorLogo} alt={sponsorText||'Sponsor FESTIKA'} width={180} height={72} sizes="180px" unoptimized={sponsorLogo.startsWith('/media/')}/>}{sponsorText&&<p>{sponsorText}</p>}</div>:<p className="footer-sponsor-placeholder">Informasi sponsor belum tersedia.</p>}</div>
    <div className="footer-credit"><h3>{text(fp,'credit_heading','UI/UX and Web Developer')||'UI/UX and Web Developer'}</h3><a href={safeUrl(fp.credit_url,false)||credit.url} target="_blank" rel="noopener noreferrer">{(text(fp,'credit_label',credit.label)||credit.label).replace('Website & UI/UX:','').trim()}</a></div>
   </div>
   <div className="fx-footer-mark" aria-hidden="true"><span>FEST</span><span>IKA</span></div>
   <div className="footer-bottom"><span>© {text(fp,'year','2026')} FESTIKA. All rights reserved.</span></div>
  </footer>
 </div>;
}
function TrackGlyph({track}:{track:string}){
 // Small CSS-drawn emblem: browser frame, terminal prompt, or ruled paper.
 return <span className={'fx-glyph fx-glyph-'+track} aria-hidden="true">{track==='ctf'?<><i>&gt;_</i><b/></>:<><i/><i/><i/></>}</span>;
}
export function CompetitionCard({event,index=0,demo=false}:{event:FestikaEvent;index?:number;demo?:boolean}){
 const track=trackOf(event.nama_event);
 return <article className="competition-card" data-track={track}>
  <div className="fx-card-top"><span className="fx-card-index" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><TrackGlyph track={track}/></div>
  {event.poster&&safeUrl(event.poster)&&<Image className="competition-poster" src={event.poster} alt={'Poster '+event.nama_event} width={960} height={540} sizes="(max-width:760px) 100vw, 33vw" unoptimized={event.poster.startsWith('/media/')}/>}
  <h3>{event.nama_event}</h3>
  <p>{event.deskripsi}</p>
  <dl className="competition-facts"><div><dt>Peserta</dt><dd>{participantLabel(event.tipe)}</dd></div><div><dt>Biaya</dt><dd>{eventPrice(event)}</dd></div></dl>
  <Link className="text-link fx-card-link" href={(demo?'/demo/kompetisi/':'/kompetisi/')+event.slug}>Lihat Detail<span className="sr-only"> {event.nama_event}</span> <Icon name="arrow" size={17}/></Link>
 </article>;
}
export function PublicHome({content,events,demo=false}:{content:Publication[];events:FestikaEvent[];demo?:boolean}){
 const of=(kind:string)=>content.filter(c=>c.kind===kind),hero=of('hero')[0],about=of('about')[0],contact=of('contact')[0],guidebook=of('guidebook').find(c=>!c.event_id),faqs=of('faq').filter(c=>text(c.payload,'answer'));
 const logo=safeUrl(of('identity')[0]?.payload.logo),timeline=of('timeline');
 return <main id="main-content" className="public-main">
  {hero?<FestivalHero hero={hero} events={events} guidebook={guidebook} logo={logo} demo={demo}/>:<section className="festival-intro"><span className="eyebrow">FESTIVAL INFORMATIKA</span><h1>FESTIKA</h1><p>Informasi acara akan ditampilkan setelah dipublikasikan panitia.</p></section>}
  {events.length>0&&<section className="public-section fx-competitions" id="kompetisi" aria-labelledby="kompetisi-title">
   <div className="fx-section-head"><h2 id="kompetisi-title">Kompetisi FESTIKA</h2><p>Kenali kompetisi dan ketentuannya sebelum mendaftar.</p></div>
   <div className="competition-grid">{events.map((event,index)=><CompetitionCard key={event.id} event={event} index={index} demo={demo}/>)}</div>
   <div className="participant-banner"><Icon name="users" size={26}/><p>Kelola pendaftaran dan tim melalui akun peserta.</p><Link className="text-link" href="/masuk">Masuk ke Akun <Icon name="arrow" size={17}/></Link></div>
  </section>}
  {about&&text(about.payload,'text')&&<section className="public-section about-section" id="tentang" aria-labelledby="tentang-title">
   <div className="about-intro"><span className="eyebrow">CERITA DI BALIK FESTIKA</span><h2 id="tentang-title">{about.title}</h2><p>Tempat rasa ingin tahu bertemu keberanian untuk mencoba.</p><Link className="text-link" href={demo?'/demo#kompetisi':'/kompetisi'}>Temukan bidangmu <Icon name="arrow" size={16}/></Link></div>
   <AboutStory text={text(about.payload,'text')}/>
  </section>}
  {timeline.length>0&&<section className="public-section timeline-section fx-band" id="timeline" aria-labelledby="timeline-title">
   <div className="timeline-section-heading"><div><span className="eyebrow">LINIMASA KOMPETISI</span><h2 id="timeline-title">Langkah menuju panggung FESTIKA</h2></div><p>Kenali tiap tahap, siapkan kebutuhanmu, dan catat tanggal penting lomba pilihanmu.</p></div>
   <TimelineTabs demo={demo} groups={events.filter(event=>timeline.some(item=>item.event_id===event.id)).map(event=>({id:event.id,name:event.nama_event,slug:event.slug,items:timeline.filter(item=>item.event_id===event.id)}))}/>
   {timeline.some(item=>!item.event_id)&&<CompetitionTimeline items={timeline.filter(item=>!item.event_id)}/>}
  </section>}
  {of('sponsor').filter(c=>safeUrl(c.payload.image)).length>0&&<section className="public-section" id="sponsor" aria-labelledby="sponsor-title"><div className="fx-section-head"><h2 id="sponsor-title">Sponsor & Media Partner</h2></div><div className="sponsor-grid">{of('sponsor').filter(c=>safeUrl(c.payload.image)).map(item=><div key={item.id}>{safeUrl(item.payload.url)?<a href={safeUrl(item.payload.url)} target="_blank" rel="noopener noreferrer"><Image src={safeUrl(item.payload.image)} alt={item.title} width={180} height={90} unoptimized/></a>:<Image src={safeUrl(item.payload.image)} alt={item.title} width={180} height={90} unoptimized/>}<p>{item.title}</p><small>{text(item.payload,'category')}</small></div>)}</div></section>}
  {of('committee').length>0&&<section className="public-section" id="panitia" aria-labelledby="panitia-title"><div className="fx-section-head"><h2 id="panitia-title">Panitia FESTIKA</h2></div><div className="committee-grid">{of('committee').map(item=><article key={item.id}>{safeUrl(item.payload.image)&&<Image src={safeUrl(item.payload.image)} alt={item.title} width={320} height={360} unoptimized loading="lazy"/>}<h3>{item.title}</h3><p>{text(item.payload,'position')}</p><small>{text(item.payload,'division')}</small>{safeUrl(item.payload.url)&&<a className="text-link" href={safeUrl(item.payload.url)} target="_blank" rel="noopener noreferrer">Media sosial <Icon name="external" size={14}/></a>}</article>)}</div></section>}
  {faqs.length>0&&<section className="public-section faq-section" id="faq" aria-labelledby="faq-title">
   <div className="faq-aside"><span className="eyebrow">FAQ</span><h2 id="faq-title">Bekal sebelum mendaftar</h2>{contact&&<div className="faq-contact"><h3>Butuh arahan sebelum ikut?</h3><p>Ceritakan kebutuhanmu kepada tim FESTIKA melalui WhatsApp.</p><WhatsApp contact={contact}/></div>}</div>
   <div className="faq-list">{faqs.map((faq,index)=><details key={faq.id}><summary><span className="faq-index" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><span className="faq-question">{faq.title}</span><span className="faq-toggle" aria-hidden="true"><Icon name="plus" size={18}/></span></summary><p>{text(faq.payload,'answer')}</p></details>)}</div>
  </section>}
 </main>;
}
export function formatDate(value:string|null){if(!value)return 'Jadwal akan diumumkan';const date=new Date(value.length===10?value+'T00:00:00+07:00':value);return Number.isNaN(date.getTime())?'Jadwal akan diumumkan':new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(date);}
