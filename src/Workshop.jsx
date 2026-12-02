import Lab, {Diagram} from './Lab'
import {useState} from 'react'
import groups from './workshops.json'
import handouts from './handouts.json'

function Handout({text}) {
 return text.split(/^```[^\n]*\r?\n([\s\S]*?)^```[^\n]*$/gm).map((part,i)=>i%2
   ? <pre key={i}><code>{part.trim()}</code></pre>
   : part.split(/\r?\n/).map((line,j)=>{
     const value=line.trim().replaceAll('**','').replace(/^- \[ \] /,'☐ ')
     if(!value || value==='---') return null
     if(value.startsWith('#')) return <h3 key={j}>{value.replace(/^#+\s*/,'')}</h3>
     return <p key={j}>{value.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\))/).map((s,k)=>{
       const link=s.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/)
       return link?<a key={k} href={link[2]}>{link[1]}</a>:s
     })}</p>
   }))
}
const links={1:['https://react.dev/learn','https://vite.dev/guide/'],4:['https://react.dev/reference/react/useState','https://react.dev/learn/managing-state'],7:['https://reactrouter.com/']}
export default function Workshop({number,english,modules}){
 const group=groups[number-1], en=Number(english)
 const [checks,setChecks]=useState(()=>{try{return JSON.parse(localStorage.getItem('masar-workshops')||'{}')||{}}catch{return {}}})
 function check(id){const updated={...checks,[id]:!checks[id]};setChecks(updated);try{localStorage.setItem('masar-workshops',JSON.stringify(updated))}catch{/* Session only */}}
 return <><a className="back" href="#home">{english?'Back to curriculum':'العودة للمنهج'}</a><div className="reading workshop"><aside><h2>{english?'Practice workbook':'دفتر التطبيق'}</h2>{groups.map((_,i)=><a key={i} href={'#workshop/'+(i+1)} className={i+1===number?'selected':''}>{i+1}. {modules[i].title}</a>)}</aside><article key={number}><small>{english?'Module':'الوحدة'} {number}</small><h1>{modules[number-1].title}</h1><p>{english?'Work through each example, complete the exercise and check your result.':'افتح المواضيع بالترتيب، جرّب المثال، ثم نفّذ التاسك وقارن النتيجة.'}</p><Diagram unit={number} english={english}/><Lab key={number} unit={number} english={english} topic={number===3?"Lifecycle":""}/>{group.topics.map(([name,ar,xe,task,xt,out,xo,code],i)=>{
 const id=number+'-'+i,title=name.split(' / ')[en]||name
 return <details className="practice" key={id} open={i===0}><summary>{checks[id]?'✓ ':''}{i+1}. {title}</summary><p>{english?xe:ar}</p><pre dir="ltr"><code>{code.replaceAll('↵','\n')}</code></pre><div className="exercise"><strong>{english?'Your task':'التاسك'}</strong><p>{english?xt:task}</p><strong>{english?'Expected result':'النتيجة المتوقعة'}</strong><p>{english?xo:out}</p></div><label><input type="checkbox" checked={!!checks[id]} onChange={()=>check(id)}/> {english?'I tested my result':'جرّبت الحل وتحقّقت من النتيجة'}</label></details>
 })}<section className="assignment"><h2>{english?'Module project':'مشروع الوحدة'}</h2><p>{group.project[en]}</p></section>{handouts[number]?<details><summary>{english?'Original course notes and self-assessment':'المادة الأصلية والأمثلة والتقييم الذاتي (English)'}</summary><div lang="en" dir="ltr" className="notes"><Handout text={handouts[number]}/></div></details>:<section><h3>{english?'Further reading':'للقراءة'}</h3>{links[number]?.map(url=><p key={url}><a href={url}>{url}</a></p>)}</section>}<div className="actions"><a href={'#lesson/'+(number-1)+'/0'}>{english?'Related lessons':'شرح الدروس المرتبطة'}</a><a href={number<10?'#workshop/'+(number+1):'#lesson/10/0'}>{english?'Next module':'الوحدة التالية'}</a></div></article></div></>
}

