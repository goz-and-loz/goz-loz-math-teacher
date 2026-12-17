/* pdfbox.js - تحليل ملفات الكتب داخل الجهاز + عارض الصفحات */
(function(){
'use strict';

if (window.pdfjsLib) {
  try { pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js'; } catch(e){}
}

function getDoc(data){
  return pdfjsLib.getDocument({data:data, useSystemFonts:true, isEvalSupported:false}).promise;
}

/* تحويل مقصد (dest) إلى رقم صفحة */
function destToPage(doc, dest){
  return new Promise(function(resolve){
    try {
      var d = typeof dest === 'string' ? doc.getDestination(dest) : Promise.resolve(dest);
      Promise.resolve(d).then(function(arr){
        if (!arr || !arr.length) return resolve(null);
        var ref = arr[0];
        if (typeof ref === 'number') return resolve(ref + 1);
        doc.getPageIndex(ref).then(function(i){ resolve(i + 1); }).catch(function(){ resolve(null); });
      }).catch(function(){ resolve(null); });
    } catch(e){ resolve(null); }
  });
}

function cleanTitle(t){
  return String(t || '')
    .replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'')
    .replace(/\s+/g,' ')
    .replace(/^[\s\-•·.]+|[\s\-•·.]+$/g,'')
    .trim();
}

/* تجميع عناصر النص إلى سطور */
function itemsToLines(items){
  var rows = [];
  items.forEach(function(it){
    var str = it.str;
    if (!str || !str.trim()) return;
    var y = Math.round((it.transform ? it.transform[5] : 0) * 2) / 2;
    var size = it.transform ? Math.abs(it.transform[3]) || it.height || 10 : 10;
    var row = null;
    for (var i=0;i<rows.length;i++){ if (Math.abs(rows[i].y - y) < 3){ row = rows[i]; break; } }
    if (!row){ row = {y:y, items:[], size:size}; rows.push(row); }
    row.items.push({x: it.transform ? it.transform[4] : 0, str: str, size:size});
    row.size = Math.max(row.size, size);
  });
  rows.sort(function(a,b){ return b.y - a.y; });
  return rows.map(function(r){
    r.items.sort(function(a,b){ return b.x - a.x; }); // RTL: يمين إلى يسار
    return {text: cleanTitle(r.items.map(function(i){ return i.str; }).join(' ')), size: r.size, y:r.y};
  }).filter(function(r){ return r.text.length > 0; });
}

function median(arr){
  if (!arr.length) return 0;
  var a = arr.slice().sort(function(x,y){ return x-y; });
  return a[Math.floor(a.length/2)];
}

var TOC_WORDS = ['محتويات','المحتويات','الفهرس','فهرس','contents','Contents'];

/* تحليل ملف PDF: يحاول الفهرس المدمج، ثم صفحة المحتويات، ثم عناوين الدروس */
function analyze(blob, onProgress){
  var report = function(msg){ if (onProgress) onProgress(msg); };
  return blob.arrayBuffer().then(function(buf){
    return getDoc(new Uint8Array(buf));
  }).then(function(doc){
    var result = {pages: doc.numPages, outline:[], toc:[], headings:[], method:'none'};
    report('قراءة الفهرس المدمج…');
    return Promise.resolve(doc.getOutline ? doc.getOutline() : null).then(function(outline){
      if (!outline || !outline.length) return null;
      var flat = [];
      var walk = function(nodes, depth){
        return nodes.reduce(function(chain, n){
          return chain.then(function(){
            return destToPage(doc, n.dest).then(function(p){
              if (p) flat.push({title: cleanTitle(n.title), page:p, depth:depth});
              return n.items && n.items.length ? walk(n.items, depth+1) : null;
            });
          });
        }, Promise.resolve());
      };
      return walk(outline, 0).then(function(){ result.outline = flat; });
    }).then(function(){
      // صفحة المحتويات
      var maxScan = Math.min(doc.numPages, 16);
      var chain = Promise.resolve();
      var found = false;
      for (var p=1; p<=maxScan && !found; p++){
        (function(pageNum){
          chain = chain.then(function(){
            if (found) return null;
            return doc.getPage(pageNum).then(function(page){ return page.getTextContent(); }).then(function(tc){
              var lines = itemsToLines(tc.items);
              var joined = lines.map(function(l){ return l.text; }).join(' ');
              if (TOC_WORDS.some(function(w){ return joined.indexOf(w) !== -1; })){
                var entries = [];
                lines.forEach(function(l){
                  var m = l.text.match(/^(.*?)[\s.·•]*([0-9\u0660-\u0669]{1,3})$/);
                  if (m && m[1] && m[1].length > 2){
                    var title = cleanTitle(m[1]).replace(/^[-–-•·]+/,'');
                    if (title.length > 2 && !TOC_WORDS.some(function(w){ return title.indexOf(w) !== -1; })){
                      entries.push({title:title, page: parseInt(m[2].replace(/[\u0660-\u0669]/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }), 10)});
                    }
                  }
                });
                if (entries.length >= 4){ result.toc = entries; found = true; }
              }
            }).catch(function(){ return null; });
          });
        })(p);
      }
      return chain;
    }).then(function(){
      // عناوين الدروس من صفحات الملف (لو مفيش فهرس)
      if (result.outline.length >= 4 || result.toc.length >= 4){
        result.method = result.outline.length >= 4 ? 'outline' : 'toc';
        return null;
      }
      report('بندوّر على عناوين الدروس…');
      var maxScan = Math.min(doc.numPages, 40);
      var chain = Promise.resolve();
      var hits = [];
      for (var p=1; p<=maxScan; p++){
        (function(pageNum){
          chain = chain.then(function(){
            return doc.getPage(pageNum).then(function(page){ return page.getTextContent(); }).then(function(tc){
              var lines = itemsToLines(tc.items);
              if (!lines.length) return;
              var med = median(lines.map(function(l){ return l.size; }));
              var candidates = lines.filter(function(l){
                if (l.text.length < 3 || l.text.length > 55) return false;
                var hasArabic = /[\u0600-\u06FF]/.test(l.text);
                if (!hasArabic) return false;
                var big = med > 0 && l.size > med * 1.12;
                var numbered = /^(الدرس|درس|الوحدة|وحدة|المفهوم)\s*[\d\u0660-\u0669]/.test(l.text) || /^[\d\u0660-\u0669]+\s*[-–.]\s*\S/.test(l.text);
                return big || numbered;
              });
              if (candidates.length){
                var t = candidates[0].text;
                if (!hits.length || hits[hits.length-1].title !== t) hits.push({title:t, page:pageNum});
              }
            }).catch(function(){ return null; });
          });
        })(p);
      }
      return chain.then(function(){ result.headings = hits; });
    }).then(function(){
      var sections = [];
      if (result.outline.length >= 4) sections = result.outline.map(function(o){ return {title:o.title, from:o.page, to:null}; });
      else if (result.toc.length >= 4) sections = result.toc.map(function(o){ return {title:o.title, from:o.page, to:null}; });
      else if (result.headings.length >= 3) sections = result.headings.map(function(o){ return {title:o.title, from:o.page, to:null}; });
      if (sections.length){
        for (var i=0;i<sections.length;i++){
          sections[i].to = (i < sections.length-1) ? Math.max(sections[i].from, sections[i+1].from - 1) : doc.numPages;
        }
        if (!result.method || result.method === 'none') result.method = 'headings';
      }
      result.sections = sections.filter(function(s){ return s.title && s.from >= 1 && s.from <= doc.numPages; });
      result.pages = doc.numPages;
      try { doc.destroy(); } catch(e){}
      return result;
    });
  });
}

/* ===== العارض ===== */
var viewerState = {doc:null, fileId:null, page:1, scale:1, blob:null, isImage:false, url:null};

function renderPageTo(container, pageNum){
  var doc = viewerState.doc;
  if (!doc) return;
  var vp0 = null;
  return doc.getPage(pageNum).then(function(page){
    var base = page.getViewport({scale:1});
    var maxW = Math.max(280, container.clientWidth - 16);
    var scale = (maxW / base.width) * viewerState.scale;
    var vp = page.getViewport({scale: scale});
    var canvas = document.createElement('canvas');
    var ratio = window.devicePixelRatio || 1;
    canvas.width = Math.floor(vp.width * ratio);
    canvas.height = Math.floor(vp.height * ratio);
    canvas.style.width = Math.floor(vp.width) + 'px';
    canvas.style.height = Math.floor(vp.height) + 'px';
    container.innerHTML = '';
    container.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    ctx.scale(ratio, ratio);
    return page.render({canvasContext:ctx, viewport:vp}).promise;
  });
}

function openViewer(opts){
  var fileId = opts.fileId, startPage = opts.page || 1;
  var rec = (Store.load().library || []).find(function(f){ return f.id === fileId; });
  if (!rec) { UI.toast('الملف مش موجود'); return; }
  var wrap = document.createElement('div');
  wrap.className = 'viewer';
  wrap.innerHTML =
    '<div class="viewer-bar"><button class="icon-btn" data-close>✕</button>' +
    '<div class="grow" style="font-size:.9rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap">' + UI.esc(rec.name) + '</div>' +
    '<button class="icon-btn" data-zoom-out>−</button><button class="icon-btn" data-zoom-in>+</button></div>' +
    '<div class="viewer-body" id="vb"><div style="color:#fff; padding:1rem">بيفتح…</div></div>' +
    '<div class="viewer-nav"><button class="btn sm soft" data-prev>السابق</button>' +
    '<span id="vpage"></span>' +
    '<button class="btn sm soft" data-next>التالي</button></div>';
  document.body.appendChild(wrap);

  var body = wrap.querySelector('#vb');
  var pageLabel = wrap.querySelector('#vpage');
  function close(){ if (viewerState.url) URL.revokeObjectURL(viewerState.url); viewerState = {doc:null}; wrap.remove(); }
  wrap.querySelector('[data-close]').onclick = close;
  wrap.querySelector('[data-zoom-in]').onclick = function(){ viewerState.scale = Math.min(3, viewerState.scale + .25); draw(); };
  wrap.querySelector('[data-zoom-out]').onclick = function(){ viewerState.scale = Math.max(.6, viewerState.scale - .25); draw(); };

  function draw(){
    if (viewerState.isImage){ pageLabel.textContent = ''; return; }
    pageLabel.textContent = 'صفحة ' + viewerState.page + ' من ' + (viewerState.doc ? viewerState.doc.numPages : '?');
    renderPageTo(body, viewerState.page).catch(function(){ body.innerHTML = '<div style="color:#fff;padding:1rem">مش قادر أعرض الصفحة</div>'; });
  }
  wrap.querySelector('[data-prev]').onclick = function(){ if (viewerState.page > 1){ viewerState.page--; draw(); } };
  wrap.querySelector('[data-next]').onclick = function(){ if (viewerState.doc && viewerState.page < viewerState.doc.numPages){ viewerState.page++; draw(); } };

  Store.idbGet(fileId).then(function(rec2){
    if (!rec2 || !rec2.blob) throw new Error('missing');
    if (/^image\//.test(rec2.type)){
      viewerState.isImage = true;
      var url = URL.createObjectURL(rec2.blob);
      viewerState.url = url;
      body.innerHTML = '';
      var img = document.createElement('img');
      img.src = url; img.alt = rec.name;
      body.appendChild(img);
      pageLabel.textContent = '';
      return;
    }
    return rec2.blob.arrayBuffer().then(function(buf){ return getDoc(new Uint8Array(buf)); }).then(function(doc){
      viewerState.doc = doc;
      viewerState.page = Math.min(Math.max(1, startPage), doc.numPages);
      draw();
    });
  }).catch(function(){
    body.innerHTML = '<div style="color:#fff;padding:1rem">الملف مش متاح على الجهاز</div>';
  });
}

window.PdfBox = { analyze: analyze, openViewer: openViewer, getDoc: getDoc };
})();
