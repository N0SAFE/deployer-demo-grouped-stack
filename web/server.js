import { createServer } from 'node:http'
const port = Number(process.env.PORT ?? 3000)
const api = process.env.CATALOG_API_URL ?? ''
createServer(async (req,res) => {
  if (req.url === '/health') { res.writeHead(200,{'content-type':'application/json'}); res.end(JSON.stringify({status:'ok'})); return }
  let health = null; try { if (api) health = await (await fetch(`${api}/health`)).json() } catch (e) { health = { error: String(e) } }
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'})
  res.end(`<!doctype html><meta charset="utf-8"><title>grouped-stack</title><body style="font:14px system-ui;background:#101a14;color:#e8f5ee;margin:2rem">
<h1>grouped-stack · web</h1><p>CATALOG_API_URL=<code>${api || '(unset)'}</code></p><p>API health: <code>${JSON.stringify(health)}</code></p></body>`)
}).listen(port,'0.0.0.0',()=>console.log(`web on ${port}`))
