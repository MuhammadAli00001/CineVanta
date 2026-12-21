import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import vm from 'node:vm';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const storage=new Map();
const sandbox=vm.createContext({window:{},sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}});
for(const f of ['demo-data.js','demo-booking.js'])vm.runInContext(readFileSync(path.join(root,f),'utf8'),sandbox,{filename:f});
const {movies,cinemas}=sandbox.window.CineVantaCatalogue;
const demo=sandbox.window.CineVantaDemo;
assert.equal(movies.length,18);assert.equal(movies.filter(m=>m.now).length,3);assert.equal(cinemas.length,4);
for(const m of movies)for(const a of [m.poster,m.art,m.journalArt].filter(Boolean))assert.ok(existsSync(path.join(root,a)),a);
for(const a of ['assets/auditorium.jpg','assets/preview.mp4','assets/map-lahore.jpg','assets/map-sargodha.jpg'])assert.ok(existsSync(path.join(root,a)),a);
const times=demo.shows('nightfall','demo-park','2027-01-01');assert.equal(times.length,4);assert.equal(demo.shows('wild','demo-park','2027-01-01').length,0);assert.equal(demo.shows('nightfall','not-a-venue','2027-01-01').length,0);
const show=times[0];assert.equal(demo.getSeats(show).seats.length,40);assert.ok(demo.getSeats(show).occupied.includes('A2'));
assert.throws(()=>demo.reserve(show,['A2']));assert.throws(()=>demo.reserve(show,['Z99']));assert.throws(()=>demo.reserve(show,[]));assert.throws(()=>demo.reserve(show,['A1','A1']));assert.throws(()=>demo.reserve(show,['A1','A3','A4','A5','A7','A8','B1']));
const b=demo.reserve(show,['A1','B1']);assert.equal(b.total,1600);assert.match(b.ref,/^DEMO-/);assert.equal(demo.list().length,1);assert.throws(()=>demo.reserve(show,['A1']));
assert.equal(demo.shows('nightfall','demo-park','2027-01-01')[0].occupied,6);demo.cancel(b.ref);assert.equal(demo.list()[0].status,'cancelled');assert.equal(demo.getSeats(show).occupied.includes('A1'),false);
const client=['index.html','tickets.html','app.js','demo-data.js','demo-booking.js','tickets.js','styles.css','operations.css'];
for(const f of client){const s=readFileSync(path.join(root,f),'utf8');assert.ok(!/\bfetch\s*\(|XMLHttpRequest|\/api\/|signin-with-chatgpt|appgprj_|admin\.html|cinestar\.pk|(?:https?:\/\/)(?!www\.w3\.org\/2000\/svg)/i.test(s),`Unexpected external or production reference in ${f}`);}
for(const f of ['index.html','tickets.html']){const s=readFileSync(path.join(root,f),'utf8');assert.ok(s.includes("connect-src 'none'"));for(const [,ref] of s.matchAll(/(?:src|href)="([^"#][^"]*)"/g)){assert.ok(existsSync(path.join(root,ref)),`Missing reference ${ref} in ${f}`);}}
for(const f of ['server.mjs','worker','drizzle','data','.openai','admin.html','admin.js','.env','dist'])assert.ok(!existsSync(path.join(root,f)),`Private file ${f} included`);
console.log('PASS: fictional catalogue & all assets, time and seat simulation, reservation conflicts, local tickets and cancellation, CSP, client route isolation, no private source files.');
