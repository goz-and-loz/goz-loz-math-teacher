/* print.js — طباعة نماذج الامتحانات ونماذج الحل */
(function(){
'use strict';

function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); }

function head(exam, subtitle){
  var s = Store.settings();
  var total = Store.examTotal(exam);
  var g = exam.grade;
  return '<div class="sheet-head">' +
    '<h1>' + esc(exam.title || 'امتحان') + '</h1>' +
    '<div class="sheet-meta">' +
      '<span>المادة: الرياضيات — الصف ' + esc(gradeName(g)) + '</span>' +
      '<span>' + (s.teacherName ? 'المدرّس: ' + esc(s.teacherName) : '') + (s.school ? ' — ' + esc(s.school) : '') + '</span>' +
    '</div>' +
    '<div class="sheet-meta" style="margin-top:4px">' +
      '<span>الاسم: .................................................</span>' +
      '<span>الدرجة: ......... من ' + total + '</span>' +
    '</div>' +
    (subtitle ? '<div class="sheet-meta" style="margin-top:4px"><strong>' + esc(subtitle) + '</strong></div>' : '') +
  '</div>';
}

function gradeName(g){
  var names = {1:'الأول الابتدائي',2:'الثاني الابتدائي',3:'الثالث الابتدائي',4:'الرابع الابتدائي',5:'الخامس الابتدائي',6:'السادس الابتدائي'};
  return names[g] || g;
}

function questionList(exam, withSolution){
  var out = '<ol>';
  (exam.questions||[]).forEach(function(q){
    out += '<li>';
    out += '<div>' + esc(q.text) + ' <span class="marks">(' + (q.marks||1) + ')</span></div>';
    if (q.choices && q.choices.length){
      out += '<div style="margin-top:3px; font-size:10.5pt">' +
        q.choices.map(function(c,i){ return '(' + ['أ','ب','ج','د'][i] + ') ' + esc(c); }).join('&nbsp;&nbsp;&nbsp; ') + '</div>';
    }
    if (withSolution){
      out += '<div class="sol"><strong>الحل:</strong> ' + esc(q.answer) + '</div>';
      if (q.solution && q.solution.length){
        out += '<div class="sol">' + (Array.isArray(q.solution) ? q.solution.map(function(s,i){ return '<div>' + (i+1) + ') ' + esc(s) + '</div>'; }).join('') : esc(q.solution)) + '</div>';
      }
    } else {
      out += '<div class="line"></div>';
    }
    out += '</li>';
  });
  out += '</ol>';
  return out;
}

function fill(html){
  var root = document.getElementById('printRoot');
  root.innerHTML = html;
}

function doPrint(){
  setTimeout(function(){ window.print(); }, 60);
}

function examPaper(exam){
  fill('<div class="sheet">' + head(exam) + questionList(exam, false) +
       '<div style="margin-top:10px; font-size:9pt; text-align:center">بالتوفيق — ' + esc(Store.settings().teacherName || '') + '</div></div>');
  doPrint();
}

function answerKey(exam){
  fill('<div class="sheet">' + head(exam, 'نموذج الحل') + questionList(exam, true) + '</div>');
  doPrint();
}

function both(exam){
  fill('<div class="sheet">' + head(exam) + questionList(exam, false) + '</div>' +
       '<div class="sheet">' + head(exam, 'نموذج الحل') + questionList(exam, true) + '</div>');
  doPrint();
}

function custom(title, bodyHtml){
  fill('<div class="sheet">' +
    '<div class="sheet-head"><h1>' + esc(title) + '</h1>' +
    '<div class="sheet-meta"><span>' + esc(Store.settings().teacherName || '') + '</span><span>' + Store.fmtDate(Store.todayISO()) + '</span></div></div>' +
    bodyHtml + '</div>');
  doPrint();
}

window.Print = { examPaper: examPaper, answerKey: answerKey, both: both, custom: custom, gradeName: gradeName };
})();
