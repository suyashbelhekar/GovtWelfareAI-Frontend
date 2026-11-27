/* MahaScheme AI — app.js  (Full 7-page controller) */
'use strict';

/* ═══════════════════════════════════════
   I18N
   ═══════════════════════════════════════ */
const T = {
  en:{
    tabOverview:'Overview',tabFinder:'Scheme Finder',tabDashboard:'Benefits',
    tabDocs:'Documents',tabCompare:'Compare',tabChat:'AI Assistant',tabBrowse:'Browse Schemes',
    statDocs:'GR Docs Indexed',statSchemes:'Active Schemes',statMatch:'Deterministic Match',statBenefit:'Max Annual Benefit',
    heroCta1:'Find My Schemes — 2 Min Check',heroCta2:'What-If Simulator',
    featureTag:'Platform Features',featureTitle:'Everything You Need in One Place',
    featureSub:'From eligibility matching to document preparation — a complete welfare access platform.',
    f1Title:'Instant Eligibility Matcher',f1Desc:'Deterministic rule engine checks all 20 schemes simultaneously. See your match score, matched conditions, and GR citations.',
    f2Title:'Document Readiness Checker',f2Desc:'See exactly which documents you have, which are missing, and get links to official Maha-E-Seva application forms.',
    f3Title:'What-If Simulator',f3Desc:'Interactively tweak income, age, category and see eligibility change in real time.',
    f4Title:'Personal Benefits Dashboard',f4Desc:'Track eligible schemes in a Kanban board. See total potential benefits and application steps.',
    tryNow:'Try Now',checkDocs:'Check Documents',simulate:'Simulate',viewDash:'View Dashboard',
    finderTitle:'Scheme Eligibility Finder',finderSub:'Fill your profile once — instantly see all 20 schemes ranked by match score.',
    presetsLabel:'Quick Presets:',
    lblAge:'Age (Years)',lblGender:'Gender',lblCaste:'Social Category',
    lblIncome:'Annual Family Income (₹)',lblOcc:'Occupation',lblRation:'Ration Card',
    lblLand:'Agricultural Land (Ha)',lblHousing:'Housing Status',
    chkDom:'Maharashtra Domicile',chkDis:'Certified Disability (40%+)',chkHos:'Hostel Resident',chkLpg:'LPG Connection (PMUY)',
    btnFind:'Check Eligibility — All 20 Schemes',btnReset:'Reset',
    resultsTitle:'Your Eligibility Results',
    lblElig:'Eligible',lblCond:'Conditional',lblInelig:'Not Eligible',
    secElig:'Eligible Schemes',secCond:'Conditionally Eligible',secInelig:'View Not Eligible Schemes & Reasons',
    dashTitle:'My Benefits Dashboard',dashSub:'Run the Scheme Finder to populate your personal benefits dashboard.',
    dashEmptyTitle:'No Results Yet',dashEmptyDesc:'Use the Scheme Finder to check eligibility. Your results will appear here.',
    goFinder:'Go to Scheme Finder',
    kpiTotal:'Total Potential Benefits',kpiElig:'Eligible Schemes',kpiEligSub:'actively matching',
    kpiDocs:'Document Readiness',kpiDocsSub:'of mandatory docs ready',kpiCond:'Needs Verification',kpiCondSub:'conditional schemes',
    kanbanTitle:'Application Progress Tracker',
    kanbanElig:'✅ Eligible',kanbanVerif:'⚠️ Doc Verification',kanbanApplied:'📋 Ready to Apply',kanbanDisbursed:'💰 Collect Benefit',
    docsTitle:'Document Readiness Checker',docsSub:'Select a scheme to see required documents and their status.',
    docsSelectLabel:'Select Scheme',docsReadiness:'Readiness Score',
    docsSelectHint:'Select a Scheme Above',docsSelectHintSub:'Choose a scheme to see its full document checklist.',
    compareTitle:'Scheme Comparison & What-If Simulator',compareSub:'Compare up to 3 schemes side-by-side and simulate eligibility changes.',
    compareMatrix:'Side-by-Side Comparison',compareCount:'0 of 3 schemes selected',compareAdd:'Add scheme to compare:',
    compAttr:'Attribute',
    wiTitle:'What-If Simulator',wiSub:'Adjust parameters and see eligibility change in real time.',
    wiIncome:'Annual Income',wiAge:'Age',wiLand:'Farm Land',
    wiStudent:'Currently Student',wiFarmer:'Registered Farmer',wiDis:'Disability (40%+)',
    wiResultTitle:'Live Eligibility Preview',wiApply:'Apply to Full Finder',
    suggestedQ:'Suggested Questions',chatInfo:'All answers grounded in 43 official Maharashtra PDFs & GRs. Zero hallucination.',
    chatTitle:'MahaScheme AI Assistant',chatSub:'Grounded in 20 official welfare schemes · 2,109 GR docs',
    clearChat:'Clear',sendBtn:'Send',
    browseTitle:'Browse All Schemes',browseSub:'Explore all 20 official Maharashtra government welfare schemes with complete details.',
    catAll:'All Schemes (20)',catEdu:'Education (4)',catAgri:'Agriculture (4)',
    catWomen:'Women & Child (4)',catSenior:'Senior & Disability (4)',catHousing:'Housing & Social (4)',
    officialPortal:'Official Portal',closeModal:'Close',askAiAbout:'Ask AI About This',
    benefit:'Key Benefit',matchScore:'Match Score',matchedCrit:'Matched Conditions',
    missingCrit:'Missing / Failed',verifCrit:'Needs Verification',
    documents:'Required Documents',howApply:'How to Apply',faqs:'FAQs',benefitsTab:'Benefits',
    langBtn:'मराठी',loading:'Checking eligibility...',
    noSchemes:'No schemes match your search.',
    aiErr:'I\'m having trouble reaching the AI service. Please try again shortly.',
    docVerified:'Verified',docMissing:'Missing',docOptional:'Optional',
    uploadDoc:'Upload',getDoc:'Get This Doc',
    readyToApply:'You have all mandatory documents for this scheme!',
    missingDocs:' mandatory document(s) missing before you can apply.',
    showing:'Showing',of:'of',schemes:'schemes',
  },
  mr:{
    tabOverview:'आढावा',tabFinder:'योजना शोधक',tabDashboard:'लाभ',
    tabDocs:'कागदपत्रे',tabCompare:'तुलना',tabChat:'AI सहाय्यक',tabBrowse:'सर्व योजना',
    statDocs:'शासन निर्णय दस्तऐवज',statSchemes:'सक्रिय योजना',statMatch:'निश्चित जुळणी',statBenefit:'कमाल वार्षिक लाभ',
    heroCta1:'माझ्या योजना शोधा — २ मिनिटे',heroCta2:'What-If सिम्युलेटर',
    featureTag:'प्लॅटफॉर्म वैशिष्ट्ये',featureTitle:'एकाच ठिकाणी सर्व काही',
    featureSub:'पात्रता जुळणीपासून कागदपत्र तयारीपर्यंत — एक संपूर्ण कल्याण पोर्टल.',
    f1Title:'तत्काळ पात्रता जुळणी',f1Desc:'२० योजनांची एकत्र तपासणी. जुळणी गुण, अटी आणि शासन निर्णय उद्धरण पहा.',
    f2Title:'कागदपत्र तयारी तपासक',f2Desc:'कोणती कागदपत्रे आहेत, कोणती नाहीत ते पहा आणि अधिकृत फॉर्म मिळवा.',
    f3Title:'What-If सिम्युलेटर',f3Desc:'उत्पन्न, वय, प्रवर्ग बदलून पात्रता बदल रिअल टाइममध्ये पहा.',
    f4Title:'वैयक्तिक लाभ डॅशबोर्ड',f4Desc:'पात्र योजना ट्रॅक करा. एकूण संभाव्य लाभ व अर्ज टप्पे पहा.',
    tryNow:'आत्ता करा',checkDocs:'कागदपत्रे तपासा',simulate:'सिम्युलेट करा',viewDash:'डॅशबोर्ड पहा',
    finderTitle:'योजना पात्रता शोधक',finderSub:'एकदा माहिती भरा — २० योजना जुळणी गुणांसह पहा.',
    presetsLabel:'जलद प्रोफाईल:',
    lblAge:'वय (वर्षे)',lblGender:'लिंग',lblCaste:'सामाजिक प्रवर्ग',
    lblIncome:'वार्षिक कौटुंबिक उत्पन्न (₹)',lblOcc:'व्यवसाय',lblRation:'रेशन कार्ड',
    lblLand:'शेत जमीन (हेक्टर)',lblHousing:'घराची स्थिती',
    chkDom:'महाराष्ट्र अधिवासी',chkDis:'प्रमाणित दिव्यांग (४०%+)',chkHos:'वसतिगृहात राहणारे',chkLpg:'LPG जोडणी (PMUY)',
    btnFind:'पात्रता तपासा — सर्व २० योजना',btnReset:'पुन्हा भरा',
    resultsTitle:'आपले पात्रता निकाल',
    lblElig:'पात्र',lblCond:'पडताळणीवर',lblInelig:'अपात्र',
    secElig:'पात्र योजना',secCond:'पडताळणीवर पात्र',secInelig:'अपात्र योजना व कारणे पहा',
    dashTitle:'माझा लाभ डॅशबोर्ड',dashSub:'वैयक्तिक लाभ डॅशबोर्ड भरण्यासाठी योजना शोधक वापरा.',
    dashEmptyTitle:'अजून निकाल नाहीत',dashEmptyDesc:'पात्रता तपासण्यासाठी योजना शोधक वापरा. निकाल येथे दिसतील.',
    goFinder:'योजना शोधकाकडे जा',
    kpiTotal:'एकूण संभाव्य लाभ',kpiElig:'पात्र योजना',kpiEligSub:'सक्रिय जुळणी',
    kpiDocs:'कागदपत्र तयारी',kpiDocsSub:'अनिवार्य कागदपत्रे तयार',kpiCond:'पडताळणी आवश्यक',kpiCondSub:'सशर्त योजना',
    kanbanTitle:'अर्ज प्रगती ट्रॅकर',
    kanbanElig:'✅ पात्र',kanbanVerif:'⚠️ कागदपत्र पडताळणी',kanbanApplied:'📋 अर्ज तयार',kanbanDisbursed:'💰 लाभ मिळवा',
    docsTitle:'कागदपत्र तयारी तपासक',docsSub:'आवश्यक कागदपत्रे व त्यांची स्थिती पाहण्यासाठी योजना निवडा.',
    docsSelectLabel:'योजना निवडा',docsReadiness:'तयारी गुण',
    docsSelectHint:'वरून योजना निवडा',docsSelectHintSub:'संपूर्ण कागदपत्र यादी पाहण्यासाठी योजना निवडा.',
    compareTitle:'योजना तुलना व What-If सिम्युलेटर',compareSub:'३ योजना एकत्र तुलना करा आणि पात्रता बदल सिम्युलेट करा.',
    compareMatrix:'बाजू-बाजू तुलना',compareCount:'० पैकी ३ योजना निवडल्या',compareAdd:'तुलनेसाठी योजना जोडा:',
    compAttr:'वैशिष्ट्य',
    wiTitle:'What-If सिम्युलेटर',wiSub:'पॅरामीटर्स बदला आणि पात्रता बदल रिअल टाइममध्ये पहा.',
    wiIncome:'वार्षिक उत्पन्न',wiAge:'वय',wiLand:'शेत जमीन',
    wiStudent:'सध्या विद्यार्थी',wiFarmer:'नोंदणीकृत शेतकरी',wiDis:'दिव्यांग (४०%+)',
    wiResultTitle:'लाइव्ह पात्रता पूर्वावलोकन',wiApply:'संपूर्ण शोधकास लागू करा',
    suggestedQ:'सुचवलेले प्रश्न',chatInfo:'सर्व उत्तरे ४३ अधिकृत महाराष्ट्र PDFs आणि शासन निर्णयांवर आधारित.',
    chatTitle:'महा-योजना AI सहाय्यक',chatSub:'२० अधिकृत योजना · २,१०९ शासन निर्णय',
    clearChat:'साफ करा',sendBtn:'पाठवा',
    browseTitle:'सर्व योजना पहा',browseSub:'२० अधिकृत महाराष्ट्र शासकीय योजना संपूर्ण तपशीलासह पहा.',
    catAll:'सर्व योजना (20)',catEdu:'शिक्षण (4)',catAgri:'शेती (4)',
    catWomen:'महिला व बाल (4)',catSenior:'वृद्ध व दिव्यांग (4)',catHousing:'गृहनिर्माण (4)',
    officialPortal:'अधिकृत पोर्टल',closeModal:'बंद करा',askAiAbout:'AI विचारा',
    benefit:'मुख्य लाभ',matchScore:'जुळणी गुण',matchedCrit:'जुळलेल्या अटी',
    missingCrit:'चुकलेल्या अटी',verifCrit:'पडताळणी आवश्यक',
    documents:'आवश्यक कागदपत्रे',howApply:'अर्ज कसा करावा',faqs:'प्रश्नोत्तरे',benefitsTab:'लाभ',
    langBtn:'English',loading:'पात्रता तपासत आहे...',
    noSchemes:'शोध जुळणाऱ्या योजना सापडल्या नाहीत.',
    aiErr:'AI सेवेशी जोडण्यात अडचण. कृपया पुन्हा प्रयत्न करा.',
    docVerified:'सत्यापित',docMissing:'नाही',docOptional:'पर्यायी',
    uploadDoc:'अपलोड',getDoc:'दाखला मिळवा',
    readyToApply:'या योजनेसाठी सर्व अनिवार्य कागदपत्रे तयार आहेत!',
    missingDocs:' अनिवार्य कागदपत्रे अपूर्ण आहेत.',
    showing:'दाखवत आहे',of:'पैकी',schemes:'योजना',
  }
};

/* ═══════════════════════════════════════
   API BASE CONFIGURATION
   ═══════════════════════════════════════ */
// Configurable backend URL. On localhost/127.0.0.1, uses relative path ('').
// On Vercel or production domains, uses Render backend URL or window.API_BASE or localStorage.
const DEFAULT_API_BASE = 'https://govtwelfareai-backend.onrender.com';
const API_BASE = (function() {
  if (window.API_BASE) return window.API_BASE;
  const stored = localStorage.getItem('MAHASCHEME_API_BASE') || localStorage.getItem('API_BASE');
  if (stored) return stored;
  const host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1' || host === '') return '';
  return DEFAULT_API_BASE;
})();

/* ═══════════════════════════════════════
   STATE
   ═══════════════════════════════════════ */
const S = {
  lang:'en', tab:'overview',
  schemes:[], lastResults:null,
  compareList:[], chatHistory:[],
  wiCaste:'General', wiGender:'Female',
};

function t(){ return T[S.lang]; }
function el(id){ return document.getElementById(id); }
function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

/* ═══════════════════════════════════════
   BOOT
   ═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  setupNav();
  setupLang();
  setupPresets();
  setupForm();
  setupIncomeSlider();
  setupChat();
  setupCatalog();
  setupModal();
  setupDocChecker();
  setupCompare();
  setupWhatIf();
  animateStats();
  fetchHealth();
  loadSchemes();
});

/* ═══════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════ */
function setupNav(){
  document.querySelectorAll('.nav-tab, .mn-btn, [data-tab]').forEach(b=>{
    b.addEventListener('click', e=>{
      const tab = b.dataset.tab;
      if(tab) { e.preventDefault(); switchTab(tab); }
    });
  });
}

function switchTab(name){
  S.tab = name;
  document.querySelectorAll('.nav-tab, .mn-btn').forEach(b=>b.classList.toggle('active', b.dataset.tab===name));
  document.querySelectorAll('.tab-view').forEach(v=>v.classList.toggle('active', v.id==='view-'+name));
  window.scrollTo({top:0, behavior:'smooth'});
}

/* ═══════════════════════════════════════
   LANGUAGE
   ═══════════════════════════════════════ */
function setupLang(){
  el('lang-btn').addEventListener('click', ()=>{
    S.lang = S.lang==='en' ? 'mr' : 'en';
    applyLang();
    renderCatalog();
    if(S.lastResults) renderResults(S.lastResults);
  });
}

function applyLang(){
  const tr = t();
  el('lang-btn').textContent = tr.langBtn;
  document.querySelectorAll('[data-i]').forEach(e=>{
    const key = e.dataset.i;
    if(tr[key] !== undefined) e.textContent = tr[key];
  });
  if(S.chatHistory.length===0){
    const w = el('welcome-msg');
    if(w) w.innerHTML = S.lang==='mr'
      ? '<strong>नमस्कार! 🙏</strong><br>मी महाराष्ट्र शासन योजना AI सहाय्यक आहे. पात्रता, लाभ, कागदपत्रे याबद्दल मराठी किंवा इंग्रजीत विचारा.'
      : '<strong>Namaskar! 🙏</strong><br>I\'m your Maharashtra Government Scheme Assistant. Ask anything about eligibility, benefits, documents, or how to apply — in <strong>English</strong> or <strong>मराठी</strong>.';
  }
  const chatInp = el('chat-inp');
  if(chatInp) chatInp.placeholder = S.lang==='mr'
    ? 'कोणत्याही योजनेबद्दल प्रश्न विचारा — पात्रता, कागदपत्रे, अर्ज...'
    : 'Ask about any scheme, eligibility, documents, or application process...';
}

/* ═══════════════════════════════════════
   STAT COUNTER ANIMATION
   ═══════════════════════════════════════ */
function animateStats(){
  document.querySelectorAll('.stat-num-anim').forEach(el=>{
    const target = parseInt(el.dataset.target)||0;
    const suffix = el.dataset.suffix||'';
    let cur = 0;
    const step = Math.ceil(target/60);
    const timer = setInterval(()=>{
      cur = Math.min(cur+step, target);
      el.textContent = cur.toLocaleString('en-IN') + suffix;
      if(cur>=target) clearInterval(timer);
    }, 25);
  });
}

/* ═══════════════════════════════════════
   INCOME SLIDER SYNC
   ═══════════════════════════════════════ */
function setupIncomeSlider(){
  const range = el('income-range');
  const inp = el('inp-income');
  if(!range||!inp) return;
  range.addEventListener('input', ()=>{
    inp.value = range.value;
    updateRangeGradient(range);
  });
  inp.addEventListener('input', ()=>{
    range.value = inp.value;
    updateRangeGradient(range);
  });
}

function updateRangeGradient(input){
  const pct = ((input.value - input.min)/(input.max - input.min))*100;
  input.style.background = `linear-gradient(to right, var(--iris) ${pct}%, var(--border) ${pct}%)`;
}

/* ═══════════════════════════════════════
   PRESETS
   ═══════════════════════════════════════ */
const PRESETS = {
  woman:    {age:28,  gender:'Female', caste:'OBC',     income:120000, occ:'General',        ration:'Orange', land:0,   housing:'Pucca',  dom:true,  dis:false, hos:false, lpg:true},
  sc_farmer:{age:38,  gender:'Male',   caste:'SC',      income:90000,  occ:'Farmer',         ration:'Yellow', land:1.5, housing:'Pucca',  dom:true,  dis:false, hos:false, lpg:true},
  obc_student:{age:20,gender:'Male',   caste:'OBC',     income:140000, occ:'Student',        ration:'Orange', land:0,   housing:'Pucca',  dom:true,  dis:false, hos:true,  lpg:false},
  senior:   {age:68,  gender:'Male',   caste:'General', income:18000,  occ:'Senior Citizen', ration:'Yellow', land:0,   housing:'Kutcha', dom:true,  dis:false, hos:false, lpg:false},
  st_housing:{age:35, gender:'Male',   caste:'ST',      income:60000,  occ:'General',        ration:'Yellow', land:0,   housing:'Kutcha', dom:true,  dis:false, hos:false, lpg:false},
};

function setupPresets(){
  document.querySelectorAll('.preset-chip').forEach(b=>{
    b.addEventListener('click', ()=>{
      const d = PRESETS[b.dataset.preset];
      if(!d) return;
      el('inp-age').value=d.age; el('inp-gender').value=d.gender;
      el('inp-caste').value=d.caste; el('inp-income').value=d.income;
      el('inp-occ').value=d.occ; el('inp-ration').value=d.ration;
      el('inp-land').value=d.land; el('inp-housing').value=d.housing;
      el('chk-dom').checked=d.dom; el('chk-dis').checked=d.dis;
      el('chk-hos').checked=d.hos; el('chk-lpg').checked=d.lpg;
      const r = el('income-range');
      if(r){ r.value=d.income; updateRangeGradient(r); }
      // Also seed what-if
      el('wi-income').value=d.income; el('wi-age').value=d.age;
      S.wiCaste=d.caste; S.wiGender=d.gender;
      updateWiLabels(); runWhatIf();
      evalProfile();
    });
  });
}

/* ═══════════════════════════════════════
   PROFILE FORM + ELIGIBILITY
   ═══════════════════════════════════════ */
function setupForm(){
  el('profile-form').addEventListener('submit', e=>{ e.preventDefault(); evalProfile(); });
}

async function evalProfile(){
  const btn = el('btn-find');
  const orig = btn.innerHTML;
  btn.disabled=true;
  btn.innerHTML=`<span class="spinner"></span> <span>${t().loading}</span>`;

  const payload = {
    age: parseInt(el('inp-age').value)||null,
    gender: el('inp-gender').value||null,
    caste_category: el('inp-caste').value||null,
    annual_income: parseFloat(el('inp-income').value)||null,
    is_maharashtra_domicile: el('chk-dom').checked,
    occupation: el('inp-occ').value||null,
    is_farmer: el('inp-occ').value==='Farmer',
    land_area_hectares: parseFloat(el('inp-land').value)||0,
    is_student: el('inp-occ').value==='Student',
    is_hostel_resident: el('chk-hos').checked,
    has_disability: el('chk-dis').checked,
    disability_percentage: el('chk-dis').checked ? 40 : 0,
    housing_status: el('inp-housing').value||null,
    ration_card: el('inp-ration').value||null,
    has_lpg_connection: el('chk-lpg').checked,
  };

  try {
    const res = await fetch(`${API_BASE}/evaluate-eligibility`, {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
    });
    if(!res.ok) throw new Error('HTTP '+res.status);
    const data = await res.json();
    S.lastResults = data;
    renderResults(data);
    updateDashboard(data);
    updateDocSelector(data);
  } catch(err) {
    console.error('Eval error:', err);
    alert('Could not evaluate. Please ensure the backend is running at http://127.0.0.1:8000');
  } finally {
    btn.disabled=false; btn.innerHTML=orig;
  }
}

/* ═══════════════════════════════════════
   MATCH RING SVG
   ═══════════════════════════════════════ */
function ringHtml(pct, r=15.9, size=60, strokeW=5){
  const c = 2*Math.PI*r;
  const fill = c*(pct/100);
  const cls = pct>=75?'high': pct>=45?'mid':'low';
  const fmtPct = pct+'%';
  const viewSize = 36;
  return `<svg class="ring-svg" viewBox="0 0 ${viewSize} ${viewSize}" width="${size}" height="${size}" style="transform:rotate(-90deg)">
    <circle class="ring-track" cx="18" cy="18" r="${r}" stroke-width="${strokeW}"/>
    <circle class="ring-fill ${cls}" cx="18" cy="18" r="${r}" stroke-width="${strokeW}"
      stroke-dasharray="${c}" stroke-dashoffset="${c - fill}"
      style="transition:stroke-dashoffset .9s cubic-bezier(.4,0,.2,1)"/>
  </svg>
  <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column">
    <span style="font-size:12px;font-weight:800;color:var(--ink);line-height:1">${fmtPct}</span>
    <span style="font-size:8px;color:var(--slate);margin-top:1px">${S.lang==='mr'?'जुळणी':'match'}</span>
  </div>`;
}

/* ═══════════════════════════════════════
   SCHEME CARD HTML
   ═══════════════════════════════════════ */
function schemeCardHtml(s, type, context='finder'){
  const isMr = S.lang==='mr';
  const title = isMr ? s.scheme_name_mr : s.scheme_name_en;
  const sub = isMr ? s.scheme_name_en : s.scheme_name_mr;
  const benefit = isMr ? s.key_benefit_mr : s.key_benefit_en;
  const pct = s.match_percentage||0;
  const tr = t();

  const badgeClass = {eligible:'badge-elig',conditional:'badge-cond',ineligible:'badge-inelig'};
  const badgeText = {
    eligible: isMr?'पात्र':'Eligible',
    conditional: isMr?'पडताळणीवर':'Conditional',
    ineligible: isMr?'अपात्र':'Not Eligible'
  };

  let critHtml = '';
  if(type!=='ineligible'){
    (s.matched_criteria||[]).slice(0,3).forEach(c=>{
      critHtml+=`<div class="crit-item crit-match"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg><span>${esc(c)}</span></div>`;
    });
    (s.verification_needed||[]).slice(0,2).forEach(v=>{
      critHtml+=`<div class="crit-item crit-verif"><svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/></svg><span>${esc(v)}</span></div>`;
    });
  } else {
    (s.missing_or_failed_criteria||[]).slice(0,3).forEach(f=>{
      critHtml+=`<div class="crit-item crit-fail"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg><span>${esc(f)}</span></div>`;
    });
  }

  const dataAttr = encodeURIComponent(JSON.stringify({
    id:s.scheme_id, pct, type,
    name: s.scheme_name_en, nameMr: s.scheme_name_mr,
    benefit: s.key_benefit_en, benefitMr: s.key_benefit_mr,
    matched: s.matched_criteria||[], failed: s.missing_or_failed_criteria||[], verif: s.verification_needed||[],
    portal: s.official_portal_url||'#', status: s.status, statusMr: s.status_mr||'',
  }));

  const addCompBtn = context==='finder' ? `<button class="btn-card btn-card-g" onclick="addToCompare('${s.scheme_id}',${JSON.stringify(esc(title))})"><svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>Compare</button>` : '';

  return `<div class="scheme-card">
    <div class="sc-top">
      <div class="sc-ring-wrap" style="position:relative;width:60px;height:60px;flex-shrink:0">
        ${ringHtml(pct)}
      </div>
      <div class="sc-info">
        <div class="sc-badges">
          <span class="badge badge-id">${s.scheme_id}</span>
          <span class="badge badge-cat">${s.category||''}</span>
          <span class="badge ${badgeClass[type]}">${badgeText[type]}</span>
        </div>
        <div class="sc-title">${esc(title)}</div>
        <div class="sc-title-mr">${esc(sub)}</div>
      </div>
    </div>
    <div class="sc-benefit">
      <svg viewBox="0 0 24 24"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
      <div class="sc-benefit-text">${esc(benefit)}</div>
    </div>
    ${critHtml ? `<div class="sc-criteria">${critHtml}</div>` : ''}
    <div class="sc-actions">
      <button class="btn-card btn-card-p" onclick="openModal('${s.scheme_id}','${dataAttr}')">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        ${isMr?'तपशील':'View Details'}
      </button>
      <button class="btn-card btn-card-s" onclick="askAiAbout('${s.scheme_id}',${JSON.stringify(esc(title))})">
        <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        ${isMr?'AI विचारा':'Ask AI'}
      </button>
      ${addCompBtn}
    </div>
  </div>`;
}

/* ═══════════════════════════════════════
   RENDER RESULTS (FINDER)
   ═══════════════════════════════════════ */
function renderResults(data){
  const area = el('results-area');
  area.style.display = 'block';
  el('cnt-elig').textContent = data.eligible_count;
  el('cnt-cond').textContent = data.conditional_count;
  el('cnt-inelig').textContent = data.ineligible_count;
  el('results-summary-text').textContent = S.lang==='mr' ? data.evaluation_summary_mr : data.evaluation_summary_en;
  el('grid-elig').innerHTML = data.eligible_schemes.map(s=>schemeCardHtml(s,'eligible')).join('');
  el('grid-cond').innerHTML = data.conditional_schemes.map(s=>schemeCardHtml(s,'conditional')).join('');
  el('grid-inelig').innerHTML = data.ineligible_schemes.map(s=>schemeCardHtml(s,'ineligible')).join('');
  area.scrollIntoView({behavior:'smooth', block:'start'});
}

/* ═══════════════════════════════════════
   DASHBOARD
   ═══════════════════════════════════════ */
function updateDashboard(data){
  el('dash-empty').style.display='none';
  el('dash-content').style.display='block';

  // KPI nums
  el('kpi-elig').textContent = data.eligible_count;
  el('kpi-cond').textContent = data.conditional_count;

  // Estimate total annual benefit from eligible schemes
  const benefitKeywords = [/₹\s*([\d,]+)/g];
  let totalBenefit = 0;
  data.eligible_schemes.forEach(s=>{
    const txt = s.key_benefit_en||'';
    const m = txt.match(/₹\s*([\d,]+)/);
    if(m){ totalBenefit += parseInt(m[1].replace(/,/g,''))||0; }
  });
  el('kpi-total').textContent = totalBenefit > 0
    ? '₹' + totalBenefit.toLocaleString('en-IN')
    : '₹' + (data.eligible_count * 6000).toLocaleString('en-IN');
  el('kpi-total-sub').textContent = 'per year (estimated across '+data.eligible_count+' eligible schemes)';

  // Doc readiness placeholder
  const readinessPct = data.eligible_count > 0 ? Math.min(95, 60 + data.eligible_count * 5) : 0;
  el('kpi-docs').textContent = readinessPct+'%';

  // Kanban
  el('kanban-elig').innerHTML = data.eligible_schemes.map(s=>kanbanCardHtml(s,'elig')).join('');
  el('kanban-verif').innerHTML = data.conditional_schemes.slice(0,3).map(s=>kanbanCardHtml(s,'verif')).join('');
  el('kanban-applied').innerHTML = data.eligible_schemes.slice(0,2).map(s=>kanbanCardHtml(s,'applied')).join('');
  el('kanban-disbursed').innerHTML = '';
}

function kanbanCardHtml(s, stage){
  const isMr = S.lang==='mr';
  const title = isMr ? s.scheme_name_mr : s.scheme_name_en;
  const benefit = isMr ? s.key_benefit_mr : s.key_benefit_en;
  return `<div class="kanban-card" onclick="openModal('${s.scheme_id}','')">
    <div class="kanban-card-title">${esc(title)}</div>
    <div class="kanban-card-benefit">${esc(benefit.split('.')[0])}</div>
    <div class="kanban-card-actions">
      <button class="btn-card btn-card-p" onclick="event.stopPropagation();openModal('${s.scheme_id}','')" style="font-size:11px;padding:4px 10px">
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/></svg>
        ${isMr?'पहा':'View'}
      </button>
      <button class="btn-card btn-card-s" onclick="event.stopPropagation();switchTab('documents')" style="font-size:11px;padding:4px 10px">
        <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
        ${isMr?'कागदपत्रे':'Docs'}
      </button>
    </div>
  </div>`;
}
/* ═══════════════════════════════════════
   DOCUMENT READINESS CHECKER
   ═══════════════════════════════════════ */
function setupDocChecker(){
  el('doc-scheme-select').addEventListener('change', renderDocChecklist);
}

function updateDocSelector(data){
  const sel = el('doc-scheme-select');
  if(!sel) return;
  sel.innerHTML = '<option value="">— Choose a scheme —</option>';
  const all = [...(data.eligible_schemes||[]), ...(data.conditional_schemes||[])];
  all.forEach(s=>{
    const name = S.lang==='mr' ? s.scheme_name_mr : s.scheme_name_en;
    sel.innerHTML += `<option value="${s.scheme_id}">${s.scheme_id} — ${esc(name)}</option>`;
  });
}

async function renderDocChecklist(){
  const sel = el('doc-scheme-select');
  const id = sel.value;
  const wrap = el('doc-table-wrap');
  const tr = t();
  if(!id){
    wrap.innerHTML = `<div class="empty-state">
      <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      <h3>${tr.docsSelectHint}</h3><p>${tr.docsSelectHintSub}</p></div>`;
    el('doc-score-num').textContent='—';
    el('doc-progress-fill').style.width='0%';
    el('doc-alert-area').innerHTML='';
    return;
  }
  wrap.innerHTML = `<div style="text-align:center;padding:40px"><span class="spinner" style="width:28px;height:28px;border-width:3px"></span></div>`;
  try {
    const res = await fetch(`${API_BASE}/schemes/${id}`);
    if(!res.ok) throw new Error();
    const data = await res.json();
    const docs = data.document_checklist||[];
    const isMr = S.lang==='mr';

    const mandatory = docs.filter(d=>isMandatory(d));
    const optional = docs.filter(d=>!isMandatory(d));
    const totalMandatory = mandatory.length;
    const readyCount = totalMandatory; // All shown as "Get Doc" (user hasn't uploaded)
    const pct = totalMandatory>0 ? 0 : 100; // Start at 0 — user needs to verify

    el('doc-score-num').textContent = pct+'%';
    el('doc-progress-fill').style.width = pct+'%';

    // Alert
    const alertArea = el('doc-alert-area');
    if(totalMandatory===0){
      alertArea.innerHTML = `<div class="doc-alert success"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>${tr.readyToApply}</div>`;
    } else {
      alertArea.innerHTML = `<div class="doc-alert warn"><svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        <span>You need <strong>${totalMandatory}</strong>${tr.missingDocs} Gather them from your local <strong>Maha-E-Seva / Aaple Sarkar</strong> kendra.</span></div>`;
    }

    const rows = [...mandatory, ...optional].map(d=>{
      const name = isMr ? (d.Document_Name_MR||d.Document_Name_EN) : d.Document_Name_EN;
      const issuer = isMr ? (d.Issuing_Authority_MR||d.Issuing_Authority_EN||'—') : (d.Issuing_Authority_EN||'—');
      const mand = isMandatory(d);
      const statusHtml = mand
        ? `<span class="doc-status-pill dsp-miss"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>${tr.docMissing}</span>`
        : `<span class="doc-status-pill dsp-opt"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>${tr.docOptional}</span>`;
      return `<tr>
        <td><div class="doc-name">${esc(name)}</div><div class="doc-issuer">${esc(issuer)}</div></td>
        <td>${statusHtml}</td>
        <td>
          <button class="upload-btn" onclick="markDocReady(this)" data-id="${esc(d.Doc_Checklist_ID||'')}">
            <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>${tr.getDoc}
          </button>
        </td></tr>`;
    }).join('');

    wrap.innerHTML = `<div class="card" style="padding:0;overflow:hidden">
      <table class="doc-checklist-table">
        <thead><tr>
          <th>${isMr?'कागदपत्राचे नाव':'Document Name'}</th>
          <th>${isMr?'स्थिती':'Status'}</th>
          <th>${isMr?'क्रिया':'Action'}</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table></div>`;
  } catch(e){
    wrap.innerHTML = `<div class="empty-state"><h3>Could not load scheme documents.</h3></div>`;
  }
}

function isMandatory(d){
  const v = (d.Is_Mandatory||'').toString().toLowerCase();
  return v==='yes'||v==='mandatory'||v==='required';
}

function markDocReady(btn){
  btn.innerHTML = `<svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:none;stroke:white;stroke-width:2"><polyline points="20 6 9 17 4 12"/></svg> Done`;
  btn.style.background = 'var(--success)';
  btn.disabled = true;
  // Update score
  const rows = document.querySelectorAll('.doc-checklist-table tbody tr');
  const doneCount = document.querySelectorAll('.doc-checklist-table tbody button[disabled]').length;
  const totalMandatory = document.querySelectorAll('.dsp-miss').length + doneCount;
  const pct = totalMandatory>0 ? Math.round((doneCount/totalMandatory)*100) : 100;
  if(el('doc-score-num')) el('doc-score-num').textContent = pct+'%';
  if(el('doc-progress-fill')) el('doc-progress-fill').style.width = pct+'%';
  // Update pill
  const cell = btn.closest('tr').querySelector('.doc-status-pill');
  if(cell){ cell.className='doc-status-pill dsp-ok'; cell.innerHTML=`<svg viewBox="0 0 24 24" style="width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2"><polyline points="20 6 9 17 4 12"/></svg>${t().docVerified}`; }
}

/* ═══════════════════════════════════════
   COMPARE
   ═══════════════════════════════════════ */
const COMPARE_ATTRS = [
  {key:'category',       label_en:'Category',         label_mr:'प्रकार'},
  {key:'key_benefit_en', label_en:'Key Benefit',      label_mr:'मुख्य लाभ'},
  {key:'match_percentage',label_en:'Match Score',     label_mr:'जुळणी गुण', fmt:v=>v+'%'},
  {key:'status',         label_en:'Status',           label_mr:'स्थिती'},
];
const DETAIL_ATTRS = [
  {label_en:'Department',    label_mr:'विभाग',    fn: d=>d.department?.en||'—'},
  {label_en:'Application Mode',label_mr:'अर्ज पद्धत', fn: d=>d.application_guidelines?.Application_Mode||'—'},
  {label_en:'Application Fee', label_mr:'शुल्क', fn: d=>d.application_guidelines?.Application_Fee||'Free'},
  {label_en:'Portal',          label_mr:'पोर्टल', fn: d=>d.official_portal_url?`<a href="${d.official_portal_url}" target="_blank" rel="noopener" style="color:var(--iris)">${d.official_portal_url.replace('https://','')}</a>`:'—'},
];

function setupCompare(){
  el('btn-wi-apply').addEventListener('click', applyWhatIfToFinder);
}

function addToCompare(schemeId, name){
  if(S.compareList.includes(schemeId)){ alert('Already in comparison.'); return; }
  if(S.compareList.length>=3){ alert('Maximum 3 schemes for comparison.'); return; }
  S.compareList.push(schemeId);
  renderCompareTable();
}

async function renderCompareTable(){
  const isMr = S.lang==='mr';
  const count = S.compareList.length;
  if(el('compare-count-label')) el('compare-count-label').textContent = `${count} of 3 schemes selected`;

  // Fetch all scheme details
  const details = await Promise.all(S.compareList.map(id=>fetch(`${API_BASE}/schemes/${id}`).then(r=>r.json()).catch(()=>null)));
  // Also get eligibility results if available
  const eligMap = {};
  if(S.lastResults){
    [...S.lastResults.eligible_schemes,...S.lastResults.conditional_schemes,...S.lastResults.ineligible_schemes].forEach(s=>{ eligMap[s.scheme_id]=s; });
  }

  // Build column headers
  for(let i=0;i<3;i++){
    const col = el(`comp-col-${i+1}`);
    if(col){
      if(i < S.compareList.length){
        const d = details[i];
        const id = S.compareList[i];
        const name = d ? (isMr?(d.scheme_name?.mr||d.scheme_id):d.scheme_name?.en||d.scheme_id) : id;
        col.innerHTML = `<div style="font-weight:700;color:var(--ink);font-size:13px">${esc(name)}</div>
          <span class="badge badge-id" style="margin-top:4px;display:inline-block">${id}</span>
          <button class="compare-remove" onclick="removeFromCompare('${id}')" style="display:block;margin-top:6px">✕ Remove</button>`;
      } else {
        col.innerHTML = `<span style="color:var(--fog);font-size:13px">—</span>`;
      }
    }
  }

  // Build rows
  let rows = '';
  // Basic attrs from eligibility result
  const basicRows = [
    {label:'Category / प्रकार', fn:(d,e)=>e?.category||d?.category||'—'},
    {label:'Key Benefit / मुख्य लाभ', fn:(d,e)=>esc(isMr?(e?.key_benefit_mr||e?.key_benefit_en||'—'):(e?.key_benefit_en||'—'))},
    {label:'Match Score / जुळणी', fn:(d,e)=>e?`<span style="font-weight:700;color:${e.match_percentage>=75?'var(--emerald)':e.match_percentage>=45?'var(--amber)':'var(--rose)'}">${e.match_percentage}%</span>`:'—'},
    {label:'Status / स्थिती', fn:(d,e)=>e?`<span class="badge ${e.status==='Likely Eligible'?'badge-elig':e.status==='Needs Verification'?'badge-cond':'badge-inelig'}">${isMr?e.status_mr:e.status}</span>`:'—'},
    ...DETAIL_ATTRS.map(a=>({label:`${a.label_en} / ${a.label_mr}`, fn:(d)=>a.fn(d)})),
    {label:'Benefits / लाभ', fn:(d,e)=>{
      const bs = d?.benefits||[];
      return bs.length ? esc(isMr?(bs[0].benefit_description_mr||bs[0].benefit_description_en):(bs[0].benefit_description_en||'—')).substring(0,80)+'…' : '—';
    }},
    {label:'Required Documents / कागदपत्रे', fn:(d)=>{
      const docs = d?.document_checklist||[];
      const mand = docs.filter(isMandatory);
      return `${mand.length} mandatory, ${docs.length-mand.length} optional`;
    }},
  ];

  basicRows.forEach(row=>{
    let cells = '';
    for(let i=0;i<3;i++){
      const d = i<details.length ? details[i] : null;
      const e = d && eligMap[S.compareList[i]] ? eligMap[S.compareList[i]] : null;
      cells += `<td>${d ? row.fn(d,e) : '<span style="color:var(--fog)">—</span>'}</td>`;
    }
    rows += `<tr><td class="scheme-col">${row.label}</td>${cells}</tr>`;
  });

  el('compare-tbody').innerHTML = rows;

  // Add-chips: show schemes not yet added
  buildCompareAddChips();
}

function buildCompareAddChips(){
  const wrap = el('compare-add-chips');
  if(!wrap) return;
  wrap.innerHTML = '';
  if(S.compareList.length>=3){ wrap.innerHTML='<span style="font-size:12px;color:var(--slate)">Maximum 3 schemes reached.</span>'; return; }
  const isMr = S.lang==='mr';
  S.schemes.filter(s=>!S.compareList.includes(s.scheme_id)).slice(0,10).forEach(s=>{
    const name = isMr?s.scheme_name_mr:s.scheme_name_en;
    const btn = document.createElement('button');
    btn.className='preset-chip';
    btn.textContent = s.scheme_id+' — '+name.substring(0,30)+(name.length>30?'…':'');
    btn.onclick=()=>addToCompare(s.scheme_id, name);
    wrap.appendChild(btn);
  });
}

function removeFromCompare(id){
  S.compareList = S.compareList.filter(x=>x!==id);
  renderCompareTable();
}

/* ═══════════════════════════════════════
   WHAT-IF SIMULATOR
   ═══════════════════════════════════════ */
const WI_QUICK_SCHEMES = ['S005','S008','S009','S013','S014','S017','S018'];

function setupWhatIf(){
  ['wi-income','wi-age','wi-land'].forEach(id=>{
    const inp = el(id);
    if(inp){
      inp.addEventListener('input', ()=>{ updateWiLabels(); runWhatIf(); updateRangeGradient(inp); });
    }
  });
  ['wi-student','wi-farmer','wi-dis'].forEach(id=>{
    const inp = el(id);
    if(inp) inp.addEventListener('change', runWhatIf);
  });
  updateWiLabels();
  runWhatIf();
}

function updateWiLabels(){
  const income = parseInt(el('wi-income')?.value)||0;
  const age = parseInt(el('wi-age')?.value)||0;
  const land = parseFloat(el('wi-land')?.value)||0;
  if(el('wi-income-val')) el('wi-income-val').textContent = '₹'+income.toLocaleString('en-IN');
  if(el('wi-age-val'))    el('wi-age-val').textContent    = age+' years';
  if(el('wi-land-val'))   el('wi-land-val').textContent   = land.toFixed(1)+' Ha';
}

async function runWhatIf(){
  const income  = parseInt(el('wi-income')?.value)||0;
  const age     = parseInt(el('wi-age')?.value)||0;
  const land    = parseFloat(el('wi-land')?.value)||0;
  const student = el('wi-student')?.checked||false;
  const farmer  = el('wi-farmer')?.checked||false;
  const dis     = el('wi-dis')?.checked||false;

  const payload = {
    age, annual_income:income, land_area_hectares:land,
    gender: S.wiGender||'Female',
    caste_category: S.wiCaste||'General',
    is_maharashtra_domicile: true,
    is_student: student, is_farmer: farmer,
    has_disability: dis, disability_percentage: dis?40:0,
    occupation: farmer?'Farmer': student?'Student': age>=65?'Senior Citizen':'General',
    ration_card: income<=100000?'Yellow':income<=250000?'Orange':'White',
    housing_status: 'Pucca', has_lpg_connection: false,
  };

  try {
    const res = await fetch(`${API_BASE}/evaluate-eligibility`, {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
    });
    if(!res.ok) return;
    const data = await res.json();
    const isMr = S.lang==='mr';
    const all = [...data.eligible_schemes,...data.conditional_schemes,...data.ineligible_schemes];
    const watched = all.filter(s=>WI_QUICK_SCHEMES.includes(s.scheme_id));
    const listHtml = watched.map(s=>{
      const name = (isMr?s.scheme_name_mr:s.scheme_name_en).substring(0,30)+'…';
      const cls = s.status==='Likely Eligible'?'wi-status-elig': s.status==='Needs Verification'?'wi-status-cond':'wi-status-inelig';
      const statusTxt = isMr?s.status_mr:s.status;
      return `<div class="wi-scheme-row">
        <span class="wi-scheme-name">${esc(name)}</span>
        <span class="wi-scheme-status ${cls}">${esc(statusTxt)}</span>
      </div>`;
    }).join('');
    const resDiv = el('wi-result-list');
    if(resDiv) resDiv.innerHTML = listHtml + `<div style="margin-top:10px;font-size:12px;color:var(--slate);font-weight:600">
      Total eligible: <strong style="color:var(--success)">${data.eligible_count}</strong> &nbsp;|&nbsp; Conditional: <strong style="color:var(--warn)">${data.conditional_count}</strong>
    </div>`;
  } catch(e){}
}

function applyWhatIfToFinder(){
  const income = el('wi-income')?.value||0;
  const age    = el('wi-age')?.value||0;
  const land   = el('wi-land')?.value||0;
  if(el('inp-age'))    el('inp-age').value    = age;
  if(el('inp-income')) el('inp-income').value = income;
  if(el('inp-land'))   el('inp-land').value   = land;
  if(el('chk-dis'))    el('chk-dis').checked  = el('wi-dis')?.checked||false;
  const r = el('income-range');
  if(r){ r.value=income; updateRangeGradient(r); }
  switchTab('finder');
  evalProfile();
}

/* ═══════════════════════════════════════
   CHAT
   ═══════════════════════════════════════ */
function setupChat(){
  const form = el('chat-form');
  const inp  = el('chat-inp');
  el('btn-clear-chat').addEventListener('click', ()=>{
    el('chat-msgs').innerHTML = `<div class="msg-row assistant">
      <div class="msg-av"><svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:white;stroke-width:2"><rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="9" cy="14" r="1" fill="white"/><circle cx="15" cy="14" r="1" fill="white"/><path d="M12 4v4"/></svg></div>
      <div class="msg-bubble-wrap"><div class="msg-bubble" id="welcome-msg">
        ${S.lang==='mr'?'<strong>नमस्कार! 🙏</strong><br>मी महाराष्ट्र शासन योजना AI सहाय्यक आहे.':'<strong>Namaskar! 🙏</strong><br>I\'m your Maharashtra Government Scheme Assistant.'}
      </div></div></div>`;
    S.chatHistory=[];
  });
  document.querySelectorAll('.qbtn').forEach(b=>{
    b.addEventListener('click', ()=>{ if(inp){ inp.value=b.dataset.q; form.dispatchEvent(new Event('submit')); }});
  });
  form.addEventListener('submit', async e=>{
    e.preventDefault();
    const q = inp.value.trim(); if(!q) return;
    inp.value='';
    appendUserMsg(q);
    const tid = appendTyping();
    try {
      const res = await fetch(`${API_BASE}/ask`,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({question:q,top_k:5,chat_history:S.chatHistory.slice(-6)})});
      if(!res.ok) throw new Error('HTTP '+res.status);
      const data = await res.json();
      removeTyping(tid);
      appendAssistantMsg(data);
      S.chatHistory.push({role:'user',content:q},{role:'assistant',content:data.answer});
      if(S.chatHistory.length>20) S.chatHistory=S.chatHistory.slice(-16);
      if(data.answer?.startsWith('\u26a0\ufe0f')) el('status-dot')?.classList.add('error');
      else el('status-dot')?.classList.remove('error');
    } catch(e){ removeTyping(tid); appendErrMsg(); }
  });
}

function md(text){
  if(!text) return '';
  return text
    .replace(/^### (.+)$/gm,'<h3>$1</h3>').replace(/^## (.+)$/gm,'<h2>$1</h2>').replace(/^# (.+)$/gm,'<h1>$1</h1>')
    .replace(/\*\*\*(.+?)\*\*\*/g,'<strong><em>$1</em></strong>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')
    .replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/^[\*\-] (.+)$/gm,'<li>$1</li>').replace(/^\d+\. (.+)$/gm,'<oli>$1</oli>')
    .replace(/\n\n/g,'</p><p>').replace(/\n/g,'<br>')
    .replace(/(<li>.*?<\/li>)+/gs,m=>`<ul>${m}</ul>`)
    .replace(/(<oli>.*?<\/oli>)+/gs,m=>`<ol>${m.replace(/<oli>/g,'<li>').replace(/<\/oli>/g,'</li>')}</ol>`)
    .replace(/^(?!<[huo])/,'<p>').replace(/(?<![>])$/,'</p>');
}

function appendUserMsg(text){
  const time = new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  const r = document.createElement('div'); r.className='msg-row user';
  r.innerHTML=`<div class="msg-av">You</div>
    <div class="msg-bubble-wrap">
      <div class="msg-bubble">${esc(text)}</div>
      <span class="msg-time">${time}</span>
    </div>`;
  el('chat-msgs').appendChild(r); el('chat-msgs').scrollTop=99999;
}

function appendAssistantMsg(data){
  const time = new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
  const isErr = data.answer?.startsWith('\u26a0\ufe0f');
  const avHtml = `<div class="msg-av" style="background:linear-gradient(135deg,var(--iris),#7c3aed)"><svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:white;stroke-width:2"><rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="9" cy="14" r="1" fill="white"/><circle cx="15" cy="14" r="1" fill="white"/><path d="M12 4v4"/></svg></div>`;

  let citsHtml='';
  if(!isErr && data.sources?.length>0 && data.intent!=='casual'){
    const items = data.sources.filter(s=>s.document_name).slice(0,5)
      .map(s=>`<div class="cit-item"><span class="cit-dot"></span><span>${esc(s.document_name)}${s.page_number?', p.'+s.page_number:''}${s.scheme_name?' · '+esc(s.scheme_name):''}</span></div>`).join('');
    if(items) citsHtml=`<div class="msg-citations">
      <button class="cit-toggle" onclick="this.nextElementSibling.style.display=this.nextElementSibling.style.display==='none'?'flex':'none'">
        <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        ${t().benefit} · Sources (${data.sources.length})
      </button>
      <div class="cit-list" style="display:none">${items}</div></div>`;
  }

  let linksHtml='';
  if(!isErr && data.official_links?.length>0){
    linksHtml=`<div style="margin-top:8px;display:flex;gap:7px;flex-wrap:wrap;">`+
      data.official_links.slice(0,2).map(l=>`<a href="${esc(l)}" target="_blank" rel="noopener" class="btn-card btn-card-s" style="font-size:12px;padding:4px 12px;text-decoration:none">
        <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
        ${esc(l.replace(/^https?:\/\//,'').split('/')[0])}
      </a>`).join('')+`</div>`;
  }

  const r = document.createElement('div'); r.className='msg-row assistant';
  if(isErr){
    r.innerHTML=`${avHtml}<div class="msg-bubble-wrap"><div class="msg-bubble" style="color:var(--danger)">
      <svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;display:inline;margin-right:5px"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      ${t().aiErr}<br><span style="font-size:12px;color:var(--slate);display:block;margin-top:6px">${esc(data.answer.replace('\u26a0\ufe0f',''))}</span></div></div>`;
  } else {
    r.innerHTML=`${avHtml}<div class="msg-bubble-wrap">
      <div class="msg-bubble">${md(data.answer)}${linksHtml}</div>
      ${citsHtml}<span class="msg-time">${time}</span></div>`;
  }
  el('chat-msgs').appendChild(r); el('chat-msgs').scrollTop=99999;
}

function appendErrMsg(){
  const r=document.createElement('div'); r.className='msg-row assistant';
  r.innerHTML=`<div class="msg-av" style="background:linear-gradient(135deg,var(--iris),#7c3aed)"><svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:white;stroke-width:2"><rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="9" cy="14" r="1" fill="white"/><circle cx="15" cy="14" r="1" fill="white"/></svg></div>
    <div class="msg-bubble-wrap"><div class="msg-bubble" style="color:var(--danger)">${t().aiErr}</div></div>`;
  el('chat-msgs').appendChild(r); el('chat-msgs').scrollTop=99999;
}

function appendTyping(){
  const id='ty'+Date.now();
  const r=document.createElement('div'); r.id=id; r.className='msg-row assistant';
  r.innerHTML=`<div class="msg-av" style="background:linear-gradient(135deg,var(--iris),#7c3aed)"><svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:white;stroke-width:2"><rect x="3" y="8" width="18" height="12" rx="2"/></svg></div>
    <div class="msg-bubble-wrap"><div class="typing-ind"><span class="ty-dot"></span><span class="ty-dot"></span><span class="ty-dot"></span></div></div>`;
  el('chat-msgs').appendChild(r); el('chat-msgs').scrollTop=99999; return id;
}
function removeTyping(id){ const e=el(id); if(e) e.remove(); }

function askAiAbout(schemeId, name){
  const q = S.lang==='mr'
    ? `${name} (${schemeId}) योजनेची पात्रता, लाभ आणि कागदपत्रे काय आहेत?`
    : `Explain the eligibility, benefits and required documents for ${name} (${schemeId}) in simple terms.`;
  switchTab('chat');
  setTimeout(()=>{ el('chat-inp').value=q; el('chat-form').dispatchEvent(new Event('submit')); }, 100);
}

/* ═══════════════════════════════════════
   CATALOG / BROWSE
   ═══════════════════════════════════════ */
async function loadSchemes(){
  try {
    const res = await fetch(`${API_BASE}/schemes`);
    if(!res.ok) throw new Error();
    S.schemes = (await res.json()).schemes||[];
    renderCatalog();
    buildCompareAddChips();
    // Populate doc selector with all schemes
    const sel = el('doc-scheme-select');
    if(sel && S.schemes.length){
      S.schemes.forEach(s=>{
        const name = s.scheme_name_en;
        sel.innerHTML += `<option value="${s.scheme_id}">${s.scheme_id} — ${esc(name)}</option>`;
      });
    }
  } catch(e){ console.error('schemes load:',e); }
}

function setupCatalog(){
  const inp = el('browse-search');
  if(inp) inp.addEventListener('input', renderCatalog);
  document.querySelectorAll('.fchip').forEach(c=>c.addEventListener('click', ()=>{
    document.querySelectorAll('.fchip').forEach(x=>x.classList.remove('active'));
    c.classList.add('active'); renderCatalog();
  }));
}

function renderCatalog(){
  const grid = el('browse-grid'); if(!grid) return;
  const q   = (el('browse-search')?.value||'').toLowerCase();
  const cat = document.querySelector('.fchip.active')?.dataset?.cat||'all';
  const isMr = S.lang==='mr';
  const tr = t();

  const filtered = S.schemes.filter(s=>{
    const matchQ = !q || s.scheme_id.toLowerCase().includes(q) ||
      (s.scheme_name_en||'').toLowerCase().includes(q) ||
      (s.scheme_name_mr||'').toLowerCase().includes(q) ||
      (s.category||'').toLowerCase().includes(q) ||
      (s.brief_description_en||'').toLowerCase().includes(q);
    const matchC = cat==='all' || (s.category||'').toLowerCase().includes(cat.toLowerCase());
    return matchQ && matchC;
  });

  const cnt = el('browse-count');
  if(cnt) cnt.textContent = `${tr.showing} ${filtered.length} ${tr.of} ${S.schemes.length} ${tr.schemes}`;

  if(!filtered.length){
    grid.innerHTML=`<div class="empty-state" style="grid-column:1/-1">
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <h3>${tr.noSchemes}</h3></div>`;
    return;
  }

  grid.innerHTML = filtered.map(s=>{
    const title = esc(isMr?s.scheme_name_mr:s.scheme_name_en);
    const sub   = esc(isMr?s.scheme_name_en:s.scheme_name_mr);
    const dept  = esc(isMr?s.department_mr:s.department_en);
    const desc  = esc((isMr?s.brief_description_mr:s.brief_description_en)||'');
    // For catalog cards without match score, show 0% ring
    const pct = (() => {
      if(!S.lastResults) return 0;
      const all = [...S.lastResults.eligible_schemes,...S.lastResults.conditional_schemes,...S.lastResults.ineligible_schemes];
      return all.find(x=>x.scheme_id===s.scheme_id)?.match_percentage||0;
    })();
    const hasScore = pct>0;
    return `<div class="scheme-card">
      <div class="sc-top">
        ${hasScore?`<div class="sc-ring-wrap" style="position:relative;width:60px;height:60px;flex-shrink:0">${ringHtml(pct)}</div>`:''}
        <div class="sc-info">
          <div class="sc-badges">
            <span class="badge badge-id">${s.scheme_id}</span>
            <span class="badge badge-cat">${s.category||''}</span>
          </div>
          <div class="sc-title">${title}</div>
          <div class="sc-title-mr">${sub}</div>
        </div>
      </div>
      <div style="font-size:12px;color:var(--slate);display:flex;align-items:center;gap:5px;margin-top:4px">
        <svg style="width:13px;height:13px;fill:none;stroke:var(--fog);stroke-width:2" viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>
        ${dept}
      </div>
      <p style="font-size:13px;color:var(--indigo);line-height:1.5;margin-top:4px">${desc}</p>
      <div class="sc-actions">
        <button class="btn-card btn-card-p" onclick="openModal('${s.scheme_id}','')">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          ${isMr?'तपशील':'View Details'}
        </button>
        <button class="btn-card btn-card-s" onclick="askAiAbout('${s.scheme_id}',${JSON.stringify(esc(isMr?s.scheme_name_mr:s.scheme_name_en))})">
          <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          ${isMr?'AI विचारा':'Ask AI'}
        </button>
        <button class="btn-card btn-card-g" onclick="addToCompare('${s.scheme_id}',${JSON.stringify(esc(isMr?s.scheme_name_mr:s.scheme_name_en))})">
          <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Compare
        </button>
      </div>
    </div>`;
  }).join('');
}

/* ═══════════════════════════════════════
   SCHEME DETAIL MODAL
   ═══════════════════════════════════════ */
function setupModal(){
  const close = ()=>el('scheme-modal').classList.remove('open');
  el('btn-modal-close').addEventListener('click', close);
  document.querySelectorAll('[data-i="closeModal"]').forEach(b=>b.addEventListener('click',close));
  el('scheme-modal').addEventListener('click', e=>{ if(e.target===el('scheme-modal')) close(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') close(); });
  el('modal-ask-ai-btn').addEventListener('click', ()=>{
    const title = el('modal-title')?.textContent||'';
    const id    = el('modal-id-tag')?.textContent||'';
    close(); askAiAbout(id, title);
  });
}

async function openModal(schemeId, encodedData){
  const modal = el('scheme-modal');
  const body  = el('modal-body-content');
  const isMr  = S.lang==='mr';
  const tr    = t();

  modal.classList.add('open');
  body.innerHTML = `<div style="text-align:center;padding:48px"><span class="spinner" style="width:28px;height:28px;border-width:3px"></span></div>`;

  // Show score gauge if we have result data
  let scoreData = null;
  if(encodedData){
    try { scoreData = JSON.parse(decodeURIComponent(encodedData)); } catch(e){}
  }
  if(!scoreData && S.lastResults){
    const all=[...S.lastResults.eligible_schemes,...S.lastResults.conditional_schemes,...S.lastResults.ineligible_schemes];
    const found = all.find(s=>s.scheme_id===schemeId);
    if(found) scoreData={id:found.scheme_id,pct:found.match_percentage,type:found.status==='Likely Eligible'?'eligible':found.status==='Needs Verification'?'conditional':'ineligible',
      name:found.scheme_name_en,nameMr:found.scheme_name_mr,benefit:found.key_benefit_en,
      matched:found.matched_criteria||[],failed:found.missing_or_failed_criteria||[],verif:found.verification_needed||[],
      portal:found.official_portal_url||'#',status:found.status,statusMr:found.status_mr||''};
  }

  const scoreWrap = el('modal-score-wrap');
  if(scoreData && scoreData.pct!==undefined){
    scoreWrap.style.display='block';
    const pct = scoreData.pct;
    const r=15.9, c=2*Math.PI*r;
    const fill=c*(pct/100);
    const cls=pct>=75?'high':pct>=45?'mid':'low';
    el('modal-ring-fill').className=`ring-fill ${cls}`;
    el('modal-ring-fill').style.strokeDasharray=`${c} ${c}`;
    el('modal-ring-fill').style.strokeDashoffset=String(c-fill);
    el('modal-ring-pct').textContent=pct+'%';
    el('modal-score-label').textContent=`${pct}% Match Score`;
    el('modal-scheme-name-sub').textContent=isMr?(scoreData.nameMr||scoreData.name):scoreData.name;
    const pillCls={eligible:'badge-elig',conditional:'badge-cond',ineligible:'badge-inelig'};
    const pillTxt={eligible:isMr?'पात्र':'Eligible',conditional:isMr?'पडताळणीवर':'Conditional',ineligible:isMr?'अपात्र':'Not Eligible'};
    el('modal-status-pill').className=`score-label badge ${pillCls[scoreData.type]||'badge-cond'}`;
    el('modal-status-pill').textContent=pillTxt[scoreData.type]||(isMr?scoreData.statusMr:scoreData.status)||'—';
  } else {
    scoreWrap.style.display='none';
  }

  try {
    const res = await fetch(`${API_BASE}/schemes/${schemeId}`);
    if(!res.ok) throw new Error();
    const data = await res.json();
    renderModalContent(data, scoreData);
    el('modal-id-tag').textContent = schemeId;
    el('modal-cat-tag').textContent = data.category||(data.scheme_name?.en?'':'');
    el('modal-title').textContent = isMr ? (data.scheme_name?.mr||schemeId) : (data.scheme_name?.en||schemeId);
    el('modal-title-mr').textContent = isMr ? (data.scheme_name?.en||'') : (data.scheme_name?.mr||'');
    const pb = el('modal-portal-btn');
    if(data.official_portal_url){ pb.href=data.official_portal_url; pb.style.display='inline-flex'; }
    else pb.style.display='none';
  } catch(e){
    body.innerHTML=`<p style="color:var(--danger);padding:24px">Could not load scheme details. Please try again.</p>`;
  }
}

function renderModalContent(data, scoreData){
  const body = el('modal-body-content');
  const isMr = S.lang==='mr';
  const nodata = `<p class="text-muted text-sm" style="font-style:italic">${isMr?'माहिती उपलब्ध नाही':'Not available'}</p>`;

  const sec = (icon, title, content) => `<div style="margin-bottom:24px">
    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--slate);display:flex;align-items:center;gap:7px;margin-bottom:12px">
      ${icon} ${title}
    </div>${content}</div>`;

  const deptEN = data.department?.en||''; const deptMR = data.department?.mr||deptEN;
  const ag = data.application_guidelines||{};

  // Dept bar
  const deptBar = `<div style="background:var(--canvas);border:1px solid var(--border);border-radius:var(--r-md);padding:16px;margin-bottom:24px;display:flex;gap:32px;flex-wrap:wrap">
    <div><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--fog);margin-bottom:3px">${isMr?'विभाग':'Department'}</div>
      <div style="font-size:13px;font-weight:600;color:var(--ink)">${esc(isMr?deptMR:deptEN)}</div></div>
    ${ag.Application_Mode?`<div><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--fog);margin-bottom:3px">${isMr?'अर्ज पद्धत':'Mode'}</div>
      <div style="font-size:13px;font-weight:600;color:var(--ink)">${esc(ag.Application_Mode)}</div></div>`:''}
    ${ag.Application_Fee?`<div><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--fog);margin-bottom:3px">${isMr?'शुल्क':'Fee'}</div>
      <div style="font-size:13px;font-weight:700;color:var(--success)">${esc(ag.Application_Fee)}</div></div>`:''}
  </div>`;

  // Match conditions (if from finder)
  let matchHtml='';
  if(scoreData){
    const chips=(arr,cls)=>arr.map(c=>`<span class="cond-chip ${cls}">${cls==='ok'?'<svg viewBox="0 0 24 24" style="width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2"><polyline points="20 6 9 17 4 12"/></svg>':cls==='warn'?'<svg viewBox="0 0 24 24" style="width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/></svg>':'<svg viewBox="0 0 24 24" style="width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/></svg>'} ${esc(c)}</span>`).join('');
    matchHtml = `<div style="margin-bottom:24px;padding:16px;background:linear-gradient(135deg,rgba(66,85,255,.03),rgba(124,58,237,.03));border:1px solid rgba(66,85,255,.12);border-radius:var(--r-md)">
      ${scoreData.matched?.length?`<div class="match-section"><div class="match-sec-title ok"><svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2"><polyline points="20 6 9 17 4 12"/></svg>${isMr?'जुळलेल्या अटी':'Matched Conditions'}</div><div class="cond-chips">${chips(scoreData.matched,'ok')}</div></div>`:''}
      ${scoreData.verif?.length?`<div class="match-section mt-16"><div class="match-sec-title warn"><svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>${isMr?'पडताळणी आवश्यक':'Needs Verification'}</div><div class="cond-chips">${chips(scoreData.verif,'warn')}</div></div>`:''}
      ${scoreData.failed?.length?`<div class="match-section mt-16"><div class="match-sec-title fail">${isMr?'चुकलेल्या अटी':'Missing Conditions'}</div><div class="cond-chips">${chips(scoreData.failed,'fail')}</div></div>`:''}
    </div>`;
  }

  // Benefits
  const bens = data.benefits||[];
  const benHtml = bens.length ? `<table class="doc-table"><thead><tr>
    <th>${isMr?'प्रकार':'Type'}</th><th>${isMr?'वर्णन':'Description'}</th><th>${isMr?'रक्कम':'Amount'}</th>
  </tr></thead><tbody>${bens.map(b=>{
    const amt = b.Amount_Value ? '₹'+Number(b.Amount_Value).toLocaleString('en-IN')+(b.Frequency?' / '+b.Frequency:'') : b.Maximum_Limit||'—';
    return `<tr><td>${esc(b.Benefit_Type||'')}</td>
      <td>${esc(isMr?(b.Benefit_Description_MR||b.Benefit_Description_EN||''):(b.Benefit_Description_EN||''))}</td>
      <td style="font-weight:700;color:var(--success);white-space:nowrap">${esc(amt)}</td></tr>`;
  }).join('')}</tbody></table>` : nodata;

  // Eligibility rules
  const rules = data.eligibility_rules||[];
  const rulesHtml = rules.length ? `<ul style="list-style:none;display:flex;flex-direction:column;gap:7px">
    ${rules.map(r=>`<li style="display:flex;gap:9px;font-size:13px;color:var(--indigo);line-height:1.45;align-items:flex-start">
      <svg viewBox="0 0 24 24" style="width:14px;height:14px;fill:none;stroke:var(--success);stroke-width:2;flex-shrink:0;margin-top:1px"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span><strong>${esc(r.Condition_Type||'')}:</strong> ${esc(isMr?(r.Rule_Description_MR||r.Rule_Description_EN||''):(r.Rule_Description_EN||''))}</span>
    </li>`).join('')}</ul>` : nodata;

  // Document checklist
  const docs = data.document_checklist||[];
  const docHtml = docs.length ? `<table class="doc-table"><thead><tr>
    <th>${isMr?'कागदपत्राचे नाव':'Document'}</th><th>${isMr?'जारीकर्ता':'Issued By'}</th><th>${isMr?'आवश्यक':'Required'}</th>
  </tr></thead><tbody>${docs.map(d=>{
    const mand = isMandatory(d);
    return `<tr>
      <td style="font-weight:600">${esc(isMr?(d.Document_Name_MR||d.Document_Name_EN):d.Document_Name_EN)}</td>
      <td>${esc(isMr?(d.Issuing_Authority_MR||d.Issuing_Authority_EN||'—'):(d.Issuing_Authority_EN||'—'))}</td>
      <td><span class="doc-status-pill ${mand?'dsp-miss':'dsp-opt'}" style="font-size:11px;padding:3px 10px">${mand?(isMr?'अनिवार्य':'Required'):(isMr?'पर्यायी':'Optional')}</span></td>
    </tr>`;}).join('')}</tbody></table>` : nodata;

  // Steps
  const stepsText = isMr ? (ag.Application_Steps_MR||ag.Application_Steps_EN||'') : (ag.Application_Steps_EN||'');
  const steps = stepsText.split('\n').filter(s=>s.trim()).map(s=>s.replace(/^\d+[\.\)]\s*/,''));
  const stepsHtml = steps.length ? `<ol style="list-style:none;counter-reset:step;display:flex;flex-direction:column;gap:8px">
    ${steps.map(s=>`<li style="display:flex;gap:12px;padding:11px 14px;background:var(--canvas);border-radius:var(--r-md);border-left:3px solid var(--iris);font-size:13px;color:var(--indigo);line-height:1.5;counter-increment:step;align-items:flex-start">
      <span style="font-size:11px;font-weight:800;color:var(--iris);background:var(--lilac);min-width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0">${steps.indexOf(s)+1}</span>
      <span>${esc(s)}</span></li>`).join('')}</ol>` : nodata;

  // FAQs
  const faqs = data.frequently_asked_questions||[];
  const faqHtml = faqs.length ? faqs.map(f=>`<div style="margin-bottom:14px;padding:14px;background:var(--canvas);border-radius:var(--r-md);border:1px solid var(--border)">
    <div style="font-weight:600;font-size:13px;color:var(--ink);margin-bottom:5px">${esc(isMr?(f.Question_MR||f.Question_EN):f.Question_EN)}</div>
    <div style="font-size:13px;color:var(--indigo);line-height:1.5">${esc(isMr?(f.Answer_MR||f.Answer_EN||''):(f.Answer_EN||''))}</div>
  </div>`).join('') : '';

  const iconSvg = (d) => `<svg viewBox="0 0 24 24" style="width:15px;height:15px;fill:none;stroke:var(--iris);stroke-width:2">${d}</svg>`;

  body.innerHTML =
    deptBar +
    matchHtml +
    sec(iconSvg('<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/>'), isMr?'लाभ':'Benefits', benHtml) +
    sec(iconSvg('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'), isMr?'पात्रता निकष':'Eligibility Criteria', rulesHtml) +
    sec(iconSvg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>'), isMr?'कागदपत्रे':'Document Checklist', docHtml) +
    sec(iconSvg('<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'), isMr?'अर्ज कसा करावा':'How to Apply', stepsHtml) +
    (faqHtml ? sec(iconSvg('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>'), isMr?'प्रश्नोत्तरे':'FAQs', faqHtml) : '');
}

/* ═══════════════════════════════════════
   HEALTH STATUS
   ═══════════════════════════════════════ */
async function fetchHealth(){
  try {
    const res = await fetch(`${API_BASE}/health`);
    const d = await res.json();
    if(el('status-text')) el('status-text').textContent = (d.vector_count||0).toLocaleString('en-IN')+' GR Docs Indexed';
    if(el('status-dot'))  el('status-dot').classList.remove('error');
  } catch(e){
    if(el('status-text')) el('status-text').textContent = 'Offline';
    if(el('status-dot'))  el('status-dot').classList.add('error');
  }
}
