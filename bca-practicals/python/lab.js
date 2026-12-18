
'use strict';
const rounds=JSON.parse(document.getElementById('round-data').textContent);
const el=id=>document.getElementById(id);
let index=0,score=0,checked=false;
function render(){
 const r=rounds[index];checked=false;
 el('meter').textContent='ROUND '+(index+1)+' / '+rounds.length;
 el('progress').value=index;el('call').textContent=r.call;
 const area=el('options');area.replaceChildren();
 const choices=r.options.map((v,i)=>({v,i}));
 for(let i=choices.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[choices[i],choices[j]]=[choices[j],choices[i]];}
 for(const c of choices){const label=document.createElement('label');label.className='option';
 const input=document.createElement('input');input.type='radio';input.name='answer';input.value=String(c.i);input.required=true;
 const code=document.createElement('code');code.textContent=c.v;label.append(input,code);area.append(label);}
 el('feedback').hidden=true;el('next').hidden=true;el('check').disabled=false;
}
el('form').addEventListener('submit',e=>{
 e.preventDefault();if(checked)return;
 const selected=new FormData(e.currentTarget).get('answer');if(selected===null)return;
 checked=true;const r=rounds[index],ok=Number(selected)===0;if(ok)score++;
 const f=el('feedback');f.className=ok?'good':'bad';
 f.textContent=(ok?'Correct. ':'Correct value: '+r.options[0]+'. ')+r.note;f.hidden=false;
 el('check').disabled=true;el('options').querySelectorAll('input').forEach(x=>x.disabled=true);
 el('progress').value=index+1;el('next').textContent=index===rounds.length-1?'See score':'Next round';
 el('next').hidden=false;el('next').focus();
});
el('next').addEventListener('click',()=>{
 if(!checked)return;index++;
 if(index===rounds.length){el('exercise').hidden=true;el('result').hidden=false;el('meter').textContent='COMPLETE';el('score').textContent=score+' / '+rounds.length+' correct';el('reset').focus();}
 else{render();el('options').querySelector('input').focus();}
});
el('reset').addEventListener('click',()=>{index=0;score=0;el('exercise').hidden=false;el('result').hidden=true;render();el('options').querySelector('input').focus();});
render();
