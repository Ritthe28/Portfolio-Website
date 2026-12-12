import { loadEnvFile } from 'node:process'
import app from './app.js'

try {
  loadEnvFile(new URL('./.env', import.meta.url))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
app.get("/",(req,res)=>{
  res.send("Deployement is working fine")
})
const port = Number(process.env.PORT || 3001)
const host = process.env.HOST || '127.0.0.1'

app.listen(port, host, (error) => {
  if (error) throw error
  console.log(`Portfolio API listening on http://${host}:${port}`)
})
