const shortlistKey = 'woospik.shortlist.v1';
let temporaryChoices = {};
function readChoices(){
 try {const saved=JSON.parse(localStorage.getItem(shortlistKey)||'{}');return {...saved,...temporaryChoices}}
 catch {return temporaryChoices}
}
function saveButton(key,label){
 const button=document.createElement('button');button.className='save-choice';
 function refresh(){const chosen=!!readChoices()[key];button.textContent=chosen?'✓ 저장됨':'＋ 저장';button.setAttribute('aria-pressed',String(chosen));button.setAttribute('aria-label',label+' '+(chosen?'저장 해제':'저장'))}
 button.onclick=()=>{
  const choices=readChoices();choices[key]=!choices[key];
  try {localStorage.setItem(shortlistKey,JSON.stringify(choices));temporaryChoices={}}
  catch {temporaryChoices=choices;document.querySelector('#save-status').textContent='브라우저 저장을 사용할 수 없어 현재 화면에서만 보관합니다.'}
  refresh();if(location.hash==='#saved')render();
 };refresh();return button;
}
