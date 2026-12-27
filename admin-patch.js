window.renderAdmin = function(){
  if(!state.admin){
    pageEl.innerHTML=`<h1>⚙️ စီမံခန့်ခွဲမှု</h1><p class="lead">စီမံခန့်ခွဲသူ ဝင်ရောက်ရန် လိုအပ်ပါသည်။</p><div class="card" style="max-width:420px"><div class="field"><label>စကားဝှက်</label><input type="password" class="admin-input" id="adminPass" placeholder="စကားဝှက်"></div><button class="btn primary" id="adminLogin">ဝင်ရောက်ပါ</button><div id="adminMsg" style="margin-top:12px"></div><div class="note" style="margin-top:16px;font-size:12.5px">မူလစကားဝှက် — <code class="inline">admin123</code></div></div>`;
    document.getElementById('adminLogin').onclick=()=>{
      const v=document.getElementById('adminPass').value;
      if(v===state.settings.password){
        state.admin=true; sessionStorage.setItem(LS.admin,'1'); window.renderAdmin();
      }else{
        document.getElementById('adminMsg').innerHTML='<div class="msg err">❌ စကားဝှက် မှားနေပါသည်</div>';
      }
    };
    return;
  }

  pageEl.innerHTML=`<h1>⚙️ စီမံခန့်ခွဲမှု</h1>
  <p class="lead">ဤစာမျက်နှာသည် စီမံခန့်ခွဲသူအတွက်သာ ဖြစ်သည်။</p>
  <div class="stat-grid">
    <div class="stat"><b>${state.visits}</b><small>ဝင်ရောက်မှု</small></div>
    <div class="stat"><b>${state.read.length}</b><small>ပြီးမြောက်သင်ခန်းစာ</small></div>
    <div class="stat"><b>${LESSONS.length}</b><small>စုစုပေါင်း</small></div>
    <div class="stat"><b>${Math.round(state.read.length/LESSONS.length*100)}%</b><small>တိုးတက်မှု</small></div>
  </div>
  <div class="card" style="margin-bottom:18px">
    <h2 style="margin-top:0">ဆိုက် ဆက်တင်များ</h2>
    <div class="field"><label>ဆိုက် ခေါင်းစဉ်</label><input class="admin-input" id="setTitle" value="${esc(state.settings.title||'SQL မြန်မာ')}"></div>
    <div class="field"><label>ကြေညာချက် (ပင်မစာမျက်နှာတွင် ပြမည်)</label><input class="admin-input" id="setAnnounce" value="${esc(state.settings.announcement||'')}" placeholder="ကြေညာချက် ရေးပါ..."></div>
    <div class="field"><label>စကားဝှက် အသစ်</label><input class="admin-input" id="setPass" type="password" placeholder="မပြောင်းလိုပါက ဗလာထားပါ"></div>
    <button class="btn primary" id="saveSettings">💾 သိမ်းဆည်းပါ</button>
    <div id="saveMsg" style="margin-top:10px"></div>
  </div>
  <div class="card">
    <h2 style="margin-top:0">ဒေတာ စီမံခန့်ခွဲမှု</h2>
    <div style="display:flex;gap:9px;flex-wrap:wrap">
      <button class="btn danger" id="resetProgress">🔄 တိုးတက်မှု ပြန်သတ်မှတ်</button>
      <button class="btn danger" id="resetAll">🗑 ဒေတာအားလုံး ရှင်းလင်း</button>
      <button class="btn" id="logoutAdmin">🚪 ထွက်ရန်</button>
    </div>
  </div>`;

  document.getElementById('saveSettings').onclick=()=>{
    const t=document.getElementById('setTitle').value.trim();
    const a=document.getElementById('setAnnounce').value.trim();
    const p=document.getElementById('setPass').value.trim();
    state.settings.title=t||'SQL မြန်မာ';
    state.settings.announcement=a;
    if(p) state.settings.password=p;
    save();
    document.getElementById('brandTitle').textContent=state.settings.title;
    document.getElementById('saveMsg').innerHTML='<div class="msg ok">✅ သိမ်းဆည်းပြီးပါပြီ'+(p?' (စကားဝှက် အသစ်ပြောင်းပြီး)':'')+'</div>';
    document.getElementById('setPass').value='';
  };

  document.getElementById('resetProgress').onclick=()=>{
    if(!confirm('တိုးတက်မှု ပြန်သတ်မှတ်မှာ သေချာပါသလား?')) return;
    state.read=[]; save(); window.renderAdmin();
  };
  document.getElementById('resetAll').onclick=()=>{
    if(!confirm('ဒေတာအားလုံး ရှင်းလင်းမှာ သေချာပါသလား?')) return;
    localStorage.clear(); sessionStorage.clear(); location.reload();
  };
  document.getElementById('logoutAdmin').onclick=()=>{
    state.admin=false; sessionStorage.removeItem(LS.admin); window.renderAdmin();
  };
};
