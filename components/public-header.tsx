'use client';
import {useEffect,useRef,useState} from 'react';
import Link from './motion-link';
import {Brand} from './brand';
import {Icon} from './icon';
import {ThemeSelect} from './theme';
import {portalRoot} from '@/lib/permissions';
import type {Role} from '@/lib/types';
export function PublicHeader({links,profile,demo=false,logo}:{links:{label:string;href:string}[];profile:{nama:string;role:Role}|null;demo?:boolean;logo?:string}){
 const [open,setOpen]=useState(false),main=links.slice(0,3),extra=links.slice(3);
 const toggle=useRef<HTMLButtonElement>(null),more=useRef<HTMLDetailsElement>(null);
 const close=()=>{setOpen(false);if(more.current)more.current.open=false;};
 useEffect(()=>{
  const onKey=(event:KeyboardEvent)=>{
   if(event.key!=='Escape')return;
   if(more.current?.open){more.current.open=false;more.current.querySelector('summary')?.focus();return;}
   if(open){setOpen(false);toggle.current?.focus();}
  };
  const onPointer=(event:PointerEvent)=>{if(more.current?.open&&!more.current.contains(event.target as Node))more.current.open=false;};
  document.addEventListener('keydown',onKey);document.addEventListener('pointerdown',onPointer);
  return()=>{document.removeEventListener('keydown',onKey);document.removeEventListener('pointerdown',onPointer);};
 },[open]);
 return <header className="public-header"><div className="public-nav">
  <Brand logo={logo}/>
   <button ref={toggle} type="button" className="icon-button public-menu" aria-label={open?'Tutup menu publik':'Buka menu publik'} aria-controls="public-links" aria-expanded={open} onClick={()=>setOpen(!open)}><Icon name={open?'close':'menu'} size={22}/></button>
  <nav id="public-links" className={'public-links '+(open?'open':'')} aria-label="Navigasi publik">
   <Link href={demo?'/demo':'/'} onClick={close}>Beranda</Link>
   {main.map(link=><Link key={link.href} href={link.href} onClick={close}>{link.label}</Link>)}
   {extra.length>0&&<details className="more-menu" ref={more}><summary>Jelajahi <Icon name="down" size={15}/></summary><div>{extra.map(link=><Link key={link.href} href={link.href} onClick={close}>{link.label}</Link>)}</div></details>}
   <Link href="/message" onClick={close}>Message</Link>
  </nav>
  <div className="public-nav-actions">
   {profile?<Link className="button secondary account-entry" href={portalRoot(profile.role)}><Icon name="grid" size={16}/>Dashboard</Link>:<Link className="button secondary account-entry" href="/masuk"><Icon name="user" size={16}/>Akun</Link>}
   <ThemeSelect/>
  </div>
 </div></header>;
}
