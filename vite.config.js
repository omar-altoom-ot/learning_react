import react from '@vitejs/plugin-react'
import { build, defineConfig } from 'vite'
import {fileURLToPath} from 'node:url'
const runtime=fileURLToPath(new URL('./src/preview-runtime.js',import.meta.url))
export default defineConfig({
 base:'./',
 plugins:[react(),{
  name:'isolated-react-runtime',
  resolveId(id){if(id==='virtual:preview-runtime') return '\0preview-runtime'},
  async load(id){
   if(id!=='\0preview-runtime') return
   this.addWatchFile(runtime)
   const result=await build({configFile:false,logLevel:'error',define:{'process.env.NODE_ENV':'"production"'},build:{write:false,lib:{entry:runtime,name:'MasarPreview',formats:['iife']},minify:true}})
   return 'export default '+JSON.stringify(result[0].output.find(file=>file.type==='chunk').code)
  }
 }]
})

