/* app.js - واجهة البرنامج */
(function(){
'use strict';

var S = window.Store;
var fmt = S.fmt, num = S.num;
var view = document.getElementById('view');
var GRADE_NAMES = {1:'الأول الابتدائي',2:'الثاني الابتدائي',3:'الثالث الابتدائي',4:'الرابع الابتدائي',5:'الخامس الابتدائي',6:'السادس الابتدائي'};

/* ===== أدوات الواجهة ===== */
function esc(s){
  return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; });
}
function toast(msg, ms){
  var t = document.getElementById('toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(function(){ t.hidden = true; }, ms || 2400);
}
function closeModal(){
  var root = document.getElementById('modalRoot');
  root.hidden = true; root.innerHTML = '';
}
function openModal(html){
  var root = document.getElementById('modalRoot');
  root.innerHTML = '<div class="modal-scrim" data-close></div><div class="modal">' + html + '</div>';
  root.hidden = false;
  root.querySelectorAll('[data-close]').forEach(function(b){ b.onclick = closeModal; });
  return root.querySelector('.modal');
}
function openForm(opts){
  var fields = opts.fields || [];
  var body = fields.map(function(f){
    var val = f.value == null ? '' : f.value;
    if (f.type === 'select'){
      return '<label class="field"><span>' + esc(f.label) + '</span><select name="' + f.name + '">' +
        (f.options||[]).map(function(o){
          var ov = (typeof o === 'object') ? o.value : o;
          var ol = (typeof o === 'object') ? o.label : o;
          return '<option value="' + esc(ov) + '"' + (String(ov) === String(val) ? ' selected' : '') + '>' + esc(ol) + '</option>';
        }).join('') + '</select></label>';
    }
    if (f.type === 'textarea'){
      return '<label class="field"><span>' + esc(f.label) + '</span><textarea name="' + f.name + '" rows="' + (f.rows||3) + '">' + esc(val) + '</textarea></label>';
    }
    if (f.type === 'checkbox'){
      return '<label class="chk"><input type="checkbox" name="' + f.name + '"' + (val ? ' checked' : '') + '><span>' + esc(f.label) + '</span></label>';
    }
    return '<label class="field"><span>' + esc(f.label) + '</span><input type="' + (f.type||'text') + '" name="' + f.name + '" value="' + esc(val) + '"' +
      (f.placeholder ? ' placeholder="' + esc(f.placeholder) + '"' : '') + (f.inputmode ? ' inputmode="' + f.inputmode + '"' : '') + '></label>';
  }).join('');
  var m = openModal(
    '<div class="modal-head"><h3>' + esc(opts.title || '') + '</h3><button class="icon-btn" data-close style="background:#eef3f2;color:#12211f">✕</button></div>' +
    '<form id="theForm">' + body +
    '<div class="row" style="margin-top:.7rem"><button class="btn grow" type="submit">' + esc(opts.okText || 'حفظ') + '</button>' +
    '<button class="btn ghost" type="button" data-close>إلغاء</button></div></form>' +
    (opts.note ? '<p class="small muted" style="margin-top:.5rem">' + esc(opts.note) + '</p>' : '')
  );
  m.querySelectorAll('[data-close]').forEach(function(b){ b.onclick = closeModal; });
  m.querySelector('#theForm').onsubmit = function(e){
    e.preventDefault();
    var fd = new FormData(e.target);
    var out = {};
    fields.forEach(function(f){
      if (f.type === 'checkbox') out[f.name] = !!e.target.querySelector('[name="' + f.name + '"]').checked;
      else out[f.name] = (fd.get(f.name) || '').toString().trim();
    });
    closeModal();
    if (opts.onSave) opts.onSave(out);
  };
  var first = m.querySelector('input,select,textarea');
  if (first) setTimeout(function(){ try{ first.focus(); }catch(e){} }, 120);
}
function confirmBox(msg, onYes, yesText){
  var m = openModal('<div class="modal-head"><h3>تأكيد</h3></div><p>' + esc(msg) + '</p>' +
    '<div class="row" style="margin-top:.8rem"><button class="btn grow" id="yes">' + esc(yesText || 'أيوه') + '</button>' +
    '<button class="btn ghost" id="no">إلغاء</button></div>');
  m.querySelector('#yes').onclick = function(){ closeModal(); onYes(); };
  m.querySelector('#no').onclick = closeModal;
}
function download(name, text, type){
  var blob = new Blob([text], {type: type || 'application/json;charset=utf-8'});
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

/* ===== الحالة العامة للواجهة ===== */
var ui = {tab:'home'};

function setTitle(t){ document.getElementById('topTitle').textContent = t; }
function refreshGradeUI(){
  var g = S.grade();
  document.getElementById('gradeChip').textContent = GRADE_NAMES[g];
  document.getElementById('drawerTeacher').textContent = S.settings().teacherName ? S.settings().teacherName : 'إعداد المدرّس';
  document.querySelectorAll('#gradeGrid button').forEach(function(b){
    b.classList.toggle('on', Number(b.dataset.grade) === Number(g));
  });
  S.storageEstimate().then(function(est){
    var line = document.getElementById('storageLine');
    var used = S.library().reduce(function(a,f){ return a + (f.size||0); }, 0);
    line.textContent = 'ملفات المكتبة: ' + S.fmtSize(used) + ' • التخزين المستخدم: ' + S.fmtSize(est.usage||0);
  }).catch(function(){});
}
function setTab(tab){
  ui.tab = tab;
  document.querySelectorAll('#tabbar .tab').forEach(function(a){
    a.classList.toggle('on', a.dataset.tab === tab);
    a.style.color = a.dataset.tab === tab ? '#0b5f59' : '#7b8f8c';
  });
}
function openDrawer(){
  document.getElementById('drawer').hidden = false;
  document.getElementById('scrim').hidden = false;
  refreshGradeUI();
}
function closeDrawer(){
  document.getElementById('drawer').hidden = true;
  document.getElementById('scrim').hidden = true;
}

/* ===== الراوتر ===== */
var routes = [];
function route(pattern, fn){
  var parts = pattern.split('/').filter(Boolean);
  routes.push({parts:parts, fn:fn});
}
function navigate(){
  var hash = location.hash.replace(/^#/, '') || '/home';
  var seg = hash.split('?')[0].split('/').filter(Boolean);
  for (var i=0;i<routes.length;i++){
    var r = routes[i];
    if (r.parts.length !== seg.length) continue;
    var params = {}, ok = true;
    for (var j=0;j<r.parts.length;j++){
      if (r.parts[j].charAt(0) === ':') params[r.parts[j].slice(1)] = decodeURIComponent(seg[j]);
      else if (r.parts[j] !== seg[j]) { ok = false; break; }
    }
    if (ok){ view.scrollTop = 0; window.scrollTo(0,0); r.fn(params); return; }
  }
  location.hash = '#/home';
}

/* =====================================================================
   الرئيسية
   ===================================================================== */
route('/home', function(){
  setTab('home'); setTitle('الرئيسية');
  var g = S.grade();
  var students = S.students(g);
  var today = S.todayISO();
  var todaySessions = S.sessions(g).filter(function(s){ return s.date === today; });
  var out = S.totalOutstanding(g);
  var collected = S.totalCollected(g, S.monthISO());
  var st = S.settings();

  var html = '';
  html += '<div class="card" style="background:linear-gradient(135deg,#0f766e,#0b5f59); color:#fff; border:0">' +
    '<div class="small" style="opacity:.85">الصف الحالي</div>' +
    '<h2 style="margin:.1rem 0 .3rem">' + GRADE_NAMES[g] + '</h2>' +
    '<div class="small" style="opacity:.9">' + (st.teacherName ? esc(st.teacherName) : 'اكتب اسمك في الإعدادات') + '</div>' +
  '</div>';

  html += '<div class="grid3">' +
    '<div class="stat"><div class="num">' + num(students.length) + '</div><div class="lbl">طالب</div></div>' +
    '<div class="stat"><div class="num">' + num(todaySessions.length) + '</div><div class="lbl">حصة النهاردة</div></div>' +
    '<div class="stat"><div class="num" style="color:#b91c1c">' + S.money(out).replace(' ' + st.currency,'') + '</div><div class="lbl">متأخرات</div></div>' +
  '</div>';

  html += '<div class="card tight"><div class="row between"><span class="small muted">اتحصّل الشهر ده</span><strong>' + S.money(collected) + '</strong></div></div>';

  html += '<div class="grid2">' +
    '<a class="btn ghost" href="#/student-new">➕ طالب جديد</a>' +
    '<a class="btn ghost" href="#/sessions">🗓️ حصة وحضور</a>' +
    '<a class="btn ghost" href="#/money">💰 تحصيل</a>' +
    '<a class="btn ghost" href="#/exams">📝 امتحان</a>' +
  '</div>';

  if (todaySessions.length){
    html += '<h3 style="margin:.9rem 0 .4rem">حصص النهاردة</h3><div class="list">';
    todaySessions.forEach(function(s){
      var att = S.attendanceFor(s.id);
      html += '<a class="list-item" href="#/session/' + s.id + '"><div class="avatar">' + (s.time||'').slice(0,2) + '</div>' +
        '<div class="li-main"><div class="li-title">' + esc(s.title || 'حصة') + '</div>' +
        '<div class="li-sub">' + esc(s.time||'') + ' • ' + (att ? 'الحضور متسجل' : 'الحضور مش متسجل') + '</div></div></a>';
    });
    html += '</div>';
  }

  var recent = S.sessions(g).slice(0,4);
  if (recent.length){
    html += '<h3 style="margin:.9rem 0 .4rem">آخر الحصص</h3><div class="list">';
    recent.forEach(function(s){
      html += '<a class="list-item" href="#/session/' + s.id + '"><div class="li-main"><div class="li-title">' + esc(s.title||'حصة') + '</div>' +
        '<div class="li-sub">' + S.fmtDate(s.date) + '</div></div></a>';
    });
    html += '</div>';
  }

  html += '<div class="card tight" style="margin-top:.9rem"><div class="small muted">المنهج مبني على مقرر وزارة التربية والتعليم. الكتب الخارجية بتتضاف من عندك في «مكتبتي» وبتتخزن على جهازك بس.</div></div>';
  view.innerHTML = html;
});

/* =====================================================================
   المنهج
   ===================================================================== */
route('/curriculum', function(){
  setTab('curriculum'); setTitle('المنهج');
  var g = S.grade();
  var units = S.curriculum(g);
  var html = '';

  html += '<div class="row between" style="margin-bottom:.5rem">' +
    '<div><h2 style="margin:0">منهج ' + GRADE_NAMES[g] + '</h2>' +
    '<div class="small muted">' + (S.isCustomCurriculum(g) ? 'منهج معدّل من عندك' : 'منهج وزارة التربية والتعليم') + '</div></div>' +
    '<button class="btn sm soft" id="curMenu">تعديل</button></div>';

  if (!units.length){
    html += '<div class="card"><p>مفيش منهج للصف ده لسه.</p><a class="btn block" href="#/library">استورد من كتابك في المكتبة</a></div>';
    view.innerHTML = html; bindCurriculum(); return;
  }

  var totalLessons = 0, doneCount = 0;
  units.forEach(function(u){ (u.lessons||[]).forEach(function(l){ totalLessons++; if (S.lessonDone(l.id)) doneCount++; }); });
  html += '<div class="card tight"><div class="row between"><span class="small muted">' + num(units.length) + ' وحدة • ' + num(totalLessons) + ' درس</span>' +
    '<strong class="small">اتعمل ' + num(doneCount) + ' من ' + num(totalLessons) + '</strong></div>' +
    '<div style="height:7px;background:#e9efee;border-radius:9px;margin-top:.4rem;overflow:hidden"><div style="height:100%;width:' + (totalLessons? Math.round(doneCount/totalLessons*100):0) + '%;background:#0f766e"></div></div></div>';

  units.forEach(function(u, ui2){
    var lc = (u.lessons||[]).length;
    html += '<div class="unit"><div class="unit-head" data-unit="' + ui2 + '">' +
      '<div class="grow"><div class="u-title">' + fmt(u.title) + '</div>' +
      '<div class="small muted">' + num(lc) + ' درس' + (u.term ? ' • الترم ' + (u.term === 1 ? 'الأول' : 'الثاني') : '') + '</div></div>' +
      '<span class="pill info">' + (ui2+1) + '</span></div>' +
      '<div class="unit-body" data-body="' + ui2 + '" hidden>';
    (u.lessons||[]).forEach(function(l, li){
      html += '<a class="lesson-link' + (S.lessonDone(l.id) ? ' done' : '') + '" href="#/lesson/' + l.id + '">' +
        '<span class="lesson-num">' + num(li+1) + '</span><span class="grow">' + fmt(l.title) + '</span>' +
        (S.lessonDone(l.id) ? '<span class="pill ok">تم</span>' : '') + '</a>';
    });
    html += '<div style="padding:.5rem .8rem"><a class="btn sm ghost" href="#/review/' + u.id + '">مراجعة الوحدة</a></div>';
    html += '</div></div>';
  });

  view.innerHTML = html;
  view.querySelectorAll('.unit-head').forEach(function(h){
    h.onclick = function(){
      var body = view.querySelector('[data-body="' + h.dataset.unit + '"]');
      body.hidden = !body.hidden;
    };
  });
  bindCurriculum();
});

function bindCurriculum(){
  var btn = document.getElementById('curMenu');
  if (!btn) return;
  btn.onclick = function(){
    var g = S.grade();
    openModal('<div class="modal-head"><h3>المنهج</h3><button class="icon-btn" data-close style="background:#eef3f2;color:#12211f">✕</button></div>' +
      '<div class="stack">' +
      '<a class="btn block ghost" href="#/library" data-close>📖 استيراد من كتابي (مكتبتي)</a>' +
      '<button class="btn block ghost" id="addLesson">➕ إضافة درس</button>' +
      '<button class="btn block ghost" id="addUnit">➕ إضافة وحدة</button>' +
      (S.isCustomCurriculum(g) ? '<button class="btn block danger" id="resetCur">↩️ رجّع منهج الوزارة</button>' : '') +
      '</div>');
    document.querySelectorAll('[data-close]').forEach(function(b){ b.onclick = closeModal; });
    var al = document.getElementById('addLesson');
    if (al) al.onclick = function(){
      var units = S.curriculum(g);
      if (!units.length){ toast('ضيف وحدة الأول'); return; }
      openForm({title:'درس جديد', fields:[
        {name:'unit', label:'الوحدة', type:'select', options:units.map(function(u,i){ return {value:i, label:u.title}; })},
        {name:'title', label:'اسم الدرس'},
        {name:'idea', label:'فكرة الدرس (اختياري)', type:'textarea'}
      ], onSave:function(v){
        var u = units[Number(v.unit)];
        u.lessons = u.lessons || [];
        u.lessons.push({id:'c' + g + '-' + Date.now().toString(36), title:v.title, idea:v.idea, example:null, questions:[]});
        S.setCurriculum(g, units); navigate();
      }});
    };
    var au = document.getElementById('addUnit');
    if (au) au.onclick = function(){
      openForm({title:'وحدة جديدة', fields:[{name:'title', label:'اسم الوحدة'}, {name:'term', label:'الترم', type:'select', options:[{value:1,label:'الأول'},{value:2,label:'الثاني'}]}],
        onSave:function(v){
          var units = S.curriculum(g);
          units.push({id:'cu' + g + '-' + Date.now().toString(36), title:v.title, term:Number(v.term), summary:[], lessons:[]});
          S.setCurriculum(g, units); navigate();
        }});
    };
    var rc = document.getElementById('resetCur');
    if (rc) rc.onclick = function(){ confirmBox('هيرجع منهج الوزارة الأصلي وتضيع تعديلاتك. تمام؟', function(){ S.resetCurriculum(g); closeModal(); navigate(); }); };
  };
}

/* صفحة الدرس */
route('/lesson/:id', function(p){
  setTab('curriculum');
  var g = S.grade();
  var hit = S.findLesson(g, p.id);
  if (!hit){ setTitle('الدرس'); view.innerHTML = '<div class="card">الدرس مش موجود في الصف الحالي.</div>'; return; }
  var l = hit.lesson, u = hit.unit;
  setTitle(l.title);
  var files = S.library(g).filter(function(f){ return f.lessonId === l.id; });
  var html = '';

  html += '<div class="small muted"><a href="#/curriculum">المنهج</a> › ' + fmt(u.title) + '</div>';
  html += '<h2 style="margin:.2rem 0 .5rem">' + fmt(l.title) + '</h2>';

  html += '<div class="lesson-block"><h3>💡 فكرة الدرس</h3><p>' + (l.idea ? fmt(l.idea).replace(/\n/g,'<br>') : 'مفيش شرح مكتوب للدرس ده لسه.') + '</p></div>';

  if (l.example && (l.example.q || (l.example.steps||[]).length)){
    html += '<div class="lesson-block"><h3>✏️ مثال محلول</h3>' +
      (l.example.q ? '<p><strong>' + fmt(l.example.q) + '</strong></p>' : '') +
      '<ol class="steps">' + (l.example.steps||[]).map(function(s){ return '<li>' + fmt(s) + '</li>'; }).join('') + '</ol>' +
      (l.example.a ? '<p style="margin-top:.4rem"><strong>الإجابة: ' + fmt(l.example.a) + '</strong></p>' : '') +
    '</div>';
  }

  if ((l.questions||[]).length){
    html += '<div class="lesson-block"><h3>🧮 تمارين وحلول</h3>';
    l.questions.forEach(function(q, i){
      html += questionCard(q, 'q' + i);
    });
    html += '</div>';
  }

  html += '<div class="lesson-block"><h3>📖 من كتابي</h3>';
  if (files.length){
    files.forEach(function(f){
      html += '<div class="row between" style="padding:.35rem 0"><span class="small">' + esc(f.name) + '</span>' +
        '<button class="btn xs soft" data-open-file="' + f.id + '" data-page="' + (f.page || 1) + '">افتح صفحة ' + (f.page||1) + '</button></div>';
    });
  } else {
    html += '<p class="small muted">مفيش صفحات مربوطة بالدرس ده. من «مكتبتي» اربط صفحات كتابك بالدرس.</p>';
  }
  html += '</div>';

  html += '<div class="row" style="margin-bottom:1rem">' +
    '<button class="btn grow ' + (S.lessonDone(l.id) ? 'ghost' : '') + '" id="doneBtn">' + (S.lessonDone(l.id) ? '✔️ تم شرحه' : 'علّمه كمكتمل') + '</button>' +
    '<a class="btn ghost" href="#/review/' + u.id + '">مراجعة الوحدة</a></div>';

  view.innerHTML = html;
  view.querySelectorAll('[data-open-file]').forEach(function(b){
    b.onclick = function(){ PdfBox.openViewer({fileId:b.dataset.openFile, page:Number(b.dataset.page)||1}); };
  });
  bindReveals();
  document.getElementById('doneBtn').onclick = function(){ S.toggleLessonDone(l.id); navigate(); };
});

function questionCard(q, key){
  var sol = Array.isArray(q.solution) ? q.solution : (q.solution ? [q.solution] : []);
  return '<div class="q"><div class="q-text">' + fmt(q.text || q.q) + '</div>' +
    ((q.choices||[]).length ? '<ul class="q-choices">' + q.choices.map(function(c,i){ return '<li>' + ['أ','ب','ج','د'][i] + ') ' + fmt(c) + '</li>'; }).join('') + '</ul>' : '') +
    '<div class="q-foot"><button class="linkbtn" data-reveal="' + key + '">اعرض طريقة الحل</button>' +
    (q.marks ? '<span class="small muted">' + num(q.marks) + ' درجة</span>' : '') + '</div>' +
    '<div class="solution" id="sol-' + key + '" hidden><div class="ans">الإجابة: ' + fmt(q.answer || q.a || '') + '</div>' +
      (sol.length ? '<ol class="steps">' + sol.map(function(s){ return '<li>' + fmt(s) + '</li>'; }).join('') + '</ol>' : '') +
    '</div></div>';
}
function bindReveals(scope){
  (scope || view).querySelectorAll('[data-reveal]').forEach(function(b){
    b.onclick = function(){
      var el = document.getElementById('sol-' + b.dataset.reveal);
      if (!el) return;
      el.hidden = !el.hidden;
      b.textContent = el.hidden ? 'اعرض طريقة الحل' : 'اخفي الحل';
    };
  });
}

/* مراجعة الوحدة */
route('/review/:unitId', function(p){
  setTab('curriculum');
  var g = S.grade();
  var units = S.curriculum(g);
  var u = units.filter(function(x){ return x.id === p.unitId; })[0];
  if (!u){ view.innerHTML = '<div class="card">الوحدة مش موجودة.</div>'; return; }
  setTitle('مراجعة: ' + u.title);
  var qs = [];
  (u.lessons||[]).forEach(function(l){ (l.questions||[]).forEach(function(q){ qs.push(q); }); });
  var html = '<div class="small muted"><a href="#/curriculum">المنهج</a> › ' + esc(u.title) + '</div>' +
    '<h2 style="margin:.2rem 0 .6rem">مراجعة ' + fmt(u.title) + '</h2>';
  if ((u.summary||[]).length){
    html += '<div class="lesson-block"><h3>📌 أهم النقاط</h3><ul>' + u.summary.map(function(s){ return '<li>' + fmt(s) + '</li>'; }).join('') + '</ul></div>';
  }
  if (qs.length){
    html += '<div class="lesson-block"><h3>🧮 تدريبات المراجعة (' + Math.min(qs.length, 12) + ')</h3>';
    qs.slice(0, 12).forEach(function(q, i){ html += questionCard(q, 'r' + i); });
    html += '</div>';
  } else {
    html += '<div class="card"><p class="small muted">مفيش تدريبات مسجلة للوحدة دي.</p></div>';
  }
  view.innerHTML = html;
  bindReveals();
});

/* =====================================================================
   التهيئة
   ===================================================================== */
function addRoute(parts, fn){ routes.push({parts:parts, fn:fn}); }

function init(){
  var grid = document.getElementById('gradeGrid');
  grid.innerHTML = [1,2,3,4,5,6].map(function(g){
    return '<button data-grade="' + g + '">' + GRADE_NAMES[g].split(' ')[0] + '</button>';
  }).join('');
  grid.querySelectorAll('button').forEach(function(b){
    b.onclick = function(){
      S.setGrade(Number(b.dataset.grade));
      refreshGradeUI(); closeDrawer(); navigate();
    };
  });
  document.getElementById('menuBtn').onclick = openDrawer;
  document.getElementById('scrim').onclick = closeDrawer;
  document.getElementById('gradeChip').onclick = function(){ location.hash = '#/settings'; };
  document.querySelectorAll('#drawerNav a').forEach(function(a){
    a.onclick = function(){ closeDrawer(); };
  });
  document.getElementById('tabbar').addEventListener('click', function(){ setTimeout(function(){ closeDrawer(); }, 10); });
  window.addEventListener('hashchange', navigate);
  refreshGradeUI();
  navigate();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(function(){});
  }
}

/* =====================================================================
   تصدير
   ===================================================================== */
window.UI = {
  esc:esc, toast:toast, openModal:openModal, openForm:openForm, confirmBox:confirmBox,
  closeModal:closeModal, download:download, navigate:navigate, refreshGradeUI:refreshGradeUI,
  closeDrawer:closeDrawer, setTitle:setTitle, GRADE_NAMES:GRADE_NAMES
};
window.__routes = routes;
window.__bindReveals = bindReveals;
window.__questionCard = questionCard;
window.__addRoute = addRoute;
window.__init = init;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
