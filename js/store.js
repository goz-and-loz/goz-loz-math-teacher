/* store.js - التخزين المحلي والبيانات */
(function(){
'use strict';

var KEY = 'mt_data_v1';
var DB_NAME = 'mt_files';
var DB_STORE = 'files';

var DEFAULT = {
  version: 1,
  settings: {
    teacherName: '',
    school: '',
    phone: '',
    currency: 'ج.م',
    prices: {1:100, 2:100, 3:120, 4:120, 5:150, 6:150},
    monthlyPrices: {1:400, 2:400, 3:500, 4:500, 5:600, 6:600},
    currentGrade: 1,
    digits: 'ar'
  },
  students: [],
  timetable: [],   // {id,grade,day,time,duration,title,lessonId}
  sessions: [],    // {id,grade,date,time,title,lessonId,notes}
  attendance: [],  // {id,sessionId,date,grade,records:{studentId:'present'|'absent'|'late'|'excused'}}
  payments: [],    // {id,studentId,amount,date,method,kind,forMonth,note}
  exams: [],       // {id,grade,title,kind,term,questions:[],createdAt}
  results: [],     // {id,examId,studentId,score,total,date,note}
  notes: [],       // {id,studentId,date,text}
  curriculum: {},  // {grade:[units]}  (نسخة معدّلة على منهج البرنامج)
  lessonProgress: {}, // {lessonId: 'done'}
  library: []      // {id,grade,name,type,size,addedAt,pages,sections:[{title,from,to}]}
};

var state = null;

function uid(prefix){
  return (prefix||'id') + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
}
function clone(o){ return JSON.parse(JSON.stringify(o)); }

function load(){
  if (state) return state;
  var raw = null;
  try { raw = localStorage.getItem(KEY); } catch(e){ raw = null; }
  var data = null;
  if (raw) { try { data = JSON.parse(raw); } catch(e){ data = null; } }
  state = mergeDefaults(data || {});
  return state;
}
function mergeDefaults(data){
  var out = clone(DEFAULT);
  Object.keys(data || {}).forEach(function(k){
    if (k === 'settings') { Object.assign(out.settings, data.settings || {}); }
    else if (Array.isArray(out[k]) || Array.isArray(data[k])) { out[k] = Array.isArray(data[k]) ? data[k] : out[k]; }
    else if (typeof data[k] === 'object' && data[k]) { out[k] = Object.assign({}, out[k], data[k]); }
    else if (data[k] !== undefined) { out[k] = data[k]; }
  });
  if (!out.settings.prices) out.settings.prices = clone(DEFAULT.settings.prices);
  if (!out.settings.monthlyPrices) out.settings.monthlyPrices = clone(DEFAULT.settings.monthlyPrices);
  return out;
}
function save(){
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch(e){
    // مساحة ممتلئة
    if (window.UI && UI.toast) UI.toast('مساحة التخزين اتملت - اعمل نسخة احتياطية واحذف ملفات من المكتبة');
    return false;
  }
}
function reset(){
  state = clone(DEFAULT); save();
}

/* ===== إعدادات ===== */
function settings(){ return load().settings; }
function grade(){ return load().settings.currentGrade || 1; }
function setGrade(g){ load().settings.currentGrade = Number(g)||1; save(); }
function priceFor(g){ var s = settings(); return Number(s.prices[g] || 0); }
function monthlyFor(g){ var s = settings(); return Number(s.monthlyPrices[g] || 0); }

/* ===== طلاب ===== */
function students(g){
  var all = load().students;
  return (g ? all.filter(function(s){ return Number(s.grade) === Number(g); }) : all)
    .slice().sort(function(a,b){ return a.name.localeCompare(b.name,'ar'); });
}
function student(id){ return load().students.find(function(s){ return s.id === id; }); }
function addStudent(data){
  var s = Object.assign({id:uid('st'), name:'', grade:grade(), phone:'', guardian:'', level:'', notes:'', active:true, plan:'monthly', fee:null, joined: todayISO(), createdAt:new Date().toISOString()}, data);
  load().students.push(s); save(); return s;
}
function updateStudent(id, patch){
  var s = student(id); if (!s) return null;
  Object.assign(s, patch); save(); return s;
}
function deleteStudent(id){
  var d = load();
  d.students = d.students.filter(function(s){ return s.id !== id; });
  d.payments = d.payments.filter(function(p){ return p.studentId !== id; });
  d.results = d.results.filter(function(r){ return r.studentId !== id; });
  d.notes = d.notes.filter(function(n){ return n.studentId !== id; });
  d.attendance.forEach(function(a){ if (a.records) delete a.records[id]; });
  save();
}

/* ===== الجدول الأسبوعي ===== */
var DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function timetable(g){ var t = load().timetable; return g ? t.filter(function(x){ return Number(x.grade)===Number(g); }) : t; }
function addTimetable(data){ var x = Object.assign({id:uid('tt'), grade:grade(), day:0, time:'16:00', duration:90, title:'', lessonId:null}, data); load().timetable.push(x); save(); return x; }
function updateTimetable(id, patch){ var x = load().timetable.find(function(y){ return y.id===id; }); if (x){ Object.assign(x,patch); save(); } return x; }
function deleteTimetable(id){ var d=load(); d.timetable = d.timetable.filter(function(x){ return x.id!==id; }); save(); }

/* ===== الحصص والحضور ===== */
function sessions(g){ var a = load().sessions; return (g? a.filter(function(x){ return Number(x.grade)===Number(g); }) : a).slice().sort(function(x,y){ return (y.date+y.time).localeCompare(x.date+x.time); }); }
function session(id){ return load().sessions.find(function(s){ return s.id===id; }); }
function addSession(data){ var s = Object.assign({id:uid('se'), grade:grade(), date: todayISO(), time:'16:00', title:'', lessonId:null, notes:''}, data); load().sessions.push(s); save(); return s; }
function updateSession(id, patch){ var s = session(id); if (s){ Object.assign(s,patch); save(); } return s; }
function deleteSession(id){ var d=load(); d.sessions = d.sessions.filter(function(s){ return s.id!==id; }); d.attendance = d.attendance.filter(function(a){ return a.sessionId!==id; }); save(); }
function attendanceFor(sessionId){ return load().attendance.find(function(a){ return a.sessionId===sessionId; }); }
function saveAttendance(sessionId, records){
  var d = load(); var a = d.attendance.find(function(x){ return x.sessionId===sessionId; });
  var se = session(sessionId);
  if (!a){ a = {id:uid('at'), sessionId:sessionId, date: se? se.date : todayISO(), grade: se? se.grade : grade(), records:{}}; d.attendance.push(a); }
  a.records = records; save(); return a;
}
function attendanceOfStudent(studentId){
  return load().attendance.filter(function(a){ return a.records && a.records[studentId]; })
    .map(function(a){ return {date:a.date, status:a.records[studentId], sessionId:a.sessionId, grade:a.grade}; })
    .sort(function(x,y){ return y.date.localeCompare(x.date); });
}

/* ===== الفلوس ===== */
function paymentsOf(studentId){ return load().payments.filter(function(p){ return p.studentId===studentId; }).sort(function(a,b){ return b.date.localeCompare(a.date); }); }
function addPayment(data){
  var p = Object.assign({id:uid('pay'), studentId:null, amount:0, date: todayISO(), method:'cash', kind:'month', forMonth: monthISO(), note:''}, data);
  p.amount = Number(p.amount)||0;
  load().payments.push(p); save(); return p;
}
function deletePayment(id){ var d=load(); d.payments = d.payments.filter(function(p){ return p.id!==id; }); save(); }

function monthsBetween(fromISO, toISO){
  var out = [];
  if (!fromISO) return out;
  var f = new Date(fromISO + 'T00:00:00'), t = new Date((toISO||todayISO()) + 'T00:00:00');
  if (isNaN(f) || isNaN(t)) return out;
  var y = f.getFullYear(), m = f.getMonth();
  while (y < t.getFullYear() || (y === t.getFullYear() && m <= t.getMonth())){
    out.push(y + '-' + String(m+1).padStart(2,'0'));
    m++; if (m > 11){ m = 0; y++; }
    if (out.length > 60) break;
  }
  return out;
}
/* حساب حالة الطالب المالية */
function studentMoney(st){
  var s = settings();
  var paid = paymentsOf(st.id).reduce(function(a,p){ return a + (Number(p.amount)||0); }, 0);
  var due = 0, unpaidMonths = [], expected = 0;
  if (st.plan === 'monthly'){
    var fee = Number(st.fee || s.monthlyPrices[st.grade] || 0);
    var months = monthsBetween(st.joined || todayISO(), todayISO());
    months.forEach(function(m){
      var got = paymentsOf(st.id).filter(function(p){ return p.kind==='month' && p.forMonth===m; })
        .reduce(function(a,p){ return a + (Number(p.amount)||0); }, 0);
      if (got < fee) unpaidMonths.push({month:m, rest: fee-got});
      due += fee;
    });
  } else {
    var price = Number(st.fee || s.prices[st.grade] || 0);
    var att = attendanceOfStudent(st.id).filter(function(a){ return a.status==='present' || a.status==='late'; });
    due = att.length * price;
    expected = price;
  }
  return {due:due, paid:paid, rest: due - paid, unpaidMonths:unpaidMonths, expected:expected, price: Number(st.fee || s.prices[st.grade] || 0), monthly: Number(st.fee || s.monthlyPrices[st.grade] || 0)};
}
function totalOutstanding(g){
  return students(g).reduce(function(a,st){ var m = studentMoney(st); return a + Math.max(0, m.rest); }, 0);
}
function totalCollected(g, month){
  return load().payments.filter(function(p){
    var st = student(p.studentId);
    if (!st) return false;
    if (g && Number(st.grade) !== Number(g)) return false;
    if (month && p.date.slice(0,7) !== month) return false;
    return true;
  }).reduce(function(a,p){ return a + (Number(p.amount)||0); }, 0);
}

/* ===== الامتحانات والنتائج ===== */
function exams(g){ var a = load().exams; return (g? a.filter(function(x){ return Number(x.grade)===Number(g); }) : a); }
function exam(id){ return load().exams.find(function(e){ return e.id===id; }); }
function addExam(data){ var e = Object.assign({id:uid('ex'), grade:grade(), title:'', kind:'custom', term:1, questions:[], createdAt:new Date().toISOString()}, data); load().exams.push(e); save(); return e; }
function updateExam(id, patch){ var e = exam(id); if (e){ Object.assign(e, patch); save(); } return e; }
function deleteExam(id){ var d=load(); d.exams = d.exams.filter(function(e){ return e.id!==id; }); d.results = d.results.filter(function(r){ return r.examId!==id; }); save(); }
function examTotal(e){ return (e.questions||[]).reduce(function(a,q){ return a + (Number(q.marks)||1); }, 0); }
function resultsOf(examId){ return load().results.filter(function(r){ return r.examId===examId; }); }
function addResult(data){ var r = Object.assign({id:uid('rs'), examId:null, studentId:null, score:0, total:0, date: todayISO(), note:''}, data); load().results.push(r); save(); return r; }
function deleteResult(id){ var d=load(); d.results = d.results.filter(function(r){ return r.id!==id; }); save(); }
function resultsOfStudent(studentId){ return load().results.filter(function(r){ return r.studentId===studentId; }).sort(function(a,b){ return b.date.localeCompare(a.date); }); }

/* ===== ملاحظات ===== */
function notesOf(studentId){ return load().notes.filter(function(n){ return n.studentId===studentId; }).sort(function(a,b){ return b.date.localeCompare(a.date); }); }
function addNote(studentId, text, date){ var n = {id:uid('nt'), studentId:studentId, text:text, date: date||todayISO()}; load().notes.push(n); save(); return n; }
function deleteNote(id){ var d=load(); d.notes = d.notes.filter(function(n){ return n.id!==id; }); save(); }

/* ===== المنهج ===== */
function curriculum(g){
  var d = load();
  if (d.curriculum && d.curriculum[g]) return d.curriculum[g];
  var base = (window.CURRICULUM && window.CURRICULUM[g]) ? window.CURRICULUM[g] : null;
  return base ? base.units : [];
}
function isCustomCurriculum(g){ return !!(load().curriculum && load().curriculum[g]); }
function setCurriculum(g, units){
  var d = load();
  if (!d.curriculum) d.curriculum = {};
  d.curriculum[g] = units; save();
}
function resetCurriculum(g){
  var d = load();
  if (d.curriculum) delete d.curriculum[g];
  save();
}
function allLessons(g){
  var out = [];
  curriculum(g).forEach(function(u){
    (u.lessons||[]).forEach(function(l){ out.push({unit:u, lesson:l}); });
  });
  return out;
}
function findLesson(g, lessonId){
  var hit = null;
  curriculum(g).forEach(function(u){ (u.lessons||[]).forEach(function(l){ if (l.id === lessonId) hit = {unit:u, lesson:l}; }); });
  return hit;
}
function toggleLessonDone(lessonId){
  var d = load();
  if (!d.lessonProgress) d.lessonProgress = {};
  if (d.lessonProgress[lessonId]) delete d.lessonProgress[lessonId]; else d.lessonProgress[lessonId] = true;
  save(); return !!d.lessonProgress[lessonId];
}
function lessonDone(lessonId){ return !!(load().lessonProgress && load().lessonProgress[lessonId]); }

/* ===== مكتبة الملفات (IndexedDB) ===== */
function idb(){
  return new Promise(function(res, rej){
    if (!window.indexedDB) return rej(new Error('no idb'));
    var req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = function(){ var db = req.result; if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE, {keyPath:'id'}); };
    req.onsuccess = function(){ res(req.result); };
    req.onerror = function(){ rej(req.error); };
  });
}
function idbPut(rec){
  return idb().then(function(db){
    return new Promise(function(res, rej){
      var tx = db.transaction(DB_STORE,'readwrite'); tx.objectStore(DB_STORE).put(rec);
      tx.oncomplete = function(){ res(true); }; tx.onerror = function(){ rej(tx.error); };
    });
  });
}
function idbGet(id){
  return idb().then(function(db){
    return new Promise(function(res, rej){
      var tx = db.transaction(DB_STORE,'readonly'); var r = tx.objectStore(DB_STORE).get(id);
      r.onsuccess = function(){ res(r.result || null); }; r.onerror = function(){ rej(r.error); };
    });
  });
}
function idbDelete(id){
  return idb().then(function(db){
    return new Promise(function(res, rej){
      var tx = db.transaction(DB_STORE,'readwrite'); tx.objectStore(DB_STORE).delete(id);
      tx.oncomplete = function(){ res(true); }; tx.onerror = function(){ rej(tx.error); };
    });
  });
}
function idbAll(){
  return idb().then(function(db){
    return new Promise(function(res, rej){
      var tx = db.transaction(DB_STORE,'readonly'); var r = tx.objectStore(DB_STORE).getAll();
      r.onsuccess = function(){ res(r.result || []); }; r.onerror = function(){ rej(r.error); };
    });
  });
}
function library(g){ var a = load().library || []; return g ? a.filter(function(f){ return Number(f.grade)===Number(g); }) : a; }
function addLibraryFile(rec){ var d = load(); if (!d.library) d.library = []; d.library.push(rec); save(); return rec; }
function updateLibraryFile(id, patch){ var f = (load().library||[]).find(function(x){ return x.id===id; }); if (f){ Object.assign(f, patch); save(); } return f; }
function deleteLibraryFile(id){
  var d = load(); d.library = (d.library||[]).filter(function(f){ return f.id!==id; }); save();
  return idbDelete(id).catch(function(){});
}
function storageEstimate(){
  if (navigator.storage && navigator.storage.estimate) return navigator.storage.estimate();
  return Promise.resolve({usage:0, quota:0});
}


/* ===== نصوص وأرقام ===== */
var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
function digitMode(){
  try { return (load().settings.digits === 'en') ? 'en' : 'ar'; } catch(e){ return 'ar'; }
}
function arDigits(v){
  var str = String(v==null?'':v);
  if (digitMode() === 'en') return str.replace(/[٠-٩]/g, function(d){ return String(AR_DIGITS.indexOf(d)); });
  return str.replace(/[0-9]/g, function(d){ return AR_DIGITS.charAt(Number(d)); });
}
function num(n){
  var v = Number(n);
  if (isNaN(v)) v = 0;
  return arDigits(v);
}
function escHtml(s){
  return String(s==null?'':s).replace(/[&<>"']/g, function(c){
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];
  });
}
/* عزل الرياضيات: كل رقم أو معادلة داخل bdi عشان الترتيب ما يتلخبطش */
var TOK = '(?:[٠-٩0-9]+(?:[.,][٠-٩0-9]+)?|[٠-٩0-9]?[سصنعب]|[؟])';
var OP = '[+\\-−×÷*/=<>≤≥٪%،]';
var EXPR_SRC = TOK + '(?:\\s*' + OP + '\\s*' + TOK + ')+';
var NUM_SRC = '[٠-٩0-9]+(?:[.,][٠-٩0-9]+)?';
var COMBINED = new RegExp('(' + EXPR_SRC + ')|(' + NUM_SRC + ')', 'g');
function fmt(text){
  var s = escHtml(arDigits(text));
  return s.split(/(<[^>]*>)/).map(function(part){
    if (part.charAt(0) === '<') return part;
    return part.replace(COMBINED, function(m){ return '<bdi class="m" dir="ltr" style="direction:ltr;unicode-bidi:isolate-override;display:inline-block;white-space:nowrap">' + m + '</bdi>'; });
  }).join('');
}

/* ===== أدوات ===== */
function todayISO(){
  var d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
}
function monthISO(){ return todayISO().slice(0,7); }
function fmtDate(iso){
  if (!iso) return '';
  var p = String(iso).split('-');
  if (p.length < 3) return arDigits(iso);
  return arDigits(p[2] + '/' + p[1] + '/' + p[0]);
}
function fmtMonth(m){
  if (!m) return '';
  var names = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var p = m.split('-');
  return names[Number(p[1])-1] + ' ' + arDigits(p[0]);
}
function money(n){
  var v = Number(n)||0;
  var t = (Math.round(v*100)/100).toString();
  return arDigits(t) + ' ' + settings().currency;
}
function fmtSize(b){
  if (!b) return '٠';
  if (b < 1024) return arDigits(b) + ' بايت';
  if (b < 1048576) return arDigits((b/1024).toFixed(0)) + ' ك.ب';
  if (b < 1073741824) return arDigits((b/1048576).toFixed(1)) + ' م.ب';
  return arDigits((b/1073741824).toFixed(2)) + ' ج.ب';
}

/* ===== نسخ احتياطي ===== */
function exportJSON(){
  var d = clone(load());
  return JSON.stringify({app:'math-teacher', version:1, exportedAt:new Date().toISOString(), data:d}, null, 1);
}
function importJSON(text){
  var obj = JSON.parse(text);
  var data = obj && obj.data ? obj.data : obj;
  if (!data || !data.settings) throw new Error('ملف غير صالح');
  state = mergeDefaults(data); save(); return true;
}
function exportCSV(rows){
  return rows.map(function(r){
    return r.map(function(c){
      var s = (c === null || c === undefined) ? '' : String(c);
      return '"' + s.replace(/"/g,'""') + '"';
    }).join(',');
  }).join('\r\n');
}

window.Store = {
  load:load, save:save, reset:reset, uid:uid,
  settings:settings, grade:grade, setGrade:setGrade, priceFor:priceFor, monthlyFor:monthlyFor,
  students:students, student:student, addStudent:addStudent, updateStudent:updateStudent, deleteStudent:deleteStudent,
  DAYS:DAYS, timetable:timetable, addTimetable:addTimetable, updateTimetable:updateTimetable, deleteTimetable:deleteTimetable,
  sessions:sessions, session:session, addSession:addSession, updateSession:updateSession, deleteSession:deleteSession,
  attendanceFor:attendanceFor, saveAttendance:saveAttendance, attendanceOfStudent:attendanceOfStudent,
  paymentsOf:paymentsOf, addPayment:addPayment, deletePayment:deletePayment,
  studentMoney:studentMoney, totalOutstanding:totalOutstanding, totalCollected:totalCollected, monthsBetween:monthsBetween,
  exams:exams, exam:exam, addExam:addExam, updateExam:updateExam, deleteExam:deleteExam, examTotal:examTotal,
  resultsOf:resultsOf, addResult:addResult, deleteResult:deleteResult, resultsOfStudent:resultsOfStudent,
  notesOf:notesOf, addNote:addNote, deleteNote:deleteNote,
  curriculum:curriculum, isCustomCurriculum:isCustomCurriculum, setCurriculum:setCurriculum, resetCurriculum:resetCurriculum,
  allLessons:allLessons, findLesson:findLesson, toggleLessonDone:toggleLessonDone, lessonDone:lessonDone,
  library:library, addLibraryFile:addLibraryFile, updateLibraryFile:updateLibraryFile, deleteLibraryFile:deleteLibraryFile,
  idbGet:idbGet, idbPut:idbPut, idbAll:idbAll, storageEstimate:storageEstimate,
  todayISO:todayISO, monthISO:monthISO, fmtDate:fmtDate, fmtMonth:fmtMonth, money:money, fmtSize:fmtSize,
  exportJSON:exportJSON, importJSON:importJSON, exportCSV:exportCSV,
  fmt:fmt, num:num, arDigits:arDigits, escHtml:escHtml, digitMode:digitMode
};
})();
