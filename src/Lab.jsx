import CodeEditor from './CodeEditor'
import {concepts} from './concept-figures'
import {useState} from 'react'
import {transform} from 'sucrase'
import runtime from 'virtual:preview-runtime'
import {diagrams,starter} from './labs'

function documentFor(files){
 const compiled={}
 for(const [name,source] of Object.entries(files)){
   try{compiled[name]=transform(source,{transforms:['jsx','imports'],jsxRuntime:'classic',production:true}).code}
   catch(e){throw Error(name+' — '+e.message)}
 }
 const data=JSON.stringify(compiled).replaceAll('<','\\u003c')
 return '<!doctype html><meta charset="utf-8"><style>body{font:16px/1.6 system-ui;color:#183531;padding:12px}button,input{font:inherit;padding:5px;margin:3px}pre{white-space:pre-wrap;color:#9a2222}</style><main id="root"></main><pre id="errors" hidden></pre><script type="application/json" id="project">'+data+'</script><script>'+runtime.replace(/<\/script/gi,'<\\/script')+'</script>'
}
export function Diagram({unit,english,topic}){
 const [caption,...nodes]=concepts.find(([match])=>match.test(topic || ""))?.[1] || diagrams[unit-1]
 return <figure className="flow"><figcaption>{caption.split('|')[Number(english)]}</figcaption><div>{nodes.map(node=>{const [label,ar,en]=node.split('|');return <section key={label}><strong dir="ltr">{label}</strong><p>{english?en:ar}</p></section>})}</div></figure>
}
export default function Lab({unit,english,topic}){
 const tr=(ar,en)=>english?en:ar
 const initial=()=>({'App.jsx':starter(unit,topic)})
 const [files,setFiles]=useState(initial),[active,select]=useState('App.jsx'),[name,setName]=useState('')
 const [result,setResult]=useState(null),[error,setError]=useState('')
 function run(){try{setResult({html:documentFor(files)});setError('')}catch(e){setError(e.message);setResult(null)}}
 function add(){const file=name.trim().replace(/\.jsx$/,'')+'.jsx'
 if(!/^[A-Za-z][\w-]*\.jsx$/.test(file)||Object.hasOwn(files,file)){setError(tr('اختر اسم ملف جديدًا مثل Card','Choose a new file name such as Card'));return}
 setFiles({...files,[file]:'export default function Component() {\n  return <p>Hello!</p>\n}'});select(file);setName('');setError('')}
 return <section className="lab"><h2>{tr('مختبر React','React playground')}</h2><p>{tr('عدّل مثال الوحدة ثم شغّله. لإضافة مكوّن، أنشئ ملفًا واستورده مثل','Edit the module example and run it. To add a component, create a file and import it like')} <code dir="ltr">import Card from './Card'</code>.</p><div className="labbar">{Object.keys(files).map(file=><button aria-pressed={active===file} onClick={()=>select(file)} key={file}>{file}</button>)}<input aria-label={tr('اسم الملف','File name')} placeholder="Card.jsx" value={name} onChange={e=>setName(e.target.value)}/><button onClick={add}>{tr('أضف ملفًا','Add file')}</button></div><CodeEditor key={active} name={active} value={files[active]} onChange={value=>setFiles({...files,[active]:value})}/><button onClick={run}>{tr('▶ تشغيل','▶ Run')}</button>{error&&<pre dir="ltr" role="alert">{error}</pre>}{result&&<Frame key={runId(result)} html={result.html} english={english}/>}</section>
}
const ids=new WeakMap();let next=0
function runId(result){if(!ids.has(result))ids.set(result,++next);return ids.get(result)}
function Frame({html,english}){return <iframe title={english?'React result':'نتيجة تشغيل React'} sandbox="allow-scripts" srcDoc={html}/>}



