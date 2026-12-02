const component = body => 'export default function App() {\n' + body + '\n}'
const state = "import {useState} from 'react'\n"
const counter = state + component("  const [count,setCount] = useState(0)\n  return <button onClick={() => setCount(n => n + 1)}>Count: {count}</button>")
const lifecycle = `import React, {useState} from 'react'
class Observe extends React.Component {
  componentDidMount() { this.props.log('componentDidMount') }
  componentDidUpdate(prev) { if (prev.count !== this.props.count) this.props.log('componentDidUpdate') }
  componentWillUnmount() { this.props.log('componentWillUnmount') }
  render() { return <p>Count: {this.props.count}</p> }
}
export default function App() {
  const [show,setShow] = useState(false)
  const [count,setCount] = useState(0)
  const [events,log] = React.useReducer((list,event) => [...list,event], [])
  return <><button onClick={() => setShow(!show)}>Mount / unmount</button>
    <button onClick={() => setCount(count+1)}>Update</button>
    {show && <Observe count={count} log={log}/>}
    <ol>{events.map((event,i) => <li key={i}>{event}</li>)}</ol></>
}`
const redux = `import {configureStore,createSlice} from '@reduxjs/toolkit'
import {Provider,useSelector,useDispatch} from 'react-redux'
const slice = createSlice({name:'score',initialState:0,reducers:{point:n=>n+1}})
const store = configureStore({reducer:{score:slice.reducer}})
function Board() {
  const score = useSelector(state=>state.score)
  const dispatch = useDispatch()
  return <button onClick={()=>dispatch(slice.actions.point())}>Score: {score}</button>
}
export default function App() { return <Provider store={store}><Board/></Provider> }`
const examples=[
 component("  const name = 'Sobhi'\n  return <article><h2>Hello, {name}!</h2><p>My first React profile.</p></article>"),
 component("  const topics = ['JSX','Elements','Fragments']\n  return <><h2>{topics.length} topics</h2><ul>{topics.map(t => <li key={t}>{t}</li>)}</ul></>"),
 "function Card({name,role}) { return <p><b>{name}</b> · {role}</p> }\n"+component("  return <><Card name='Sobhi' role='Designer'/><Card name='Omar' role='Developer'/></>"),
 counter,
 `import {useState,useEffect} from 'react'
export default function App() {
  const [seconds,setSeconds] = useState(0)
  useEffect(() => {
    const id = setInterval(()=>setSeconds(s=>s+1),1000)
    return ()=>clearInterval(id)
  },[])
  return <p>Seconds: {seconds}</p>
}`,
 state+component("  const [name,setName] = useState('')\n  const [saved,setSaved] = useState('')\n  return <form onSubmit={e=>{e.preventDefault();setSaved(name)}}><input required value={name} onChange={e=>setName(e.target.value)} placeholder='Name'/><button>Save</button><p>{saved}</p></form>"),
 `import {MemoryRouter,Routes,Route,Link,useParams} from 'react-router-dom'
function Profile(){const {id}=useParams();return <h2>User {id}</h2>}
export default function App(){return <MemoryRouter><nav><Link to="/">Home</Link> · <Link to="/user/5">User 5</Link></nav><Routes><Route path="/" element={<p>Choose a user.</p>}/><Route path="/user/:id" element={<Profile/>}/></Routes></MemoryRouter>}`,
 `import {useState} from 'react'
// A local JSON response keeps this example runnable offline.
const url='data:application/json,'+encodeURIComponent(JSON.stringify([{id:1,name:'Notebook'},{id:2,name:'Pen'}]))
export default function App(){
  const [items,setItems]=useState([])
  const [error,setError]=useState('')
  async function load(){try{const response=await fetch(url);if(!response.ok)throw Error('Request failed');setItems(await response.json())}catch(e){setError(e.message)}}
  return <><button onClick={load}>Load products</button><p>{error}</p>{items.map(p=><p key={p.id}>{p.name}</p>)}</>
}`,
 redux,redux,component("  return <main><h1>Production preview</h1><p>Edit this release message and run again.</p></main>")
]
export function starter(unit,topic=''){
 return /lifecycle|دورة الحياة/i.test(topic)?lifecycle:examples[unit-1]||counter
}
export const diagrams=[
 ['شجرة المكوّنات|Component tree','App|نقطة بداية الواجهة|The interface root','Profile|يجمع أجزاء البطاقة|Groups the profile sections','Avatar + Bio|يعرض كل ابن جزءًا مستقلًا|Each child renders one part'],
 ['من JSX إلى الشاشة|From JSX to screen','JSX|وصف الواجهة في الكود|Interface description in code','React elements|يحوّل المترجم الوسوم إلى عناصر|The compiler turns markup into elements','DOM|تطبّق React التغييرات اللازمة|React commits the required changes'],
 ['دورة حياة الصنف|Class lifecycle','Mount|constructor ثم render، وبعد تحديث DOM تعمل componentDidMount|constructor → render → DOM commit → componentDidMount','Update|عند تغيّر props أو state يحدث render، ثم commit، ثم componentDidUpdate|New props or state → render → commit → componentDidUpdate','Unmount|قبل إزالة المكوّن تنظّف الاشتراكات في componentWillUnmount|Clean up subscriptions in componentWillUnmount before removal'],
 ['من يملك القيمة؟|Who owns the value?','State|الأب يحتفظ بالنتيجة عبر useState أو this.state|The parent owns the score in useState or this.state','Props|يرسل الأب النتيجة ودالة التحديث إلى الابن|The parent passes the score and callback to the child','Event|الابن يستدعي الدالة؛ يحدّث الأب حالته ويرسل القيمة التالية|The child calls the callback; the parent updates and passes the next value'],
 ['التأثير والتنظيف|Effect and cleanup','Render|احسب الواجهة من القيم الحالية|Calculate the view from current values','Effect|بعد تثبيت الواجهة ابدأ المزامنة الخارجية|Start external synchronization after commit','Cleanup|أوقف المزامنة السابقة قبل إعادة التأثير أو عند الإزالة|Stop the previous synchronization before rerun or unmount'],
 ['الحقل المضبوط|Controlled input','onChange|اقرأ النص من الحقل|Read the edited text','setName|احفظ القيمة الجديدة في الحالة|Store the new value in state','value|أعد عرض الحقل والمعاينة من القيمة نفسها|Render input and preview from the same value'],
 ['مطابقة عنوان|Matching a route','/user/5|المستخدم يختار الرابط|The user follows the link','/user/:id|يطابق الموجّه الجزء المتغير|The router matches the dynamic segment','useParams()|يقرأ المكوّن id كنص قيمته 5|The component reads id as the string 5'],
 ['حالات الطلب|Request states','Loading|اعرض انتظارًا عند بدء الطلب|Show progress when the request starts','Success|اقرأ JSON واعرض القائمة أو الحالة الفارغة|Read JSON and render items or an empty state','Error|عند فشل الطلب اعرض سببًا وإعادة محاولة|On failure show an error and retry action'],
 ['دورة بيانات Redux|Redux data flow','dispatch(action)|تصف الواجهة ما حدث|The UI describes an event','reducer|يحسب الحالة التالية من الحدث والحالة السابقة|Computes next state from the action and previous state','selector|تقرأ الواجهة القيمة المحدّثة من المخزن|The UI reads the updated value from the store'],
 ['ربط الشريحة بالواجهة|Connecting a slice','createSlice|عرّف الحالة والمخفّضات والأحداث|Define slice state, reducers and actions','configureStore|سجّل المخفّض تحت مفتاح في المخزن|Register the reducer under a store key','Provider|يتيح للمكوّنات القراءة والإرسال عبر الخطافات|Enables components to select state and dispatch'],
 ['من التطوير إلى النشر|From development to deployment','Source|ملفات JSX والأنماط|JSX and style sources','Build|يترجم Vite التطبيق إلى ملفات dist|Vite builds the application into dist','Host|يقدّم المضيف الملفات للمتصفح|The host serves the output to browsers']
]

