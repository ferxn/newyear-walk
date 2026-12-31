// อ่าน issue ที่ขึ้นต้นด้วย [wish] ทุกอันที่ยังเปิดอยู่ เขียนลง wishes.json แล้วปิด issue
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

export function parse(body){
  const line=String(body||'').split(/\r?\n/).find(l=>l.trim().startsWith('{'));
  if(!line)return null;
  let v;try{v=JSON.parse(line)}catch{return null}
  const {id,n,w,o}=v,text=(s,max)=>typeof s=='string'&&s.trim().length>0&&s.length<=max;
  if(typeof id!='string'||!/^[a-z0-9]{6,30}$/.test(id)||!text(n,20)||!text(w,100)||typeof o!='string'||!/^[0-9.]{1,60}$/.test(o))return null;
  return {id,n:n.trim(),w:w.trim(),o};
}
export function merge(list,items){
  const ids=new Set(list.map(v=>v.id)),out=[...list];
  for(const v of items)if(v&&!ids.has(v.id)){ids.add(v.id);out.push(v)}
  return out.slice(-500);
}
const format=l=>l.length?'[\n'+l.map(v=>JSON.stringify(v)).join(',\n')+'\n]\n':'[]\n';

if(import.meta.url===pathToFileURL(process.argv[1]).href){
  const git=(...a)=>execFileSync('git',a,{stdio:'inherit'}),repo=process.env.GITHUB_REPOSITORY;
  const api=async(path,opt={})=>{const r=await fetch(`https://api.github.com/repos/${repo}/${path}`,{...opt,headers:{authorization:`Bearer ${process.env.GH_TOKEN}`,accept:'application/vnd.github+json'}});if(!r.ok)throw Error(`${path}: ${r.status}`);return r.json()};
  const issues=(await api('issues?state=open&sort=created&direction=asc&per_page=100')).filter(i=>!i.pull_request&&i.title.startsWith('[wish]'));
  // ไฟล์อาจถูกแก้ระหว่างนี้ จึงดึงใหม่แล้วลองอีกครั้ง
  for(let k=0;;k++){
    git('fetch','origin','main');git('reset','--hard','origin/main');
    const old=readFileSync('wishes.json','utf8'),next=format(merge(JSON.parse(old),issues.map(i=>parse(i.body))));
    if(next===old)break;
    writeFileSync('wishes.json',next);
    git('-c','user.name=github-actions[bot]','-c','user.email=41898282+github-actions[bot]@users.noreply.github.com','commit','-am','Add wishes');
    try{git('push','origin','HEAD:main');break}catch(e){if(k==3)throw e}
  }
  for(const i of issues)await api('issues/'+i.number,{method:'PATCH',body:JSON.stringify({state:'closed',state_reason:parse(i.body)?'completed':'not_planned'})});
}
