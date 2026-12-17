const towns='금곡동 능동 목동 반송동 방교동 산척동 석우동 송동 신동 여울동 영천동 장지동 중동 청계동'.split(' ');
const picker=document.querySelector('.towns'),input=document.querySelector('input'),more=document.querySelector('#more'),results=document.querySelector('#results'),count=document.querySelector('#count');
let offices=[],limit=30;
const normalized=s=>s.replace(/\s/g,'').replace(/오산동/g,'여울동').toLowerCase();
function params(){return new URLSearchParams(location.hash.slice(1))}
function town(){const value=params().get('town');return towns.includes(value)||value==='동 확인 중'?value:'전체'}
function draw(){
 const selected=town(),terms=input.value.trim().split(/\s+/).map(normalized);
 const found=offices.filter(([name,addr,id,d])=>{
  if(selected!=='전체'&&(d||'동 확인 중')!==selected)return false;
  const searchable=normalized([name,addr,id,d].join(' '));
  const compactId=normalized(id).replaceAll('-','');
  return terms.every(w=>searchable.includes(w)||compactId===w.replaceAll('-',''));
 });
 count.textContent=selected+' · 검색 결과 '+found.length+'곳';
 for(const a of picker.children)a.setAttribute('aria-current',String(a.textContent===selected));
 results.replaceChildren();more.hidden=found.length<=limit;
 if(!found.length){
  const hint=document.createElement('p'),reset=document.createElement('a');
  hint.textContent='현재 조건에 맞는 사무소가 없습니다. 다른 동이나 검색어로 찾아보세요.';
  reset.href='dongtan.html';reset.textContent='검색 조건 지우고 전체 보기';
  results.append(hint,reset);
 }
 for(const [name,addr,id,d] of found.slice(0,limit)){
  const box=document.createElement('article'),title=document.createElement('strong'),line=document.createElement('p'),meta=document.createElement('small'),map=document.createElement('a');
  box.className='office';title.textContent=name;line.textContent='화성시 동탄구 '+addr;meta.textContent=(d||'동 확인 중')+' · 등록번호 '+id+' · ';map.target='_blank';map.rel='noopener noreferrer';map.textContent='지도 보기';map.href='https://map.naver.com/p/search/'+encodeURIComponent('화성시 동탄구 '+addr+' '+name);box.append(title,saveButton("office:"+id,name),line,meta,map);results.append(box);
 }
}
for(const d of ['전체',...towns,'동 확인 중']){const a=document.createElement('a');a.textContent=d;a.href='#town='+encodeURIComponent(d);picker.append(a)}
input.value=new URLSearchParams(location.search).get('q')||'';
async function load(){try{const reply=await fetch('offices.json');if(!reply.ok)throw Error();offices=await reply.json();draw()}catch{count.textContent='사무소 목록을 불러오지 못했습니다. 아래 공식 조회를 이용하세요.'}}
input.oninput=()=>{
 const url=new URL(location.href);
 if(input.value.trim())url.searchParams.set('q',input.value.trim());else url.searchParams.delete('q');
 history.replaceState(null,'',url);
 limit=30;draw();
};
window.addEventListener('popstate',()=>{input.value=new URLSearchParams(location.search).get('q')||'';limit=30;draw()});
window.onhashchange=()=>{limit=30;draw()};more.onclick=()=>{limit+=30;draw()};load();
