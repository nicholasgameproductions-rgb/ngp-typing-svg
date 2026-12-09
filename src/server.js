import http from 'node:http';
import {handle} from './worker.js';
const port=Number(process.env.PORT||8787);
http.createServer(async(req,res)=>{try{const response=await handle(new Request('http://localhost'+(req.url||'/'),{method:req.method}));res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));}catch(e){console.error(e);res.writeHead(500);res.end('Internal server error');}}).listen(port,'0.0.0.0',()=>console.log('NGP Typing SVG running on port '+port));
