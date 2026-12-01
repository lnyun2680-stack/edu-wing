import {createHmac,timingSafeEqual} from 'node:crypto';
export function equal(a,b){const x=Buffer.from(String(a)),y=Buffer.from(String(b));return x.length===y.length&&timingSafeEqual(x,y)}
export function configured(){return (process.env.DEMO_PASSWORD||'').length>=16&&(process.env.SESSION_SECRET||'').length>=32;}
const sign=v=>createHmac('sha256',process.env.SESSION_SECRET).update(v).digest('hex');
export function cookie(){const v=String(Date.now()+8*3600000);return `edu_session=${v}.${sign(v)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800`}
export function valid(req){if(!configured())return false;const token=(req.headers.get('cookie')||'').match(/(?:^|;\s*)edu_session=([^;]+)/)?.[1]||'';const [v,s]=token.split('.');return !!v&&!!s&&Number(v)>Date.now()&&equal(s,sign(v));}
export function reply(data,status=200,headers={}){return Response.json(data,{status,headers:{'Cache-Control':'no-store',...headers}})}
export function same(req){const origin=req.headers.get('origin');return !origin||origin===new URL(req.url).origin;}
