/* app2.js - الامتحانات، الطلاب، الحصص، الفلوس، المكتبة، الإعدادات */
(function(){
'use strict';
var S = window.Store, U = window.UI, addRoute = window.__addRoute;
var fmt = S.fmt, num = S.num;
var esc = U.esc, GN = U.GRADE_NAMES;

/* ===== أدوات مشتركة ===== */
function ensureContentExams(g){
  var d = S.load();
  d.settings.seededExams = d.settings.seededExams || {};
  if (d.settings.seededExams[g]) return;
  var base = window.CURRICULUM && window.CURRICULUM[g];
  if (base && base.exams && base.exams.length){
    base.exams.forEach(function(e){
      S.addExam({grade:g, title:e.title, kind:'monthly', term:e.term||1, questions:JSON.parse(JSON.stringify(e.questions||[])), seeded:true});
    });
  }
  d.settings.seededExams[g] = true; S.save();
}
function bankQuestions(g){
  var out = [];
  S.curriculum(g).forEach(function(u){
    (u.lessons||[]).forEach(function(l){
      (l.questions||[]).forEach(function(q, i){
        out.push({id:l.id + '#' + i, text:q.text||q.q, choices:q.choices||[], answer:q.answer||q.a||'', solution:q.solution||[], marks:q.marks||1, unitId:u.id, unitTitle:u.title, lessonId:l.id, lessonTitle:l.title});
      });
    });
  });
  return out;
}
function pct(x){ return Math.round(x*100); }
function avg(arr){ if (!arr.length) return 0; return arr.reduce(function(a,b){return a+b;},0)/arr.length; }

/* =====================================================================
   الامتحانات
   ===================================================================== */
addRoute(['exams'], function(){
  U.setTitle('الامتحانات');
  document.querySelectorAll('#tabbar .tab').forEach(function(a){ a.classList.toggle('on', a.dataset.tab==='exams'); a.style.color = a.dataset.tab==='exams' ? '#0b5f59':'#7b8f8c'; });
  var g = S.grade();
  ensureContentExams(g);
  var exams = S.exams(g);
  var html = '<div class="row between" style="margin-bottom:.5rem"><h2 style="margin:0">امتحانات ' + GN[g] + '</h2>' +
    '<button class="btn sm" id="newExam">➕ امتحان</button></div>';

  if (!exams.length){
    html += '<div class="card"><p class="muted">مفيش امتحانات للصف ده.</p></div>';
  } else {
    html += '<div class="list">';
    exams.forEach(function(e){
      var total = S.examTotal(e);
      var res = S.resultsOf(e.id);
      html += '<div class="list-item"><div class="li-main" data-exam="' + e.id + '">' +
        '<div class="li-title">' + fmt(e.title || 'امتحان') + '</div>' +
        '<div class="li-sub">' + num((e.questions||[]).length) + ' سؤال • ' + num(total) + ' درجة' +
          (e.kind==='monthly' ? ' • نموذج شهري' : '') +
          (res.length ? ' • اتصحح لـ ' + num(res.length) + ' طالب' : '') + '</div></div>' +
        '<button class="btn xs soft" data-print="' + e.id + '">🖨️</button>' +
        '<button class="btn xs ghost" data-results="' + e.id + '">تصحيح</button></div>';
    });
    html += '</div>';
  }

  html += '<div class="card" style="margin-top:.8rem"><h3>بنك الأسئلة</h3>' +
    '<p class="small muted">كل درس فيه أسئلة بحلولها. تقدر تبني امتحان من أي درس.</p>' +
    '<a class="btn block ghost" href="#/bank">افتح بنك الأسئلة</a></div>';

  var v = document.getElementById('view');
  v.innerHTML = html;
  v.querySelectorAll('[data-exam]').forEach(function(el){ el.onclick = function(){ location.hash = '#/exam/' + el.dataset.exam; }; });
  v.querySelectorAll('[data-print]').forEach(function(el){
    el.onclick = function(){
      var ex = S.exam(el.dataset.print);
      U.openModal('<div class="modal-head"><h3>طباعة</h3><button class="icon-btn" data-close style="background:#eef3f2;color:#12211f">✕</button></div>' +
        '<div class="stack">' +
        '<button class="btn block" id="p1">🖨️ ورقة الامتحان</button>' +
        '<button class="btn block ghost" id="p2">🖨️ نموذج الحل</button>' +
        '<button class="btn block soft" id="p3">🖨️ الاتنين ورا بعض</button></div>');
      document.querySelectorAll('[data-close]').forEach(function(b){ b.onclick = U.closeModal; });
      document.getElementById('p1').onclick = function(){ U.closeModal(); Print.examPaper(ex); };
      document.getElementById('p2').onclick = function(){ U.closeModal(); Print.answerKey(ex); };
      document.getElementById('p3').onclick = function(){ U.closeModal(); Print.both(ex); };
    };
  });
  v.querySelectorAll('[data-results]').forEach(function(el){ el.onclick = function(){ location.hash = '#/exam/' + el.dataset.results + '/grade'; }; });
  document.getElementById('newExam').onclick = function(){
    U.openForm({title:'امتحان جديد', fields:[
      {name:'title', label:'اسم الامتحان', value:'امتحان شهر ' + S.fmtMonth(S.monthISO())},
      {name:'term', label:'الترم', type:'select', options:[{value:1,label:'الأول'},{value:2,label:'الثاني'}]}
    ], onSave:function(v2){
      var ex = S.addExam({grade:g, title:v2.title, term:Number(v2.term), kind:'custom', questions:[]});
      location.hash = '#/bank?exam=' + ex.id;
    }});
  };
});

/* صفحة الامتحان */
addRoute(['exam', ':id'], function(p){
  var e = S.exam(p.id);
  if (!e){ document.getElementById('view').innerHTML = '<div class="card">الامتحان مش موجود.</div>'; return; }
  U.setTitle(e.title || 'امتحان');
  var total = S.examTotal(e);
  var html = '<div class="small muted"><a href="#/exams">الامتحانات</a> › ' + esc(e.title||'') + '</div>' +
    '<div class="row between" style="margin:.2rem 0 .6rem"><h2 style="margin:0">' + esc(e.title||'امتحان') + '</h2>' +
    '<span class="pill info">' + num(total) + ' درجة</span></div>' +
    '<div class="grid2" style="margin-bottom:.7rem">' +
      '<button class="btn ghost" id="pExam">🖨️ ورقة الامتحان</button>' +
      '<button class="btn ghost" id="pKey">🖨️ نموذج الحل</button>' +
      '<a class="btn ghost" href="#/exam/' + e.id + '/grade">✅ تصحيح ودرجات</a>' +
      '<button class="btn ghost" id="editQ">✏️ تعديل الأسئلة</button>' +
    '</div>';
  html += '<p class="small muted">دوس على أي سؤال يظهرلك طريقة الحل بالتفصيل.</p>';
  if (!(e.questions||[]).length){
    html += '<div class="card"><p>الامتحان فاضي. ضيف أسئلة من بنك الأسئلة.</p><a class="btn block" href="#/bank?exam=' + e.id + '">اختار أسئلة</a></div>';
  } else {
    e.questions.forEach(function(q, i){ html += window.__questionCard(q, 'e' + i); });
  }
  var v = document.getElementById('view');
  v.innerHTML = html;
  window.__bindReveals();
  document.getElementById('pExam').onclick = function(){ Print.examPaper(e); };
  document.getElementById('pKey').onclick = function(){ Print.answerKey(e); };
  document.getElementById('editQ').onclick = function(){ location.hash = '#/bank?exam=' + e.id; };
});

/* تصحيح ودرجات */
addRoute(['exam', ':id', 'grade'], function(p){
  var e = S.exam(p.id);
  if (!e){ document.getElementById('view').innerHTML = '<div class="card">الامتحان مش موجود.</div>'; return; }
  U.setTitle('تصحيح: ' + (e.title||''));
  var total = S.examTotal(e);
  var studs = S.students(e.grade);
  var results = S.resultsOf(e.id);
  var byStudent = {};
  results.forEach(function(r){ byStudent[r.studentId] = r; });
  var html = '<div class="small muted"><a href="#/exams">الامتحانات</a> › ' + esc(e.title||'') + '</div>' +
    '<h2 style="margin:.2rem 0 .6rem">تصحيح: ' + fmt(e.title||'') + '</h2>';
  if (!studs.length){
    html += '<div class="card"><p>مفيش طلاب في الصف ده.</p><a class="btn block" href="#/student-new">➕ ضيف طالب</a></div>';
  } else {
    html += '<div class="card tight"><div class="row between"><span class="small muted">الدرجة الكلية</span><strong>' + total + '</strong></div></div>';
    html += '<div class="list">';
    studs.forEach(function(st){
      var r = byStudent[st.id];
      html += '<div class="list-item"><div class="avatar">' + esc(st.name.slice(0,1)) + '</div>' +
        '<div class="li-main"><div class="li-title">' + esc(st.name) + '</div>' +
        '<div class="li-sub">' + (r ? 'الدرجة: ' + fmt(r.score + ' من ' + r.total) : 'مش متصحح') + '</div></div>' +
        '<input type="number" inputmode="numeric" class="scoreInput" data-st="' + st.id + '" value="' + (r? r.score : '') + '" placeholder="-" style="width:74px;text-align:center">' +
      '</div>';
    });
    html += '</div>';
    html += '<button class="btn block" id="saveScores" style="margin-top:.7rem">احفظ الدرجات</button>';
  }
  var v = document.getElementById('view');
  v.innerHTML = html;
  var saveBtn = document.getElementById('saveScores');
  if (saveBtn) saveBtn.onclick = function(){
    var inputs = v.querySelectorAll('.scoreInput');
    var n = 0;
    inputs.forEach(function(inp){
      var val = inp.value.trim();
      if (val === '') return;
      var score = Number(val) || 0;
      var existing = results.filter(function(r){ return r.studentId === inp.dataset.st; })[0];
      if (existing){ existing.score = score; existing.total = total; n++; }
      else { S.addResult({examId:e.id, studentId:inp.dataset.st, score:score, total:total}); n++; }
    });
    S.save();
    U.toast('اتحفظت درجات ' + n + ' طالب');
    location.hash = '#/exam/' + e.id;
  };
});

/* بنك الأسئلة وبناء الامتحان */
addRoute(['bank'], function(){
  U.setTitle('بنك الأسئلة');
  var g = S.grade();
  var hash = location.hash;
  var examId = (hash.split('exam=')[1] || '').split('&')[0];
  var exam = examId ? S.exam(examId) : null;
  var bank = bankQuestions(g);
  var html = '<div class="small muted"><a href="#/exams">الامتحانات</a> › بنك الأسئلة</div>' +
    '<h2 style="margin:.2rem 0 .5rem">بنك أسئلة ' + GN[g] + '</h2>' +
    '<p class="small muted">' + num(bank.length) + ' سؤال من ' + num(S.curriculum(g).length) + ' وحدة' + (exam ? ' • بتختار لـ: ' + esc(exam.title) : '') + '</p>';
  html += '<input type="search" id="bankSearch" placeholder="دوّر على درس أو كلمة…" style="margin:.4rem 0">';
  html += '<div id="bankList"></div>';
  if (exam) html += '<button class="btn block" id="saveExam" style="position:sticky;bottom:8px;margin-top:.6rem">احفظ الأسئلة المختارة</button>';
  var v = document.getElementById('view');
  v.innerHTML = html;

  var chosen = {};
  (exam ? exam.questions : []).forEach(function(q){ chosen[q.bid || q.id] = true; });

  function renderList(){
    var term = (document.getElementById('bankSearch').value || '').trim();
    var groups = {};
    bank.forEach(function(q){
      if (term && (q.lessonTitle + ' ' + q.unitTitle + ' ' + q.text).indexOf(term) === -1) return;
      groups[q.unitTitle] = groups[q.unitTitle] || {};
      groups[q.unitTitle][q.lessonTitle] = groups[q.unitTitle][q.lessonTitle] || [];
      groups[q.unitTitle][q.lessonTitle].push(q);
    });
    var out = '';
    Object.keys(groups).forEach(function(unitTitle){
      out += '<div class="unit"><div class="unit-head"><div class="grow"><div class="u-title">' + esc(unitTitle) + '</div></div></div><div class="unit-body">';
      Object.keys(groups[unitTitle]).forEach(function(lessonTitle){
        out += '<div style="padding:.5rem .8rem .2rem; font-size:.85rem; font-weight:800; color:#0b5f59">' + esc(lessonTitle) + '</div>';
        groups[unitTitle][lessonTitle].forEach(function(q){
          var id = exam ? q.id : q.id;
          out += '<label class="q" style="display:block;margin:.4rem .8rem"><div class="row" style="align-items:flex-start">' +
            '<input type="checkbox" data-pick="' + esc(q.id) + '" ' + (chosen[q.id] ? 'checked' : '') + ' style="width:20px;height:20px;margin-top:.25rem">' +
            '<span class="small" style="flex:1">' + fmt(q.text) + '</span></div></label>';
        });
      });
      out += '</div></div>';
    });
    document.getElementById('bankList').innerHTML = out || '<div class="card"><p class="muted">مفيش نتايج.</p></div>';
    document.querySelectorAll('[data-pick]').forEach(function(cb){
      cb.onchange = function(){ chosen[cb.dataset.pick] = cb.checked; };
    });
  }
  renderList();
  document.getElementById('bankSearch').oninput = renderList;

  var save = document.getElementById('saveExam');
  if (save) save.onclick = function(){
    var picked = bank.filter(function(q){ return chosen[q.id]; }).map(function(q){
      return {id:S.uid('q'), bid:q.id, text:q.text, choices:q.choices, answer:q.answer, solution:q.solution, marks:q.marks, unitId:q.unitId, lessonId:q.lessonId};
    });
    if (!picked.length){ U.toast('اختار سؤال واحد على الأقل'); return; }
    S.updateExam(exam.id, {questions:picked});
    U.toast('اتحفظ الامتحان (' + num(picked.length) + ' سؤال)');
    location.hash = '#/exam/' + exam.id;
  };
});

/* =====================================================================
   الطلاب
   ===================================================================== */
addRoute(['students'], function(){
  U.setTitle('الطلاب');
  document.querySelectorAll('#tabbar .tab').forEach(function(a){ a.classList.toggle('on', a.dataset.tab==='students'); a.style.color = a.dataset.tab==='students' ? '#0b5f59':'#7b8f8c'; });
  var g = S.grade();
  var studs = S.students(g);
  var html = '<div class="row between" style="margin-bottom:.5rem"><h2 style="margin:0">طلاب ' + GN[g] + '</h2>' +
    '<a class="btn sm" href="#/student-new">➕ طالب</a></div>';
  if (!studs.length){
    html += '<div class="card"><p class="muted">مفيش طلاب مسجلين في الصف ده.</p><a class="btn block" href="#/student-new">➕ ضيف أول طالب</a></div>';
  } else {
    html += '<input type="search" id="stSearch" placeholder="دوّر باسم الطالب…" style="margin-bottom:.5rem">';
    html += '<div class="list" id="stList">';
    studs.forEach(function(st){
      var m = S.studentMoney(st);
      html += '<a class="list-item" href="#/student/' + st.id + '" data-name="' + esc(st.name) + '">' +
        '<div class="avatar">' + esc(st.name.slice(0,1)) + '</div>' +
        '<div class="li-main"><div class="li-title">' + esc(st.name) + '</div>' +
        '<div class="li-sub">' + (st.plan==='monthly' ? 'شهري' : 'بالحصة') +
          (m.rest > 0 ? ' • عليه ' + S.money(m.rest) : ' • مظبوط') + '</div></div>' +
        (m.rest > 0 ? '<span class="pill bad">متأخر</span>' : '<span class="pill ok">دفع</span>') + '</a>';
    });
    html += '</div>';
  }
  var v = document.getElementById('view');
  v.innerHTML = html;
  var se = document.getElementById('stSearch');
  if (se) se.oninput = function(){
    var t = se.value.trim();
    v.querySelectorAll('#stList .list-item').forEach(function(el){
      el.style.display = (!t || el.dataset.name.indexOf(t) !== -1) ? '' : 'none';
    });
  };
});

addRoute(['student-new'], function(){
  U.setTitle('طالب جديد');
  var g = S.grade();
  var v = document.getElementById('view');
  v.innerHTML = '<h2>طالب جديد - ' + GN[g] + '</h2>';
  U.openForm({title:'بيانات الطالب', fields:[
    {name:'name', label:'الاسم'},
    {name:'phone', label:'تليفون الطالب/ولي الأمر', type:'tel', inputmode:'tel'},
    {name:'plan', label:'طريقة الدفع', type:'select', options:[{value:'monthly', label:'شهري'},{value:'lesson', label:'بالحصة'}]},
    {name:'fee', label:'السعر (سيبه فاضي لسعر الصف)', type:'number', inputmode:'numeric'},
    {name:'level', label:'المستوى (مبتدئ/متوسط/متقدم)'},
    {name:'joined', label:'تاريخ البداية', type:'date', value:S.todayISO()}
  ], onSave:function(vals){
    if (!vals.name){ U.toast('الاسم مطلوب'); return; }
    var st = S.addStudent({name:vals.name, phone:vals.phone, plan:vals.plan, fee: vals.fee ? Number(vals.fee) : null, level:vals.level, joined:vals.joined || S.todayISO(), grade:g});
    location.hash = '#/student/' + st.id;
  }});
});

addRoute(['student', ':id'], function(p){
  var st = S.student(p.id);
  if (!st){ document.getElementById('view').innerHTML = '<div class="card">الطالب مش موجود.</div>'; return; }
  U.setTitle(st.name);
  var m = S.studentMoney(st);
  var att = S.attendanceOfStudent(st.id);
  var present = att.filter(function(a){ return a.status==='present'||a.status==='late'; }).length;
  var res = S.resultsOfStudent(st.id);
  var notes = S.notesOf(st.id);
  var html = '<div class="small muted"><a href="#/students">الطلاب</a> › ' + esc(st.name) + '</div>' +
    '<div class="row between" style="margin:.2rem 0 .6rem"><h2 style="margin:0">' + esc(st.name) + '</h2>' +
    '<button class="btn sm soft" id="editSt">تعديل</button></div>';

  html += '<div class="grid3">' +
    '<div class="stat"><div class="num">' + present + '</div><div class="lbl">حضور</div></div>' +
    '<div class="stat"><div class="num">' + num(res.length) + '</div><div class="lbl">امتحان</div></div>' +
    '<div class="stat"><div class="num" style="color:' + (m.rest>0?'#b91c1c':'#15803d') + '">' + (m.rest>0 ? S.money(m.rest) : 'مظبوط') + '</div><div class="lbl">المتبقي</div></div>' +
  '</div>';

  html += '<div class="card"><h3>💰 الفلوس</h3>' +
    '<div class="row between small"><span class="muted">المستحق</span><strong>' + S.money(m.due) + '</strong></div>' +
    '<div class="row between small"><span class="muted">اتدفع</span><strong>' + S.money(m.paid) + '</strong></div>' +
    (m.unpaidMonths.length ? '<div class="small" style="color:#b91c1c;margin-top:.3rem">شهور ناقصة: ' + m.unpaidMonths.map(function(x){ return S.fmtMonth(x.month) + ' (' + x.rest + ')'; }).join('، ') + '</div>' : '') +
    '<button class="btn block ghost" id="payBtn" style="margin-top:.5rem">➕ سجّل دفعة</button></div>';

  html += '<div class="card"><h3>📊 نتايج الامتحانات</h3>';
  if (!res.length) html += '<p class="small muted">مفيش نتايج لسه.</p>';
  else {
    res.forEach(function(r){
      var ex = S.exam(r.examId);
      html += '<div class="row between small" style="padding:.25rem 0;border-bottom:1px solid #eef3f2">' +
        '<span>' + fmt(ex ? ex.title : 'امتحان') + '</span>' +
        '<strong>' + fmt(r.score + '/' + r.total) + ' (' + num(pct(r.score/(r.total||1))) + '%)</strong></div>';
    });
  }
  html += '</div>';

  html += '<div class="card"><h3>🗓️ الحضور</h3>';
  if (!att.length) html += '<p class="small muted">مفيش حضور مسجل.</p>';
  else {
    var last = att.slice(0,8);
    html += last.map(function(a){
      var lbl = {present:'حاضر', absent:'غايب', late:'متأخر', excused:'بعذر'}[a.status] || a.status;
      return '<span class="pill ' + (a.status==='present'?'ok':(a.status==='absent'?'bad':'warn')) + '" style="margin:0 0 .3rem .3rem">' + S.fmtDate(a.date) + ' - ' + lbl + '</span>';
    }).join('');
  }
  html += '</div>';

  html += '<div class="card"><h3>📝 ملاحظات</h3>' +
    '<div class="row" style="margin-bottom:.5rem"><input type="text" id="noteText" placeholder="اكتب ملاحظة…"><button class="btn sm" id="addNote">ضيف</button></div>';
  if (!notes.length) html += '<p class="small muted">مفيش ملاحظات.</p>';
  notes.forEach(function(n){
    html += '<div class="row between" style="padding:.3rem 0;border-bottom:1px solid #eef3f2"><div class="grow"><div class="small">' + esc(n.text) + '</div>' +
      '<div class="small muted">' + S.fmtDate(n.date) + '</div></div>' +
      '<button class="linkbtn" data-delnote="' + n.id + '">✕</button></div>';
  });
  html += '</div>';

  html += '<button class="btn danger block" id="delSt" style="margin-bottom:1rem">حذف الطالب</button>';

  var v = document.getElementById('view');
  v.innerHTML = html;

  document.getElementById('editSt').onclick = function(){
    U.openForm({title:'تعديل بيانات الطالب', fields:[
      {name:'name', label:'الاسم', value:st.name},
      {name:'phone', label:'التليفون', type:'tel', value:st.phone},
      {name:'plan', label:'طريقة الدفع', type:'select', value:st.plan, options:[{value:'monthly',label:'شهري'},{value:'lesson',label:'بالحصة'}]},
      {name:'fee', label:'السعر', type:'number', value:st.fee || ''},
      {name:'level', label:'المستوى', value:st.level||''},
      {name:'joined', label:'تاريخ البداية', type:'date', value:st.joined||''}
    ], onSave:function(vals){
      S.updateStudent(st.id, {name:vals.name, phone:vals.phone, plan:vals.plan, fee: vals.fee?Number(vals.fee):null, level:vals.level, joined:vals.joined});
      U.navigate();
    }});
  };
  document.getElementById('payBtn').onclick = function(){
    U.openForm({title:'تسجيل دفعة - ' + st.name, fields:[
      {name:'amount', label:'المبلغ', type:'number', inputmode:'numeric', value: st.plan==='monthly' ? (st.fee || S.monthlyFor(st.grade)) : (st.fee || S.priceFor(st.grade))},
      {name:'kind', label:'النوع', type:'select', options:[{value:'month',label:'شهري'},{value:'lesson',label:'حصة'},{value:'other',label:'حاجة تانية'}]},
      {name:'forMonth', label:'عن شهر', type:'month', value:S.monthISO()},
      {name:'method', label:'طريقة الدفع', type:'select', options:[{value:'cash',label:'كاش'},{value:'instapay',label:'إنستاباي'},{value:'wallet',label:'محفظة إلكترونية'}]},
      {name:'date', label:'التاريخ', type:'date', value:S.todayISO()},
      {name:'note', label:'ملاحظة'}
    ], onSave:function(vals){
      S.addPayment({studentId:st.id, amount:Number(vals.amount)||0, kind:vals.kind, forMonth:vals.forMonth, method:vals.method, date:vals.date, note:vals.note});
      U.toast('اتسجلت الدفعة'); U.navigate();
    }});
  };
  document.getElementById('addNote').onclick = function(){
    var t = document.getElementById('noteText').value.trim();
    if (!t) return;
    S.addNote(st.id, t); U.navigate();
  };
  v.querySelectorAll('[data-delnote]').forEach(function(b){ b.onclick = function(){ S.deleteNote(b.dataset.delnote); U.navigate(); }; });
  document.getElementById('delSt').onclick = function(){
    U.confirmBox('هتحذف ' + st.name + ' وكل دفعاته ونتايجه. متأكد؟', function(){ S.deleteStudent(st.id); location.hash = '#/students'; });
  };
});

/* =====================================================================
   الحصص والجدول
   ===================================================================== */
addRoute(['sessions'], function(){
  U.setTitle('جدول الحصص');
  var g = S.grade();
  var tt = S.timetable(g).slice().sort(function(a,b){ return (a.day-b.day) || a.time.localeCompare(b.time); });
  var html = '<div class="row between" style="margin-bottom:.5rem"><h2 style="margin:0">جدول ' + GN[g] + '</h2>' +
    '<button class="btn sm" id="addSlot">➕ موعد</button></div>';

  if (!tt.length) html += '<div class="card"><p class="muted">مفيش مواعيد. ضيف مواعيد الحصص الأسبوعية.</p></div>';
  var byDay = {};
  tt.forEach(function(x){ byDay[x.day] = byDay[x.day] || []; byDay[x.day].push(x); });
  Object.keys(byDay).sort(function(a,b){ return a-b; }).forEach(function(d){
    html += '<div class="daygroup"><h3>' + S.DAYS[d] + '</h3><div class="list">';
    byDay[d].forEach(function(x){
      html += '<div class="list-item"><div class="avatar">' + esc((x.time||'').slice(0,2)) + '</div>' +
        '<div class="li-main"><div class="li-title">' + esc(x.title || 'حصة') + '</div>' +
        '<div class="li-sub">' + esc(x.time||'') + ' • ' + (x.duration||60) + ' دقيقة</div></div>' +
        '<button class="btn xs soft" data-mk="' + x.id + '">تسجيل حصة</button>' +
        '<button class="btn xs ghost" data-del="' + x.id + '">✕</button></div>';
    });
    html += '</div></div>';
  });

  html += '<h3 style="margin:.9rem 0 .4rem">الحصص المسجلة</h3>';
  var ss = S.sessions(g);
  if (!ss.length) html += '<div class="card"><p class="small muted">مفيش حصص مسجلة.</p></div>';
  else {
    html += '<div class="list">';
    ss.slice(0,20).forEach(function(s){
      var att = S.attendanceFor(s.id);
      html += '<a class="list-item" href="#/session/' + s.id + '"><div class="li-main"><div class="li-title">' + esc(s.title||'حصة') + '</div>' +
        '<div class="li-sub">' + S.fmtDate(s.date) + ' ' + esc(s.time||'') + (att ? ' • الحضور متسجل' : '') + '</div></div></a>';
    });
    html += '</div>';
  }
  html += '<button class="btn block ghost" id="addSession" style="margin: .7rem 0 1rem">➕ حصة مش في الجدول</button>';

  var v = document.getElementById('view');
  v.innerHTML = html;

  document.getElementById('addSlot').onclick = function(){
    U.openForm({title:'موعد أسبوعي', fields:[
      {name:'day', label:'اليوم', type:'select', options:S.DAYS.map(function(d,i){ return {value:i, label:d}; })},
      {name:'time', label:'الساعة', type:'time', value:'16:00'},
      {name:'duration', label:'المدة (دقيقة)', type:'number', value:90, inputmode:'numeric'},
      {name:'title', label:'اسم الحصة (مثال: مجموعة الأحد)'}
    ], onSave:function(vals){
      S.addTimetable({grade:g, day:Number(vals.day), time:vals.time, duration:Number(vals.duration)||60, title:vals.title});
      U.navigate();
    }});
  };
  v.querySelectorAll('[data-mk]').forEach(function(b){
    b.onclick = function(){
      var slot = S.timetable(g).filter(function(x){ return x.id===b.dataset.mk; })[0];
      var se = S.addSession({grade:g, date:S.todayISO(), time:slot.time, title:slot.title, lessonId:slot.lessonId});
      location.hash = '#/session/' + se.id;
    };
  });
  v.querySelectorAll('[data-del]').forEach(function(b){
    b.onclick = function(){ U.confirmBox('تحذف الموعد؟', function(){ S.deleteTimetable(b.dataset.del); U.navigate(); }); };
  });
  document.getElementById('addSession').onclick = function(){
    var lessons = S.allLessons(g);
    U.openForm({title:'حصة جديدة', fields:[
      {name:'date', label:'التاريخ', type:'date', value:S.todayISO()},
      {name:'time', label:'الساعة', type:'time', value:'16:00'},
      {name:'title', label:'اسم الحصة'},
      {name:'lessonId', label:'الدرس', type:'select', options:[{value:'', label:'- بدون -'}].concat(lessons.map(function(x){ return {value:x.lesson.id, label:x.lesson.title}; }))}
    ], onSave:function(vals){
      var se = S.addSession({grade:g, date:vals.date, time:vals.time, title:vals.title, lessonId:vals.lessonId||null});
      location.hash = '#/session/' + se.id;
    }});
  };
});

addRoute(['session', ':id'], function(p){
  var se = S.session(p.id);
  if (!se){ document.getElementById('view').innerHTML = '<div class="card">الحصة مش موجودة.</div>'; return; }
  U.setTitle(se.title || 'حصة');
  var studs = S.students(se.grade);
  var att = S.attendanceFor(se.id);
  var rec = att ? Object.assign({}, att.records) : {};
  var html = '<div class="small muted"><a href="#/sessions">الحصص</a> › ' + S.fmtDate(se.date) + '</div>' +
    '<h2 style="margin:.2rem 0 .5rem">' + esc(se.title||'حصة') + ' - ' + S.fmtDate(se.date) + '</h2>';
  if (!studs.length){
    html += '<div class="card"><p>مفيش طلاب في الصف ده.</p><a class="btn block" href="#/student-new">➕ ضيف طالب</a></div>';
  } else {
    html += '<div class="card tight"><div class="row between"><span class="small muted">عدد الطلاب</span><strong>' + num(studs.length) + '</strong></div></div>';
    html += '<div class="list">';
    studs.forEach(function(st){
      var cur = rec[st.id] || 'present';
      html += '<div class="list-item"><div class="avatar">' + esc(st.name.slice(0,1)) + '</div>' +
        '<div class="li-main"><div class="li-title">' + esc(st.name) + '</div></div>' +
        '<select data-att="' + st.id + '" style="width:105px;padding:.3rem">' +
          ['present','absent','late','excused'].map(function(k){
            var lbl = {present:'حاضر',absent:'غايب',late:'متأخر',excused:'بعذر'}[k];
            return '<option value="' + k + '"' + (cur===k?' selected':'') + '>' + lbl + '</option>';
          }).join('') +
        '</select></div>';
    });
    html += '</div>';
    html += '<button class="btn block" id="saveAtt" style="margin-top:.7rem">احفظ الحضور</button>';
    html += '<button class="btn block ghost" id="collectHere" style="margin-top:.5rem">💰 تحصيل من الحصة</button>';
  }
  html += '<button class="btn danger block" id="delSession" style="margin:1rem 0">حذف الحصة</button>';
  var v = document.getElementById('view');
  v.innerHTML = html;
  var saveBtn = document.getElementById('saveAtt');
  if (saveBtn) saveBtn.onclick = function(){
    var out = {};
    v.querySelectorAll('[data-att]').forEach(function(sel){ out[sel.dataset.att] = sel.value; });
    S.saveAttendance(se.id, out);
    U.toast('اتحفظ الحضور');
  };
  var ch = document.getElementById('collectHere');
  if (ch) ch.onclick = function(){ location.hash = '#/money'; };
  document.getElementById('delSession').onclick = function(){
    U.confirmBox('تحذف الحصة وحضورها؟', function(){ S.deleteSession(se.id); location.hash = '#/sessions'; });
  };
});

/* =====================================================================
   الفلوس
   ===================================================================== */
addRoute(['money'], function(){
  U.setTitle('التحصيل');
  document.querySelectorAll('#tabbar .tab').forEach(function(a){ a.classList.toggle('on', a.dataset.tab==='money'); a.style.color = a.dataset.tab==='money' ? '#0b5f59':'#7b8f8c'; });
  var g = S.grade();
  var studs = S.students(g);
  var collectedMonth = S.totalCollected(g, S.monthISO());
  var outTotal = S.totalOutstanding(g);
  var debtors = studs.filter(function(st){ return S.studentMoney(st).rest > 0; });

  var html = '<div class="row between" style="margin-bottom:.5rem"><h2 style="margin:0">فلوس ' + GN[g] + '</h2>' +
    '<button class="btn sm soft" id="pricesBtn">الأسعار</button></div>';
  html += '<div class="grid2">' +
    '<div class="stat"><div class="num" style="color:#15803d">' + S.money(collectedMonth) + '</div><div class="lbl">اتحصّل الشهر ده</div></div>' +
    '<div class="stat"><div class="num" style="color:#b91c1c">' + S.money(outTotal) + '</div><div class="lbl">متأخرات (' + num(debtors.length) + ' طالب)</div></div>' +
  '</div>';

  html += '<h3 style="margin:.9rem 0 .4rem">المتأخرات</h3>';
  if (!debtors.length) html += '<div class="card"><p class="small muted">مفيش متأخرات. تمام.</p></div>';
  else {
    html += '<div class="list">';
    debtors.forEach(function(st){
      var m = S.studentMoney(st);
      html += '<div class="list-item"><a class="avatar" href="#/student/' + st.id + '">' + esc(st.name.slice(0,1)) + '</a>' +
        '<div class="li-main"><a class="li-title" href="#/student/' + st.id + '">' + esc(st.name) + '</a>' +
        '<div class="li-sub">' + (m.unpaidMonths.length ? 'شهور: ' + m.unpaidMonths.map(function(x){ return S.fmtMonth(x.month); }).join('، ') : 'حساب حصص') + '</div></div>' +
        '<span class="pill bad">' + S.money(m.rest) + '</span>' +
        '<button class="btn xs" data-pay="' + st.id + '">تحصيل</button></div>';
    });
    html += '</div>';
  }

  html += '<h3 style="margin:.9rem 0 .4rem">كل الطلاب</h3><div class="list">';
  studs.forEach(function(st){
    var m = S.studentMoney(st);
    html += '<a class="list-item" href="#/student/' + st.id + '"><div class="li-main"><div class="li-title">' + esc(st.name) + '</div>' +
      '<div class="li-sub">مدفوع ' + S.money(m.paid) + ' من ' + S.money(m.due) + '</div></div>' +
      '<span class="pill ' + (m.rest>0?'bad':'ok') + '">' + (m.rest>0 ? '-' + S.money(m.rest) : 'مظبوط') + '</span></a>';
  });
  if (!studs.length) html += '<div class="card"><p class="small muted">مفيش طلاب.</p></div>';
  html += '</div>';

  html += '<div class="grid2" style="margin-top:.8rem">' +
    '<button class="btn ghost" id="csvBtn">⬇️ تصدير CSV</button>' +
    '<button class="btn ghost" id="printReport">🖨️ تقرير المتأخرات</button></div>';

  var v = document.getElementById('view');
  v.innerHTML = html;

  v.querySelectorAll('[data-pay]').forEach(function(b){
    b.onclick = function(){
      var st = S.student(b.dataset.pay);
      U.openForm({title:'تحصيل - ' + st.name, fields:[
        {name:'amount', label:'المبلغ', type:'number', inputmode:'numeric', value: st.plan==='monthly' ? (st.fee||S.monthlyFor(st.grade)) : (st.fee||S.priceFor(st.grade))},
        {name:'kind', label:'النوع', type:'select', options:[{value:'month',label:'شهري'},{value:'lesson',label:'حصة'},{value:'other',label:'حاجة تانية'}]},
        {name:'forMonth', label:'عن شهر', type:'month', value:S.monthISO()},
        {name:'method', label:'طريقة الدفع', type:'select', options:[{value:'cash',label:'كاش'},{value:'instapay',label:'إنستاباي'},{value:'wallet',label:'محفظة'}]},
        {name:'date', label:'التاريخ', type:'date', value:S.todayISO()}
      ], onSave:function(vals){
        S.addPayment({studentId:st.id, amount:Number(vals.amount)||0, kind:vals.kind, forMonth:vals.forMonth, method:vals.method, date:vals.date});
        U.toast('اتسجلت الدفعة'); U.navigate();
      }});
    };
  });
  document.getElementById('pricesBtn').onclick = function(){ location.hash = '#/settings'; };
  document.getElementById('csvBtn').onclick = function(){
    var rows = [['الاسم','طريقة الدفع','المستحق','المدفوع','المتبقي','شهور ناقصة']];
    studs.forEach(function(st){
      var m = S.studentMoney(st);
      rows.push([st.name, st.plan==='monthly'?'شهري':'بالحصة', m.due, m.paid, m.rest, m.unpaidMonths.map(function(x){ return x.month; }).join(' ')]);
    });
    U.download('التحصيل-' + S.todayISO() + '.csv', '\ufeff' + S.exportCSV(rows), 'text/csv;charset=utf-8');
  };
  document.getElementById('printReport').onclick = function(){
    var rows = debtors.map(function(st){
      var m = S.studentMoney(st);
      return '<tr><td>' + esc(st.name) + '</td><td>' + esc(st.phone||'') + '</td><td>' + S.money(m.rest) + '</td><td>' + (m.unpaidMonths.map(function(x){ return S.fmtMonth(x.month); }).join('، ') || '-') + '</td></tr>';
    }).join('');
    Print.custom('تقرير المتأخرات - ' + GN[g],
      '<table style="width:100%;border-collapse:collapse;font-size:11pt"><thead><tr style="background:#eee">' +
      '<th style="border:1px solid #999;padding:4px">الطالب</th><th style="border:1px solid #999;padding:4px">التليفون</th>' +
      '<th style="border:1px solid #999;padding:4px">المتبقي</th><th style="border:1px solid #999;padding:4px">شهور ناقصة</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="4" style="text-align:center;padding:8px">مفيش متأخرات</td></tr>') + '</tbody></table>');
  };
});

/* =====================================================================
   المكتبة
   ===================================================================== */
addRoute(['library'], function(){
  U.setTitle('مكتبتي');
  var g = S.grade();
  var files = S.library(g);
  var used = files.reduce(function(a,f){ return a + (f.size||0); }, 0);
  var html = '<h2 style="margin:0 0 .2rem">مكتبتي - ' + GN[g] + '</h2>' +
    '<p class="small muted">ارفع كتبك وملفاتك (PDF أو صور). بتتخزن على جهازك بس ومش بتترفع على أي سيرفر.</p>';

  html += '<div class="card"><input type="file" id="fileInput" accept="application/pdf,image/*" multiple style="display:none">' +
    '<button class="btn block" id="pickFile">📤 ارفع كتاب أو صور</button>' +
    '<div class="small muted" style="margin-top:.4rem">المستخدم: ' + S.fmtSize(used) + ' في ' + num(files.length) + ' ملف</div></div>';

  html += '<div id="libStatus"></div>';

  if (!files.length){
    html += '<div class="card"><p class="small muted">مفيش ملفات. ارفع كتاب الصف ده وبعدها أقدر أقسّمه لدروس وأربط صفحاته بالمنهج.</p></div>';
  } else {
    html += '<div class="list">';
    files.forEach(function(f){
      html += '<div class="list-item"><div class="avatar">' + (f.type && f.type.indexOf('pdf')!==-1 ? '📕' : '🖼️') + '</div>' +
        '<div class="li-main"><div class="li-title" style="font-size:.88rem">' + esc(f.name) + '</div>' +
        '<div class="li-sub">' + S.fmtSize(f.size) + (f.pages ? ' • ' + num(f.pages) + ' صفحة' : '') + ((f.sections||[]).length ? ' • ' + num(f.sections.length) + ' قسم' : '') + '</div></div>' +
        '<button class="btn xs soft" data-open="' + f.id + '">فتح</button>' +
        '<button class="btn xs ghost" data-split="' + f.id + '">تقسيم</button>' +
        '<button class="btn xs danger" data-del="' + f.id + '">✕</button></div>';
    });
    html += '</div>';
  }
  var v = document.getElementById('view');
  v.innerHTML = html;

  document.getElementById('pickFile').onclick = function(){ document.getElementById('fileInput').click(); };
  document.getElementById('fileInput').onchange = function(e){
    var fs = Array.prototype.slice.call(e.target.files || []);
    if (!fs.length) return;
    var status = document.getElementById('libStatus');
    var chain = Promise.resolve();
    fs.forEach(function(file){
      chain = chain.then(function(){
        status.innerHTML = '<div class="card tight"><div class="small">بيتحفظ: ' + esc(file.name) + '…</div></div>';
        var rec = {id:S.uid('file'), grade:g, name:file.name, type:file.type || (file.name.endsWith('.pdf')?'application/pdf':'image/*'), size:file.size, addedAt:new Date().toISOString(), pages:0, sections:[]};
        return S.idbPut({id:rec.id, blob:file, type:rec.type, name:rec.name}).then(function(){
          S.addLibraryFile(rec);
          status.innerHTML = '<div class="card tight"><div class="small">بيتحلل: ' + esc(file.name) + '…</div></div>';
          if (rec.type.indexOf('pdf') === -1) return null;
          return PdfBox.analyze(file, function(msg){ status.innerHTML = '<div class="card tight"><div class="small">' + esc(file.name) + ' - ' + esc(msg) + '</div></div>'; })
            .then(function(res){
              S.updateLibraryFile(rec.id, {pages:res.pages, sections:res.sections, method:res.method});
              return res;
            }).catch(function(){ return null; });
        });
      });
    });
    chain.then(function(){
      status.innerHTML = '';
      U.navigate();
      U.toast('اتحفظ');
    }).catch(function(err){
      status.innerHTML = '<div class="card"><div class="small" style="color:#b91c1c">مقدرتش أحفظ الملف: مساحة الجهاز يمكن مليانة. جرّب ملف أصغر أو احذف ملف قديم.</div></div>';
    });
  };

  v.querySelectorAll('[data-open]').forEach(function(b){ b.onclick = function(){ PdfBox.openViewer({fileId:b.dataset.open, page:1}); }; });
  v.querySelectorAll('[data-del]').forEach(function(b){
    b.onclick = function(){ U.confirmBox('تحذف الملف من الجهاز؟', function(){ S.deleteLibraryFile(b.dataset.del).then(function(){ U.navigate(); }); }); };
  });
  v.querySelectorAll('[data-split]').forEach(function(b){ b.onclick = function(){ openSplit(b.dataset.split); }; });
});

function openSplit(fileId){
  var f = S.library().filter(function(x){ return x.id === fileId; })[0];
  if (!f) return;
  var g = S.grade();
  var sections = (f.sections || []).slice();
  var m = U.openModal('<div class="modal-head"><h3>تقسيم: ' + esc(f.name) + '</h3>' +
    '<button class="icon-btn" data-close style="background:#eef3f2;color:#12211f">✕</button></div>' +
    '<div id="splitBody"></div>');
  document.querySelectorAll('[data-close]').forEach(function(b){ b.onclick = U.closeModal; });
  function draw(){
    var body = document.getElementById('splitBody');
    var html = '';
    if (!sections.length){
      html += '<p class="small muted">مقدرتش أطلع فهرس واضح من الملف ده. اكتب الأقسام بنفسك: اسم القسم وأول صفحة فيه.</p>';
    } else {
      html += '<p class="small">لقت ' + num(sections.length) + ' قسم في الكتاب. راجعهم وعدّل اللي تحبه، وبعدها اربطهم بدروس المنهج.</p>';
      html += '<div class="list" style="margin-bottom:.5rem">';
      sections.forEach(function(s, i){
        html += '<div class="list-item"><div class="li-main"><div class="li-title" style="font-size:.85rem">' + esc(s.title) + '</div>' +
          '<div class="li-sub">صفحة ' + s.from + (s.to ? ' إلى ' + s.to : '') + '</div></div>' +
          '<button class="btn xs ghost" data-delsec="' + i + '">✕</button></div>';
      });
      html += '</div>';
    }
    html += '<div class="row" style="margin:.4rem 0"><input type="text" id="secTitle" placeholder="اسم القسم"><input type="number" id="secPage" placeholder="صفحة" style="width:90px"><button class="btn sm" id="addSec">ضيف</button></div>';
    html += '<button class="btn block" id="applyCur" ' + (sections.length?'':'disabled') + '>استخدم الأقسام دي كدروس في المنهج</button>';
    html += '<p class="small muted" style="margin-top:.4rem">ده بيضيف الدروس لصف ' + GN[g] + ' مع أرقام صفحاتها من الكتاب، والشرح والتمارين بتاعتنا.</p>';
    body.innerHTML = html;
    body.querySelectorAll('[data-delsec]').forEach(function(b){
      b.onclick = function(){ sections.splice(Number(b.dataset.delsec),1); draw(); };
    });
    body.querySelector('#addSec').onclick = function(){
      var t = body.querySelector('#secTitle').value.trim(), p = Number(body.querySelector('#secPage').value)||1;
      if (!t) return;
      sections.push({title:t, from:p, to:null});
      sections.sort(function(a,b){ return a.from-b.from; });
      for (var i=0;i<sections.length;i++) sections[i].to = (i<sections.length-1) ? Math.max(sections[i].from, sections[i+1].from-1) : (f.pages||null);
      draw();
    };
    body.querySelector('#applyCur').onclick = function(){
      var units = S.curriculum(g);
      var unit = {id:'bu' + g + '-' + Date.now().toString(36), title:'من كتاب: ' + f.name.replace(/\.pdf$/i,'').slice(0,40), term:1, summary:[], lessons:[]};
      sections.forEach(function(s, i){
        unit.lessons.push({id:'bl' + g + '-' + i + '-' + Date.now().toString(36), title:s.title, idea:'', example:null, questions:[], fileId:f.id, page:s.from});
      });
      units.push(unit);
      S.setCurriculum(g, units);
      S.updateLibraryFile(f.id, {sections:sections});
      U.closeModal(); U.toast('اتضافت ' + num(sections.length) + ' درس للمنهج');
      location.hash = '#/curriculum';
    };
  }
  draw();
}

/* =====================================================================
   الإعدادات
   ===================================================================== */
addRoute(['settings'], function(){
  U.setTitle('الإعدادات');
  var s = S.settings();
  var html = '<h2 style="margin:0 0 .6rem">الإعدادات</h2>';
  var g0 = S.grade();
  var nStuds = S.students(g0).length, nSess = S.sessions(g0).length, nFiles = S.library().length;
  var nPays = S.students(g0).reduce(function(n, st){ return n + S.paymentsOf(st.id).length; }, 0);
  html += '<div class="card" style="border:2px solid #b91c1c"><h3 style="margin-top:0">⚠️ نسخة احتياطية — اقرا ده الأول</h3>' +
    '<p class="small"><strong>بياناتك كلها على الموبايل ده بس. مفيش سيرفر ولا مزامنة.</strong> لو الموبايل ضاع أو اتكسر أو اتعمل له ريستور، كل حاجة تروح معاه إلا لو معاك نسخة احتياطية.</p>' +
    '<p class="small muted">النسخة الاحتياطية فيها: الطلاب وبياناتهم، الحضور، درجات الامتحانات، الفلوس والمدفوعات، المواعيد، إعداداتك، وكمان أسماء كتبك في المكتبة وأرقام الصفحات اللي ربطتها بكل درس.<br>' +
    '<strong>مش فيها ملفات الكتب نفسها (PDF أو صور)</strong> — الملفات بتفضل على جهازك، فخلي معاك أصلها في مكان تاني (درايف أو كمبيوتر).</p>' +
    '<p class="small muted">عندك دلوقتي: ' + num(nStuds) + ' طالب، ' + num(nSess) + ' حصة، ' + num(nPays) + ' دفعة، ' + num(nFiles) + ' ملف في المكتبة (بدون الملفات).</p>' +
    '<button class="btn block" id="exportBtn">⬇️ نزّل نسخة احتياطية الآن (JSON)</button>' +
    '<input type="file" id="importFile" accept="application/json,.json" style="display:none">' +
    '<button class="btn block ghost" id="importBtn" style="margin-top:.4rem">⬆️ استرجع من نسخة</button>' +
    '<button class="btn block ghost" id="installBtn" style="margin-top:.4rem">📲 ثبّت البرنامج على الشاشة الرئيسية</button></div>';
  html += '<div class="card"><h3>بياناتك</h3>' +
    '<label class="field"><span>اسم المدرّس</span><input id="tName" type="text" value="' + esc(s.teacherName) + '"></label>' +
    '<label class="field"><span>المدرسة / السنتر</span><input id="tSchool" type="text" value="' + esc(s.school) + '"></label>' +
    '<label class="field"><span>التليفون</span><input id="tPhone" type="tel" value="' + esc(s.phone) + '"></label>' +
    '<button class="btn block" id="saveS">حفظ</button></div>';

  html += '<div class="card"><h3>الأسعار</h3><table style="width:100%;font-size:.9rem"><thead><tr><th>الصف</th><th>الحصة</th><th>الشهر</th></tr></thead><tbody>';
  [1,2,3,4,5,6].forEach(function(g){
    html += '<tr><td>' + GN[g].split(' ')[0] + '</td>' +
      '<td><input type="number" data-p="' + g + '" value="' + (s.prices[g]||0) + '" style="width:80px;padding:.3rem"></td>' +
      '<td><input type="number" data-m="' + g + '" value="' + (s.monthlyPrices[g]||0) + '" style="width:80px;padding:.3rem"></td></tr>';
  });
  html += '</tbody></table><button class="btn block" id="savePrices" style="margin-top:.6rem">حفظ الأسعار</button></div>';

  html += '<div class="card"><h3>شكل الأرقام</h3>' +
    '<p class="small muted">الكتب المصرية بتستخدم الأرقام العربية (٠١٢٣). لو تحب تظهر 0123 اختار اللاتينية.</p>' +
    '<div class="row"><button class="btn grow ' + (S.digitMode()==='ar' ? '' : 'ghost') + '" id="digAr">٠١٢٣ عربية</button>' +
    '<button class="btn grow ' + (S.digitMode()==='en' ? '' : 'ghost') + '" id="digEn">0123 لاتينية</button></div></div>';

  html += '<div class="card"><h3>عن البرنامج</h3><p class="small muted">منهج الرياضيات للمرحلة الابتدائية (1-6) مبني على مقرر وزارة التربية والتعليم. الشرح والتمارين والحلول مكتوبة للبرنامج. كتبك وملفاتك بتتخزن على جهازك في «مكتبتي» ومش بتترفع على أي مكان.</p></div>';

  var v = document.getElementById('view');
  v.innerHTML = html;

  document.getElementById('saveS').onclick = function(){
    S.settings().teacherName = document.getElementById('tName').value.trim();
    S.settings().school = document.getElementById('tSchool').value.trim();
    S.settings().phone = document.getElementById('tPhone').value.trim();
    S.save(); U.refreshGradeUI(); U.toast('اتحفظ');
  };
  document.getElementById('savePrices').onclick = function(){
    v.querySelectorAll('[data-p]').forEach(function(inp){ S.settings().prices[inp.dataset.p] = Number(inp.value)||0; });
    v.querySelectorAll('[data-m]').forEach(function(inp){ S.settings().monthlyPrices[inp.dataset.m] = Number(inp.value)||0; });
    S.save(); U.toast('اتحفظت الأسعار');
  };
  document.getElementById('digAr').onclick = function(){ S.settings().digits='ar'; S.save(); location.reload(); };
  document.getElementById('digEn').onclick = function(){ S.settings().digits='en'; S.save(); location.reload(); };
  document.getElementById('exportBtn').onclick = function(){
    U.download('نسخة-الرياضيات-' + S.todayISO() + '.json', S.exportJSON());
    U.toast('اتنزلت النسخة — من غير ملفات المكتبة');
  };
  document.getElementById('importBtn').onclick = function(){ document.getElementById('importFile').click(); };
  document.getElementById('importFile').onchange = function(e){
    var file = e.target.files[0]; if (!file) return;
    var fr = new FileReader();
    fr.onload = function(){
      try { S.importJSON(fr.result); U.toast('اتسترجع'); location.hash = '#/home'; U.refreshGradeUI(); }
      catch(err){ U.toast('الملف مش صالح'); }
    };
    fr.readAsText(file);
  };
  document.getElementById('installBtn').onclick = function(){
    U.openModal('<div class="modal-head"><h3>التثبيت على الموبايل</h3><button class="icon-btn" data-close style="background:#eef3f2;color:#12211f">✕</button></div>' +
      '<ol class="steps"><li>افتح البرنامج في Chrome على الموبايل.</li><li>دوس على النقط الثلاثة فوق (⋮).</li>' +
      '<li>اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</li>' +
      '<li>هتلاقي أيقونة البرنامج على الشاشة، ويفتح من غير نت بعد أول مرة.</li></ol>');
    document.querySelectorAll('[data-close]').forEach(function(b){ b.onclick = U.closeModal; });
  };
});
})();
