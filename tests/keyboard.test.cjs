const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const js = html.slice(html.indexOf('function wireComputerKeyboard()'),html.indexOf('/* ── global controls'));

function setup() {
 const d={}, w={}, played=[];
 let resume;
 const heldKeys = new Map();
 const engine = {start:()=>new Promise(resolve=>{resume=resolve;}),noteOn:m=>played.push(['on',m]),noteOff:()=>{},allOff:()=>{}};
 vm.runInNewContext(js+'\nwireComputerKeyboard();',{
   document:{addEventListener:(t,f)=>{d[t]=f;}},
   window:{addEventListener:(t,f)=>{w[t]=f;}},
   heldKeys,KEYMAP:{z:0},baseMidi:()=>60,inst:()=>({kind:'keys'}),
   engine,keyNodes:new Map(),keyOverride:null,paintDisplay:()=>{},toast:()=>{}
 });
 const input={key:'z',preventDefault:()=>{}};
 return {press:()=>d.keydown(input),release:()=>d.keyup(input),blur:()=>w.blur(),resume:()=>resume(),played};
}

test('quickly released notes do not start after delayed Web Audio resumes',async()=>{
 const h=setup(); const p=h.press(); h.release(); h.resume(); await p;
 assert.deepEqual(h.played,[]);
});
test('blur cancels a pending note',async()=>{
 const h=setup(); const p=h.press(); h.blur(); h.resume(); await p;
 assert.deepEqual(h.played,[]);
});
test('a held key still plays when Web Audio is ready',async()=>{
 const h=setup(); const p=h.press(); h.resume(); await p;
 assert.deepEqual(h.played,[['on',60]]);
});
