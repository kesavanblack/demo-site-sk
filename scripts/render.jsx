import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from '../src/App'

export function render(path) {
  const base = import.meta.env.BASE_URL.slice(0, -1)
  return renderToString(
    <StaticRouter basename={import.meta.env.BASE_URL} location={base + path}>
      <App />
    </StaticRouter>,
  )
}
