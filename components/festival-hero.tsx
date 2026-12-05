import Image from 'next/image';
import Link from './motion-link';
import {Icon} from './icon';
import {eventPrice} from '@/lib/business';
import {safeUrl,text,type Publication} from '@/lib/content-model';
import type {FestikaEvent} from '@/lib/types';
import {participantLabel,trackOf} from './track';

// Coordinates are percentages of the board body (see .fx-board-body in public.css).
const CORE_EDGE=30,BUS=35,MODULE_EDGE=40;
function tracePath(index:number,count:number){
 const y=((index+.5)/count)*100;
 return `M${CORE_EDGE} 50 H${BUS} V${y.toFixed(2)} H${MODULE_EDGE}`;
}

export function FestivalHero({hero,guidebook,events,logo,demo=false}:{hero:Publication;guidebook?:Publication;events:FestikaEvent[];logo?:string;demo?:boolean}){
 const title=text(hero.payload,'title','FESTIKA'),guide=safeUrl(guidebook?.payload.file),lead=text(hero.payload,'lead','Bangun karya. Uji kemampuan.');
 const mark=logo&&/^\/(?:branding|media)\//.test(logo)?logo:'/branding/Logo_Festika-04.webp';
 const count=events.length,art=safeUrl(hero.payload.image),customArt=art&&!art.endsWith('/festika-pattern.svg')?art:'';
 return <section className="festival-hero fx-hero" aria-labelledby="hero-title">
  <div className="hero-copy">
   <p className="fx-hero-kicker"><span className="fx-sticker">{text(hero.payload,'eyebrow','FESTIVAL INFORMATIKA')}</span><span className="fx-hero-place-inline"><Icon name="location" size={16}/>Universitas Andalas, Padang</span></p>
   <h1 id="hero-title" className="fx-wordmark" style={{'--mark':`url("${mark}")`} as React.CSSProperties}>{title.startsWith('FESTIKA')?<><span className="hero-fest">FEST</span><span className="hero-ika">IKA{title.slice(7)}</span></>:title}</h1>
   <div className="fx-hero-body">
    <div className="fx-hero-text">
     <p className="hero-lead">{lead}</p>
     {text(hero.payload,'theme')&&<p className="hero-theme">{text(hero.payload,'theme')}</p>}
     {text(hero.payload,'description')&&<p className="hero-description">{text(hero.payload,'description')}</p>}
     <div className="hero-actions">
      {count>0&&<Link href={demo?'/demo#kompetisi':'/kompetisi'} className="button primary">Jelajahi Kompetisi <Icon name="arrow" size={18}/></Link>}
      {guide&&<a className="button secondary" href={guide} target="_blank" rel="noopener noreferrer"><Icon name="book" size={18}/>Buku Panduan</a>}
     </div>
    </div>
    {count>0&&<div className="fx-board" style={{'--tracks':count} as React.CSSProperties}>
     <div className="fx-board-head"><span>Pilih arenamu</span><span><strong>{count}</strong> kompetisi</span></div>
     <div className="fx-board-body">
      <svg className="fx-board-traces" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
       {events.map((event,index)=><g key={event.id} className={'fx-trace fx-trace-'+trackOf(event.nama_event)} style={{'--i':index} as React.CSSProperties}><path className="fx-trace-line" d={tracePath(index,count)} vectorEffect="non-scaling-stroke"/></g>)}
      </svg>
      <div className="fx-board-core" aria-hidden="true">
       {customArt?<Image className="fx-core-art" src={customArt} alt="" fill sizes="200px" priority unoptimized={customArt.startsWith('/media/')}/>:<><span className="fx-tile fx-tile-a"/><span className="fx-tile fx-tile-b"/><span className="fx-tile fx-tile-c"/><span className="fx-tile fx-tile-d"/><span className="fx-tile fx-tile-e"/><span className="fx-tile fx-tile-f"/></>}
      </div>
      <ol className="fx-board-tracks" aria-label="Pilihan kompetisi FESTIKA">
       {events.map((event,index)=><li key={event.id} className="fx-track" data-track={trackOf(event.nama_event)} style={{'--i':index} as React.CSSProperties}>
        <Link href={(demo?'/demo/kompetisi/':'/kompetisi/')+event.slug}>
         <span className="fx-track-text"><strong>{event.nama_event}</strong><small>{participantLabel(event.tipe)} · {eventPrice(event)}</small></span>
         <Icon name="arrow" size={18}/>
        </Link>
       </li>)}
      </ol>
     </div>
    </div>}
   </div>
  </div>
 </section>;
}
