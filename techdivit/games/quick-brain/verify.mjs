import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
class Element {
 constructor(){this.children=[];this.style={};this.className='';this.textContent='';this.disabled=false;this.classList={add:n=>this.className+=' '+n};this.listeners={}}
 replaceChildren(...xs){this.children=xs}append(...xs){this.children.push(...xs)}addEventListener(name,fn){this.listeners[name]=fn}get lastElementChild(){return this.children.at(-1)}click(){if(!this.disabled)this.listeners.click?.()}
}
let total=0;
for(const f of fs.readdirSync('quick-brain').filter(f=>f.endsWith('.html')&&f!=='index.html')){
 const els=new Map();const doc={getElementById:id=>{if(!els.has(id))els.set(id,new Element);return els.get(id)},createElement:()=>new Element,addEventListener:()=>{}};
 const ctx=vm.createContext({document:doc,console});
 const html=fs.readFileSync('quick-brain/'+f,'utf8');
 vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
 let test=vm.runInContext(`(()=>{let bad=[];for(let i=0;i<2000;i++){const q=puzzle();if(q.choices.length!==4||new Set(q.choices).size!==4||q.choices.filter(v=>v===q.answer).length!==1)bad.push(q);if(GAME.type==='fraction'){let [a,b]=q.answer.split('/').map(Number);if(q.choices.filter(v=>{let [c,d]=v.split('/').map(Number);return a*d===b*c}).length!==1)bad.push(q)}}return bad.slice(0,3)})()`,ctx);
 assert.equal(test.length,0,JSON.stringify(test)); total+=2000;
 for(let i=0;i<10;i++){if(f==='memory-mosaic.html')doc.getElementById('next').click();const idx=vm.runInContext('current.choices.indexOf(current.answer)',ctx);doc.getElementById('choices').children[idx].click();assert.equal(doc.getElementById('score').textContent,i+1);doc.getElementById('next').click()}
 assert.equal(doc.getElementById('question').textContent,'Session complete!');
 doc.getElementById('next').click();assert.equal(doc.getElementById('score').textContent,0);
 if(f==='memory-mosaic.html')doc.getElementById('next').click();
 let idx=vm.runInContext('(current.choices.indexOf(current.answer)+1)%4',ctx);doc.getElementById('choices').children[idx].click();assert.equal(doc.getElementById('score').textContent,0);assert.equal(vm.runInContext('answered',ctx),true);doc.getElementById('restart').click();assert.equal(vm.runInContext('round',ctx),1);assert.equal(vm.runInContext('answered',ctx),false);
 console.log('PASS',f)
}
console.log(total,'generated questions checked.')
