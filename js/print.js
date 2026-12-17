/* print.js — طباعة نماذج الامتحانات ونماذج الحل + معاينة قبل الطباعة */
(function(){
'use strict';

var fmt = function(t){ return window.Store.fmt(t); };
var num = function(n){ return window.Store.num(n); };

function gradeName(g){
  var names = {1:'الأول الابتدائي',2:'الثاني الابتدائي',3:'الثالث الابتدائي',4:'الرابع الابتدائي',5:'الخامس الابتدائي',6:'السادس الابتدائي'};
  return names[g] || String(g);
}

function head(exam, subtitle){
  var s = Store.settings();
  var total = Store.examTotal(exam);
  return '<div class="sheet-head">' +
    '<h1>' + fmt(exam.title || 'امتحان') + '</h1>' +
    '<div class="sheet-meta">' +
      '<span>المادة: الرياضيات — الصف ' + fmt(gradeName(exam.grade)) + '</span>' +
      '<span>' + (s.teacherName ? 'المدرّس: ' + fmt(s.teacherName) : '') + (s.school ? ' — ' + fmt(s.school) : '') + '</span>' +
    '</div>' +
    '<div class="sheet-meta" style="margin-top:4px">' +
      '<span>الاسم: .................................................</span>' +
      '<span>الدرجة: ......... من ' + num(total) + '</span>' +
    '</div>' +
    (subtitle ? '<div class="sheet-meta" style="margin-top:4px"><strong>' + fmt(subtitle) + '</strong></div>' : '') +
  '</div>';
}

function questionList(exam, withSolution){
  var out = '<ol>';
  (exam.questions||[]).forEach(function(q){
    out += '<li>';
    out += '<div>' + fmt(q.text) + ' <span class="marks">(' + num(q.marks||1) + ')</span></div>';
    if (q.choices && q.choices.length){
      out += '<div class="sheet-choices">' +
        q.choices.map(function(c,i){ return '(' + ['أ','ب','ج','د'][i] + ') ' + fmt(c); }).join('&nbsp;&nbsp;&nbsp; ') + '</div>';
    }
    if (withSolution){
      out += '<div class="sol"><strong>الحل:</strong> ' + fmt(q.answer) + '</div>';
      if (q.solution && q.solution.length){
        out += '<div class="sol">' + (Array.isArray(q.solution)
          ? q.solution.map(function(s,i){ return '<div>' + num(i+1) + ') ' + fmt(s) + '</div>'; }).join('')
          : fmt(q.solution)) + '</div>';
      }
    } else {
      out += '<div class="line"></div>';
    }
    out += '</li>';
  });
  out += '</ol>';
  return out;
}

function examPaperHTML(exam){
  return '<div class="sheet">' + head(exam) + questionList(exam, false) +
    '<div class="sheet-foot">بالتوفيق — ' + fmt(Store.settings().teacherName || '') + '</div></div>';
}
function answerKeyHTML(exam){
  return '<div class="sheet">' + head(exam, 'نموذج الحل') + questionList(exam, true) + '</div>';
}

/* معاينة على الشاشة بنفس شكل الورقة قبل الطباعة */
function preview(html, title){
  var old = document.getElementById('printPreview');
  if (old) old.remove();
  var wrap = document.createElement('div');
  wrap.id = 'printPreview';
  wrap.className = 'print-preview';
  wrap.innerHTML =
    '<div class="preview-bar">' +
      '<button class="btn sm" id="pvPrint">🖨️ اطبع</button>' +
      '<div class="grow" style="text-align:center; font-weight:700; font-size:.9rem">' + fmt(title || 'معاينة الطباعة') + '</div>' +
      '<button class="btn sm ghost" id="pvClose">إغلاق</button>' +
    '</div>' +
    '<div class="preview-body">' + html + '</div>';
  document.body.appendChild(wrap);
  document.getElementById('printRoot').innerHTML = html;
  wrap.querySelector('#pvClose').onclick = function(){ wrap.remove(); };
  wrap.querySelector('#pvPrint').onclick = function(){ setTimeout(function(){ window.print(); }, 80); };
}

function examPaper(exam){ preview(examPaperHTML(exam), 'ورقة الامتحان — ' + (exam.title||'')); }
function answerKey(exam){ preview(answerKeyHTML(exam), 'نموذج الحل — ' + (exam.title||'')); }
function both(exam){ preview(examPaperHTML(exam) + answerKeyHTML(exam), 'الامتحان ونموذج الحل'); }

function custom(title, bodyHtml){
  var s = Store.settings();
  var html = '<div class="sheet">' +
    '<div class="sheet-head"><h1>' + fmt(title) + '</h1>' +
    '<div class="sheet-meta"><span>' + fmt(s.teacherName || '') + '</span><span>' + Store.fmtDate(Store.todayISO()) + '</span></div></div>' +
    bodyHtml + '</div>';
  preview(html, title);
}

window.Print = { examPaper: examPaper, answerKey: answerKey, both: both, custom: custom, gradeName: gradeName, preview: preview };
})();
