import type {Publication} from '@/lib/content-model';
import {text} from '@/lib/content-model';
export function timelineDate(value:string){if(!value)return '';const date=new Date(value.length===10?value+'T00:00:00+07:00':value);return Number.isFinite(date.getTime())?new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(date):'';}
export function CompetitionTimeline({items,headingLevel=3}:{items:Publication[];headingLevel?:3|4}){
 const Heading=headingLevel===4?'h4':'h3';
 return <ol className="timeline-grid">{items.toSorted((a,b)=>a.sort_order-b.sort_order).map((item,index)=>{
  const start=text(item.payload,'start'),end=text(item.payload,'end'),description=text(item.payload,'description');
  return <li key={item.id}>
   <span className="timeline-dot" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
   <Heading>{item.title}</Heading>
   <div className="timeline-dates"><time dateTime={start}>{timelineDate(start)}</time>{end&&end!==start&&<><span>sampai</span><time dateTime={end}>{timelineDate(end)}</time></>}</div>
   {description&&<p>{description}</p>}
  </li>;
 })}</ol>;
}
