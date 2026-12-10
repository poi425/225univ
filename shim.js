/* univ225 — Supabase 저장소 연결 (claude.use 대신) */
(function(){
  const C=window.UNIV_CONFIG||{};
  if(!window.supabase||!C.url||!C.anonKey||/YOUR-/.test(C.url+C.anonKey)){console.warn('univ225: config.js를 채워 주세요');return}
  let U=String(C.url).trim();try{U=new URL(U).origin}catch(e){}
  const sb=window.supabase.createClient(U,String(C.anonKey).trim(),{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
  window.__sb=sb;
  const VIEW=/^#s-/.test(location.hash);
  let session=null;
  const ready=sb.auth.getSession().then(r=>(session=r.data.session||null)).catch(()=>null);
  const authed=new Promise(res=>{ready.then(s=>{if(s)res(s)});sb.auth.onAuthStateChange((ev,s)=>{session=s;if(s)res(s)})});
  const T='docs';
  const snap=row=>({exists:!!row,data:()=>row?row.data:undefined,metadata:{fromCache:false}});
  const doc=path=>({
    async get(){const {data,error}=await sb.from(T).select('data').eq('path',path).maybeSingle();if(error)throw error;return snap(data)},
    async set(v){if(!session)throw new Error('login');const {error}=await sb.from(T).upsert({path,owner:session.user.id,data:v,updated_at:new Date().toISOString()});if(error)throw error},
    async delete(){const {error}=await sb.from(T).delete().eq('path',path);if(error)throw error}
  });
  const downloads={async save({filename,data}){
    const blob=data instanceof Blob?data:new Blob([data],{type:/\.json$/i.test(filename)?'application/json':/\.pdf$/i.test(filename)?'application/pdf':'text/plain;charset=utf-8'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  }};
  window.claude={async use(n){
    if(n==='db'){await ready;return {doc}}
    if(n==='user'){const s=await authed;return {id:async()=>s.user.id,name:async()=>s.user.user_metadata&&s.user.user_metadata.name||''}}
    if(n==='downloads')return downloads;
    return null;
  }};
  function gate(){
    const g=document.createElement('div');g.className='gate';
    g.innerHTML='<div class="gbox"><b>UNIV225</b><button id="gLogin"><svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Google로 로그인</button><small id="gMsg"></small></div>';
    document.body.appendChild(g);
    g.querySelector('#gLogin').onclick=async()=>{g.querySelector('#gMsg').textContent='이동하는 중…';
      const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});
      if(error)g.querySelector('#gMsg').textContent='로그인하지 못했어요';};
  }
  document.addEventListener('DOMContentLoaded',()=>{
    if(VIEW)return;
    ready.then(s=>{
      if(!s)gate();
      const b=document.getElementById('logout');
      if(b&&s){b.hidden=false;b.onclick=async()=>{await sb.auth.signOut();try{localStorage.removeItem('wonggoham.v1')}catch(e){}location.reload()}}
    });
  });
})();
