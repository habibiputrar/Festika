import type {IconName} from './icon';

// Visual identity per competition, derived from the event name stored in the CMS.
export type Track='web'|'ctf'|'kti'|'other';

export function trackOf(name:string):Track{
 const value=name.toLowerCase();
 if(value.includes('flag')||value.includes('ctf'))return 'ctf';
 if(value.includes('web'))return 'web';
 if(value.includes('tulis')||value.includes('ilmiah'))return 'kti';
 return 'other';
}

export const trackIcon:Record<Track,IconName>={web:'globe',ctf:'shield',kti:'edit',other:'flag'};

export function participantLabel(tipe:string|null|undefined){
 return tipe==='tim'?'Beregu':tipe==='individu'?'Individu':'Format akan diumumkan';
}
