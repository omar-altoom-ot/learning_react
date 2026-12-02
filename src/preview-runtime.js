import React from 'react'
import * as client from 'react-dom/client'
import * as router from 'react-router-dom'
import * as toolkit from '@reduxjs/toolkit'
import * as bindings from 'react-redux'
import axios from 'axios'

const packages = {react: React, 'react-dom/client': client, 'react-router-dom': router, '@reduxjs/toolkit': toolkit, 'react-redux': bindings, axios}
const files = JSON.parse(document.querySelector('#project').textContent)
const cache = new Map()
function requireModule(name) {
  if (Object.hasOwn(packages,name)) return packages[name]
  const key = name.replace(/^\.\//,'').replace(/\.(jsx|js)$/,'') + '.jsx'
  if (!Object.hasOwn(files,key)) throw Error('Unknown module: ' + name)
  if (!cache.has(key)) {
    const module = {exports:{}}
    cache.set(key,module)
    Function('require','module','exports','React', files[key])(requireModule,module,module.exports,React)
  }
  return cache.get(key).exports
}
function report(error) {
  const message=document.querySelector('#errors')
  message.textContent=error?.message || String(error)
  message.hidden=false
}
window.addEventListener('error',event=>report(event.error || event.message))
window.addEventListener('unhandledrejection',event=>report(event.reason))
try {
  const App=requireModule('./App').default
  if (!App) throw Error('App.jsx needs a default export.')
  client.createRoot(document.querySelector('#root'),{onUncaughtError:report}).render(React.createElement(App))
} catch(error){report(error)}

