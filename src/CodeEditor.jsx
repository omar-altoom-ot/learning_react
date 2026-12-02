import {useMemo,useRef} from 'react'
import Prism from 'prismjs'
import 'prismjs/components/prism-jsx'
import './editor.css'

export default function CodeEditor({name,value,onChange}) {
  const paint=useRef(null)
  const html=useMemo(()=>Prism.highlight(value,Prism.languages.jsx,'jsx'),[value])
  function sync(event) {
    paint.current.scrollTop=event.currentTarget.scrollTop
    paint.current.scrollLeft=event.currentTarget.scrollLeft
  }
  return <div className="code-editor" dir="ltr">
    <pre ref={paint} aria-hidden="true"><code dangerouslySetInnerHTML={{__html:html+'\n'}}/></pre>
    <textarea aria-label={name} value={value} onChange={e=>onChange(e.target.value)}
      onScroll={sync} wrap="off" autoCapitalize="off" spellCheck={false}/>
  </div>
}
