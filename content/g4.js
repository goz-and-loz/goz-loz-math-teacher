/* content/g4.js — منهج الصف الرابع الابتدائي (رياضيات) */
window.CURRICULUM = window.CURRICULUM || {};
window.CURRICULUM[4] = {
  grade: 4,
  source: 'مقرر وزارة التربية والتعليم — الرياضيات، الصف الرابع الابتدائي',
  units: [
    { id:'g4u1', title:'القيمة المكانية', term:1, summary:['كل خانة قيمتها ١٠ أضعاف اللي على يمينها.','بنقارن من أكبر خانة.','التقريب بيعتمد على الخانة اللي بعد المطلوب.'], lessons:[
      { id:'g4u1l1', title:'الأعداد الكبيرة', idea:'الأعداد بتوصل للملايين وبنقرأها بالمجموعات (ألوف ثم ملايين).', example:{q:'في ٧٨٤٣٢٠١ قيمة ٧', steps:['٧ في خانة الملايين.'], a:'٧٠٠٠٠٠٠'}, questions:[
        {text:'٥ ملايين = كام ألف؟', answer:'٥٠٠٠', solution:['كل مليون = ١٠٠٠ ألف.'], marks:1},
        {text:'في ٣٤٥٦٧٨٢ قيمة ٤؟', answer:'٤٠٠٠٠٠', solution:['٤ في مئات الألوف.'], marks:1}]},
      { id:'g4u1l2', title:'تغيير القيم المكانية', idea:'لما نحرك رقم خانة لليسار قيمته تتضاعف ١٠ مرات.', example:{q:'قيمة ٥ في ٥٠٠٠', steps:['٥ في خانة الألوف.'], a:'٥٠٠٠'}, questions:[
        {text:'لو نقلنا ٣ من الآحاد للعشرات قيمته تتغير إزاي؟', answer:'تتضاعف ١٠ مرات', solution:['كل خانة لليسار ×١٠.'], marks:2},
        {text:'قيمة ٨ في ٨٢٣٠؟', answer:'٨٠٠٠', solution:['٨ في الألوف.'], marks:1}]},
      { id:'g4u1l3', title:'صيغ متنوعة لكتابة الأعداد', idea:'قياسية وموسعة وكلامية.', example:{q:'٤٠٠٠+٥٠٠+٣', steps:['نجمع الخانات.'], a:'٤٥٠٣'}, questions:[
        {text:'٦٠٠٠٠ + ٢٠٠ + ٩ = ؟', answer:'٦٠٢٠٩', solution:['نجمع.'], marks:1},
        {text:'٨٥٠٧ موسعة', answer:'٨٠٠٠ + ٥٠٠ + ٧', solution:['٨ آلاف و٥ مئات و٧.'], marks:2}]},
      { id:'g4u1l4', title:'تكوين الأعداد وتحليلها', idea:'التحليل معناه نفك العدد لخاناته.', example:{q:'حلّل ٣٧٢٤', steps:['٣ آلاف و٧ مئات و٢ عشرات و٤ آحاد.'], a:'٣٠٠٠+٧٠٠+٢٠+٤'}, questions:[
        {text:'٥ آلاف و٣ عشرات = ؟', answer:'٥٠٣٠', solution:['٥٠٠٠+٣٠.'], marks:1},
        {text:'٩٠٨٠ = كام مائة؟', answer:'٩٠', solution:['٩٠ مائة + ٨ عشرات.'], marks:2}]},
      { id:'g4u1l5', title:'مقارنة الأعداد الكبيرة', idea:'نقارن عدد الخانات ثم الخانة الأكبر.', example:{q:'أيهما أكبر: ٤٥٦٧٨ أم ٤٥٦٨٧؟', steps:['نفس الخانات.', 'العشرات: ٧ مقابل ٨.'], a:'٤٥٦٨٧'}, questions:[
        {text:'أيهما أكبر: ٩٩٩٩٩ أم ١٠٠٠٠٠؟', answer:'١٠٠٠٠٠', solution:['٦ خانات.'], marks:1},
        {text:'أيهما أصغر: ٢٣٤٥٦ أم ٢٣٤٥٠؟', answer:'٢٣٤٥٠', solution:['الآحاد.'], marks:1}]},
      { id:'g4u1l6', title:'مقارنة الأعداد في صيغ مختلفة', idea:'نحوّل للصيغة القياسية ثم نقارن.', example:{q:'أيهما أكبر: ٤٠٠٠+٨٠ أم ٤٨٠٠؟', steps:['٤٠٨٠ مقابل ٤٨٠٠.'], a:'٤٨٠٠'}, questions:[
        {text:'٧ آلاف و٥ = ؟', answer:'٧٠٠٥', solution:['٧٠٠٠+٥.'], marks:1},
        {text:'أيهما أكبر: ٥٠٠٠+٣٠٠ أم ٥٣٠٠؟', answer:'متساويان', solution:['٥٣٠٠ = ٥٣٠٠.'], marks:1}]},
      { id:'g4u1l7', title:'ترتيب الأعداد', idea:'بنرتب تصاعديًا أو تنازليًا بمقارنة الخانات.', example:{q:'رتّب: ٤٥٠٠، ٤٠٥٠، ٤٥٥٠', steps:['المئات: ٥، ٠، ٥.', 'العشرات: ٠، ٠، ٥.'], a:'٤٠٥٠، ٤٥٠٠، ٤٥٥٠'}, questions:[
        {text:'رتّب تنازليًا: ٧٨٠٠، ٧٠٨٠، ٧٨٨٠', answer:'٧٨٨٠، ٧٨٠٠، ٧٠٨٠', solution:['المئات ثم العشرات.'], marks:2},
        {text:'أصغر عدد من ٥، ٠، ٣، ٩', answer:'٣٠٥٩', solution:['أصغر رقم غير صفر أولًا.'], marks:2}]},
      { id:'g4u1l8', title:'قواعد التقريب', idea:'لو الخانة اللي بعد المطلوب ٥ أو أكثر نقرّب لأعلى.', example:{q:'قرّب ٤٦٧٨ لأقرب ألف', steps:['المئات ٦ ≥ ٥.'], a:'٥٠٠٠'}, questions:[
        {text:'قرّب ٧٢٣٤ لأقرب ألف', answer:'٧٠٠٠', solution:['المئات ٢.'], marks:1},
        {text:'قرّب ٣٥٠ لأقرب مائة', answer:'٤٠٠', solution:['العشرات ٥.'], marks:1}]}
    ]},
    { id:'g4u2', title:'استراتيجيات الجمع والطرح', term:1, summary:['خواص الجمع بتسهّل الحساب.','إعادة التسمية = الحمل والاستلاف.','النماذج الشريطية بتوضح المسألة.'], lessons:[
      { id:'g4u2l1', title:'خواص عملية الجمع', idea:'الجمع تبديلي وتجميعي، والصفر ما بيغيّرش.', example:{q:'٣٧ + ٢٥ + ١٣', steps:['٣٧+١٣=٥٠.', '٥٠+٢٥=٧٥.'], a:'٧٥'}, questions:[
        {text:'٢٤ + ١٦ + ٣٦ = ؟', answer:'٧٦', solution:['٢٤+٣٦=٦٠، +١٦.'], marks:2},
        {text:'٤٥ + ٠ = ؟', answer:'٤٥', solution:['الصفر.'], marks:1}]},
      { id:'g4u2l2', title:'الجمع مع إعادة التسمية', idea:'لما الناتج ١٠ أو أكثر بنحوّل عشرة للخانة اللي بعدها.', example:{q:'٤٦٨ + ٢٧٥', steps:['٨+٥=١٣ نكتب ٣ ونحمل ١.', '٦+٧+١=١٤ نكتب ٤ ونحمل ١.', '٤+٢+١=٧.'], a:'٧٤٣'}, questions:[
        {text:'٣٨٧ + ٢٤٦ = ؟', answer:'٦٣٣', solution:['٣+٣+٦ بالحمل.'], marks:3},
        {text:'٥٩٩ + ٤٠١ = ؟', answer:'١٠٠٠', solution:['كل خانة تكمل ١٠.'], marks:2}]},
      { id:'g4u2l3', title:'الطرح مع إعادة التسمية', idea:'بنستلف من الخانة الأكبر لما نحتاج.', example:{q:'٦٠٣ − ٢٤٧', steps:['١٣−٧=٦.', '٩−٤=٥.', '٥−٢=٣.'], a:'٣٥٦'}, questions:[
        {text:'٨٠٠ − ٣٤٦ = ؟', answer:'٤٥٤', solution:['استلاف متكرر.'], marks:3},
        {text:'٥٤٣٢ − ٢٨٧٦ = ؟', answer:'٢٥٥٦', solution:['١٢−٦=٦، ١٢−٧=٥، ١٣−٨=٥، ٤−٢=٢.'], marks:3}]},
      { id:'g4u2l4', title:'النماذج الشريطية والمتغيرات', idea:'بنرسم شريط للكل وأجزاء والمجهول بحرف.', example:{q:'كل ٥٠ وجزء ٣٠', steps:['٥٠−٣٠=٢٠.'], a:'٢٠'}, questions:[
        {text:'كل ٨٥ وجزء ٤٧، الباقي؟', answer:'٣٨', solution:['٨٥−٤٧.'], marks:2},
        {text:'جزء ١٥ وجزء ٢٥، الكل؟', answer:'٤٠', solution:['١٥+٢٥.'], marks:1}]},
      { id:'g4u2l5', title:'حل مسائل كلامية متعددة الخطوات', idea:'خطوة خطوة مع كتابة الوحدة.', example:{q:'٣٥٠ جنيه، صرف ١٢٥ و٤٥', steps:['١٢٥+٤٥=١٧٠.', '٣٥٠−١٧٠=١٨٠.'], a:'١٨٠ جنيه'}, questions:[
        {text:'معك ٥٠٠، صرفت ١٨٠ و١٢٠', answer:'٢٠٠', solution:['٣٠٠−٥٠٠.'], marks:3},
        {text:'٢٥+٣٠+١٥+٢٠', answer:'٩٠', solution:['جمع متتابع.'], marks:1}]}
    ]},
    { id:'g4u3', title:'مفاهيم القياس', term:1, summary:['١ كم=١٠٠٠ م، ١ م=١٠٠ سم، ١ كجم=١٠٠٠ جم، ١ لتر=١٠٠٠ مل.','الوقت المنقضي = النهاية − البداية.'], lessons:[
      { id:'g4u3l1', title:'قياس الطول', idea:'التحويل بالضرب أو القسمة على ١٠٠٠ و١٠٠.', example:{q:'٤.٥ كم = كام متر؟', steps:['٤.٥×١٠٠٠.'], a:'٤٥٠٠ م'}, questions:[
        {text:'٣٢٠٠ م = كام كم؟', answer:'٣.٢ كم', solution:['÷١٠٠٠.'], marks:1},
        {text:'٧ م = كام سم؟', answer:'٧٠٠', solution:['×١٠٠.'], marks:1}]},
      { id:'g4u3l2', title:'قياس الكتلة', idea:'الكيلوجرام ١٠٠٠ جرام، والطن ١٠٠٠ كجم.', example:{q:'٢.٥ كجم = كام جم؟', steps:['×١٠٠٠.'], a:'٢٥٠٠ جم'}, questions:[
        {text:'٣ طن = كام كجم؟', answer:'٣٠٠٠', solution:['×١٠٠٠.'], marks:1},
        {text:'٤٥٠٠ جم = كام كجم؟', answer:'٤.٥', solution:['÷١٠٠٠.'], marks:1}]},
      { id:'g4u3l3', title:'وحدات قياس السعة', idea:'اللتر ١٠٠٠ مل.', example:{q:'٢٥٠٠ مل = كام لتر؟', steps:['÷١٠٠٠.'], a:'٢.٥ لتر'}, questions:[
        {text:'٣ لتر = كام مل؟', answer:'٣٠٠٠', solution:['×١٠٠٠.'], marks:1},
        {text:'٧٥٠ + ٥٠٠ مل = كام لتر؟', answer:'١.٢٥', solution:['١٢٥٠÷١٠٠٠.'], marks:2}]},
      { id:'g4u3l4', title:'وحدات قياس الوقت', idea:'الدقيقة ٦٠ ثانية، والساعة ٦٠ دقيقة.', example:{q:'٢ ساعة = كام ثانية؟', steps:['١٢٠ دقيقة × ٦٠.'], a:'٧٢٠٠ ثانية'}, questions:[
        {text:'٥ دقائق = كام ثانية؟', answer:'٣٠٠', solution:['×٦٠.'], marks:1},
        {text:'٩٠٠ ثانية = كام دقيقة؟', answer:'١٥', solution:['÷٦٠.'], marks:1}]},
      { id:'g4u3l5', title:'الوقت المنقضي', idea:'بنطرح وقت البداية من النهاية.', example:{q:'من ٨:١٥ لـ ١٠:٤٥', steps:['ساعتين + ٣٠ دقيقة.'], a:'ساعتين و٣٠ دقيقة'}, questions:[
        {text:'من ٧:٣٠ لـ ٩:٠٠', answer:'ساعة و٣٠ دقيقة', solution:['٩٠ دقيقة.'], marks:2},
        {text:'من ١١:٢٠ لـ ١٢:٠٥', answer:'٤٥ دقيقة', solution:['٤٠+٥.'], marks:2}]},
      { id:'g4u3l6', title:'تطبيقات القياس ١', idea:'نحوّل الوحدات قبل الجمع أو الطرح.', example:{q:'١.٥ كم + ٧٥٠ م', steps:['١٥٠٠+٧٥٠.'], a:'٢٢٥٠ م'}, questions:[
        {text:'٢ كجم − ٧٥٠ جم', answer:'١٢٥٠ جم', solution:['٢٠٠٠−٧٥٠.'], marks:2},
        {text:'٣ لتر + ٥٠٠ مل', answer:'٣٥٠٠ مل', solution:['٣٠٠٠+٥٠٠.'], marks:1}]},
      { id:'g4u3l7', title:'تطبيقات القياس ٢', idea:'حساب التكلفة بعد التحويل.', example:{q:'كيلو بـ٨٠، اشتريت ٧٥٠ جم', steps:['٠.٧٥×٨٠.'], a:'٦٠ جنيه'}, questions:[
        {text:'كيلو بـ١٠٠، ٢.٥ كجم', answer:'٢٥٠', solution:['٢.٥×١٠٠.'], marks:2},
        {text:'٥٠٠+٧٥٠ جم = كام كجم؟', answer:'١.٢٥', solution:['١٢٥٠÷١٠٠٠.'], marks:2}]}
    ]},
    { id:'g4u4', title:'المساحة والمحيط', term:1, summary:['المحيط مجموع الأضلاع، والمساحة الحيز الداخلي.','مساحة المستطيل = الطول × العرض.'], lessons:[
      { id:'g4u4l1', title:'المحيط', idea:'بنلف حول الشكل ونجمع.', example:{q:'مستطيل ٨ × ٥', steps:['٨+٥+٨+٥.'], a:'٢٦ سم'}, questions:[
        {text:'مربع ضلعه ٧، المحيط؟', answer:'٢٨', solution:['٧×٤.'], marks:1},
        {text:'مستطيل ١٢ و٣، المحيط؟', answer:'٣٠', solution:['٣٠.'], marks:2}]},
      { id:'g4u4l2', title:'المساحة', idea:'الطول × العرض.', example:{q:'٩ × ٤', steps:['٩×٤.'], a:'٣٦ سم²'}, questions:[
        {text:'مربع ضلعه ٦', answer:'٣٦', solution:['٦×٦.'], marks:1},
        {text:'مستطيل ١٠ × ٧', answer:'٧٠', solution:['١٠×٧.'], marks:1}]},
      { id:'g4u4l3', title:'الأبعاد المجهولة', idea:'البعد المجهول = المساحة ÷ المعلوم.', example:{q:'مساحة ٢٤، الطول ٦', steps:['٢٤÷٦.'], a:'٤'}, questions:[
        {text:'مساحة ٤٥، العرض ٥', answer:'٩', solution:['٤٥÷٥.'], marks:2},
        {text:'محيط ٢٠، الطول ٦', answer:'٤', solution:['٢٠−١٢=٨، ÷٢.'], marks:3}]},
      { id:'g4u4l4', title:'الأشكال المركبة', idea:'بنقسم لمستطيلات ونجمع المساحات.', example:{q:'٤×٣ + ٢×٣', steps:['١٢+٦.'], a:'١٨'}, questions:[
        {text:'٥×٢ + ٣×٤', answer:'٢٢', solution:['١٠+١٢.'], marks:2},
        {text:'مربع ٤ + مستطيل ٤×٢', answer:'٢٤', solution:['١٦+٨.'], marks:2}]}
    ]},
    { id:'g4u5', title:'عملية الضرب كعلاقة', term:1, summary:['الضرب مقارنة: «٣ أضعاف».','خواص الضرب بتسهّل الحساب.'], lessons:[
      { id:'g4u5l1', title:'المقارنة بالضرب', idea:'«٣ أضعاف ٥» = ٣ × ٥.', example:{q:'٤ أضعاف ٧', steps:['٤×٧.'], a:'٢٨'}, questions:[
        {text:'٦ أضعاف ٩', answer:'٥٤', solution:['٦×٩.'], marks:1},
        {text:'٣ أضعاف ١٢', answer:'٣٦', solution:['٣×١٢.'], marks:1}]},
      { id:'g4u5l2', title:'معادلات المقارنة بالضرب', idea:'أ = ٤ × ب.', example:{q:'ب=٦، أ=٣×ب', steps:['٣×٦.'], a:'١٨'}, questions:[
        {text:'ب=٩، أ=٥×ب', answer:'٤٥', solution:['٥×٩.'], marks:1},
        {text:'أ=٣٢، أ=٤×ب', answer:'٨', solution:['٣٢÷٤.'], marks:2}]},
      { id:'g4u5l3', title:'خواص الضرب', idea:'الترتيب والتجميع مش مهمين، والتوزيع على الجمع.', example:{q:'٧ × ٤ × ٢٥', steps:['٤×٢٥=١٠٠.', '٧×١٠٠.'], a:'٧٠٠'}, questions:[
        {text:'٨ × ٥ × ٢٠', answer:'٨٠٠', solution:['٥×٢٠=١٠٠.'], marks:2},
        {text:'٦ × (١٠ + ٣)', answer:'٧٨', solution:['٦٠+١٨.'], marks:2}]},
      { id:'g4u5l4', title:'أنماط الضرب', idea:'الضرب في ١٠ و١٠٠ و١٠٠٠ بإضافة أصفار.', example:{q:'٣٥ × ١٠٠', steps:['صفرين.'], a:'٣٥٠٠'}, questions:[
        {text:'٢٤ × ١٠٠٠', answer:'٢٤٠٠٠', solution:['٣ أصفار.'], marks:1},
        {text:'٧ × ٢٠', answer:'١٤٠', solution:['١٤ + صفر.'], marks:1}]},
      { id:'g4u5l5', title:'مسائل على الضرب', idea:'بنحدد العلاقة ونضرب.', example:{q:'٤ كتب × ١٢٥ صفحة', steps:['٤×١٢٥.'], a:'٥٠٠ صفحة'}, questions:[
        {text:'٦ علب × ٢٤', answer:'١٤٤', solution:['٦×٢٤.'], marks:2},
        {text:'٢٥ × ٤', answer:'١٠٠', solution:['ربع المية.'], marks:1}]},
      { id:'g4u5l6', title:'الضرب في عدد من رقمين', idea:'نضرب في الآحاد ثم العشرات ونزحزح.', example:{q:'٢٣ × ١٤', steps:['٩٢ + ٢٣٠.'], a:'٣٢٢'}, questions:[
        {text:'١٥ × ١٢', answer:'١٨٠', solution:['٣٠+١٥٠.'], marks:3},
        {text:'٢٤ × ٢١', answer:'٥٠٤', solution:['٢٤+٤٨٠.'], marks:3}]},
      { id:'g4u5l7', title:'تقدير نواتج الضرب', idea:'نقرّب الأعداد لتقدير سريع.', example:{q:'قدّر ٣٩ × ٢١', steps:['٤٠×٢٠.'], a:'حوالي ٨٠٠'}, questions:[
        {text:'قدّر ٥١ × ٢٩', answer:'حوالي ١٥٠٠', solution:['٥٠×٣٠.'], marks:1},
        {text:'قدّر ٩٨ × ١٢', answer:'حوالي ١٢٠٠', solution:['١٠٠×١٢.'], marks:1}]}
    ]},
    { id:'g4u6', title:'العوامل والمضاعفات', term:1, summary:['العوامل بتقسم العدد بدون باقي.','ع.م.أ أكبر عامل مشترك، وم.م.أ أصغر مضاعف مشترك.'], lessons:[
      { id:'g4u6l1', title:'تحديد عوامل الأعداد', idea:'عوامل ١٢: ١، ٢، ٣، ٤، ٦، ١٢.', example:{q:'عوامل ١٨', steps:['١×١٨، ٢×٩، ٣×٦.'], a:'١، ٢، ٣، ٦، ٩، ١٨'}, questions:[
        {text:'عوامل ٢٤', answer:'١،٢،٣،٤،٦،٨،١٢،٢٤', solution:['أزواج الضرب.'], marks:2},
        {text:'عوامل ١٧', answer:'١، ١٧', solution:['عدد أولي.'], marks:1}]},
      { id:'g4u6l2', title:'الأعداد الأولية', idea:'العدد الأولي عنده عاملين بس.', example:{q:'هل ١٣ أولي؟', steps:['عوامله ١ و١٣.'], a:'أيوه'}, questions:[
        {text:'هل ٢١ أولي؟', answer:'لا', solution:['٢١=٣×٧.'], marks:1},
        {text:'أول عدد أولي بعد ١٠', answer:'١١', solution:['١١ أولي.'], marks:1}]},
      { id:'g4u6l3', title:'العامل المشترك الأكبر (ع.م.أ)', idea:'أكبر عدد بيقسم العددين.', example:{q:'ع.م.أ (١٢، ١٨)', steps:['المشترك: ١،٢،٣،٦.'], a:'٦'}, questions:[
        {text:'ع.م.أ (١٦، ٢٤)', answer:'٨', solution:['المشترك ٨.'], marks:2},
        {text:'ع.م.أ (٩، ١٥)', answer:'٣', solution:['المشترك ٣.'], marks:1}]},
      { id:'g4u6l4', title:'تحديد المضاعفات', idea:'مضاعفات ٤: ٤، ٨، ١٢…', example:{q:'أول ٤ مضاعفات لـ٦', steps:['٦×١، ×٢، ×٣، ×٤.'], a:'٦، ١٢، ١٨، ٢٤'}, questions:[
        {text:'أول ٣ مضاعفات لـ٧', answer:'٧، ١٤، ٢١', solution:['ضرب متتابع.'], marks:1},
        {text:'هل ٣٦ من مضاعفات ٩؟', answer:'أيوه', solution:['٩×٤.'], marks:1}]},
      { id:'g4u6l5', title:'المضاعفات المشتركة', idea:'بنكتب مضاعفات كل عدد وندور على المشترك.', example:{q:'مضاعف مشترك لـ٤ و٦', steps:['٤: ٤،٨،١٢', '٦: ٦،١٢'], a:'١٢'}, questions:[
        {text:'م.م.أ (٣، ٥)', answer:'١٥', solution:['٣×٥.'], marks:1},
        {text:'م.م.أ (٤، ٦)', answer:'١٢', solution:['أصغر مشترك.'], marks:2}]},
      { id:'g4u6l6', title:'العلاقات بين العوامل والمضاعفات', idea:'كل عدد مضاعف لنفسه، و١ عامل لكل عدد.', example:{q:'هل ٢٠ من مضاعفات ٥؟', steps:['٥×٤.'], a:'أيوه'}, questions:[
        {text:'هل ٧ عامل لـ٢٨؟', answer:'أيوه', solution:['٧×٤=٢٨.'], marks:1},
        {text:'ع.م.أ (٥، ٢٠)', answer:'٥', solution:['٥ بيقسم ٢٠.'], marks:1}]}
    ]},
    { id:'g4u7', title:'عمليتا الضرب والقسمة', term:1, summary:['استراتيجيات الضرب ثم الخوارزمية.','القسمة المطولة خانة خانة والباقي أصغر من المقسوم عليه.'], lessons:[
      { id:'g4u7l1', title:'استراتيجيات الضرب', idea:'نفك العدد: ١٢×١٥ = ١٢×١٠ + ١٢×٥.', example:{q:'١٤ × ١٢', steps:['١٤٠+٢٨.'], a:'١٦٨'}, questions:[
        {text:'١٦ × ١٣', answer:'٢٠٨', solution:['١٦٠+٤٨.'], marks:2},
        {text:'٢٥ × ١٦', answer:'٤٠٠', solution:['٢٥٠+١٥٠.'], marks:2}]},
      { id:'g4u7l2', title:'خوارزمية الضرب', idea:'الآحاد ثم العشرات مع الزحزحة.', example:{q:'٣٤ × ٢٣', steps:['١٠٢ + ٦٨٠.'], a:'٧٨٢'}, questions:[
        {text:'٤٥ × ٣٢', answer:'١٤٤٠', solution:['٩٠+١٣٥٠.'], marks:3},
        {text:'١٢٣ × ١١', answer:'١٣٥٣', solution:['١٢٣+١٢٣٠.'], marks:3}]},
      { id:'g4u7l3', title:'القسمة بالباقي', idea:'نقسم ونكتب الباقي.', example:{q:'٧٥ ÷ ٤', steps:['٤×١٨=٧٢، الباقي ٣.'], a:'١٨ والباقي ٣'}, questions:[
        {text:'٩٧ ÷ ٥', answer:'١٩ والباقي ٢', solution:['٥×١٩=٩٥.'], marks:2},
        {text:'١٢٣ ÷ ٦', answer:'٢٠ والباقي ٣', solution:['٦×٢٠=١٢٠.'], marks:2}]},
      { id:'g4u7l4', title:'أنماط القسمة', idea:'القسمة على ١٠ و١٠٠ بتشيل أصفار.', example:{q:'٤٨٠٠ ÷ ١٠٠', steps:['نشيل صفرين.'], a:'٤٨'}, questions:[
        {text:'٦٣٠٠ ÷ ١٠', answer:'٦٣٠', solution:['نشيل صفر.'], marks:1},
        {text:'٥٤٠٠ ÷ ٩٠٠', answer:'٦', solution:['٥٤÷٩.'], marks:2}]},
      { id:'g4u7l5', title:'خوارزمية القسمة المطولة', idea:'نقسم من الشمال خانة خانة.', example:{q:'٨٦٤ ÷ ٤', steps:['٨÷٤=٢.', '٦÷٤=١ والباقي ٢.', '٢٤÷٤=٦.'], a:'٢١٦'}, questions:[
        {text:'٩٣٦ ÷ ٣', answer:'٣١٢', solution:['٩÷٣، ٣÷٣، ٦÷٣.'], marks:3},
        {text:'٧٤٥ ÷ ٥', answer:'١٤٩', solution:['٧÷٥=١ والباقي ٢، ٢٤÷٥=٤ والباقي ٤، ٤٥÷٥=٩.'], marks:3}]},
      { id:'g4u7l6', title:'العلاقة بين الضرب والقسمة', idea:'٢٤÷٦=٤ يعني ٦×٤=٢٤.', example:{q:'٣٦ ÷ ٩', steps:['٩×٤.'], a:'٤'}, questions:[
        {text:'٤٢ ÷ ٧', answer:'٦', solution:['٧×٦.'], marks:1},
        {text:'٨ × ؟ = ٥٦', answer:'٧', solution:['٥٦÷٨.'], marks:1}]},
      { id:'g4u7l7', title:'مسائل على القسمة', idea:'توزيع بالتساوي أو عدد المجموعات.', example:{q:'١٤٤ قلم على ١٢', steps:['١٤٤÷١٢.'], a:'١٢'}, questions:[
        {text:'٢٥٦ على ٨', answer:'٣٢', solution:['٢٥٦÷٨.'], marks:2},
        {text:'٣٦٠ على ٩', answer:'٤٠', solution:['٣٦٠÷٩.'], marks:1}]},
      { id:'g4u7l8', title:'تقدير نواتج القسمة', idea:'نقرّب المقسوم لعدد سهل.', example:{q:'قدّر ٤٢٠ ÷ ٦', steps:['٤٢÷٦=٧ + صفر.'], a:'حوالي ٧٠'}, questions:[
        {text:'قدّر ٣٦٠ ÷ ٤', answer:'حوالي ٩٠', solution:['٣٦÷٤.'], marks:1},
        {text:'قدّر ٥٦٠ ÷ ٧', answer:'حوالي ٨٠', solution:['٥٦÷٧.'], marks:1}]},
      { id:'g4u7l9', title:'مسائل متعددة الخطوات', idea:'نضرب الأول وبعدها نجمع أو نطرح.', example:{q:'٤ كتب بـ٢٥، دفعت ١٢٠', steps:['١٠٠.', '١٢٠−١٠٠.'], a:'٢٠ جنيه'}, questions:[
        {text:'٣ علب بـ٤٥، دفعت ٢٠٠', answer:'٦٥', solution:['١٣٥، ٢٠٠−١٣٥.'], marks:3},
        {text:'٥×١٢ + ٢٠', answer:'٨٠', solution:['٦٠+٢٠.'], marks:2}]},
      { id:'g4u7l10', title:'الأنماط العددية', idea:'نكتشف القاعدة ونكمل.', example:{q:'٣، ٦، ١٢، ٢٤، …', steps:['×٢.'], a:'٤٨'}, questions:[
        {text:'٥، ١٠، ٢٠، …', answer:'٤٠', solution:['×٢.'], marks:1},
        {text:'١٠٠، ٩٠، ٨٠، …', answer:'٧٠', solution:['−١٠.'], marks:1}]},
      { id:'g4u7l11', title:'مراجعة عمليتي الضرب والقسمة', idea:'مسائل مختلطة.', example:{q:'(٢٤ × ٥) ÷ ٦', steps:['١٢٠÷٦.'], a:'٢٠'}, questions:[
        {text:'(٣٦ ÷ ٦) × ٧', answer:'٤٢', solution:['٦×٧.'], marks:2},
        {text:'(٤٨ ÷ ٨) + (٥ × ٣)', answer:'٢١', solution:['٦+١٥.'], marks:2}]}
    ]},
    { id:'g4u8', title:'ترتيب العمليات', term:1, summary:['الأقواس ثم الضرب والقسمة ثم الجمع والطرح.'], lessons:[
      { id:'g4u8l1', title:'ترتيب إجراء العمليات', idea:'الأسبقية بتمنع اللبس.', example:{q:'٢ + ٣ × ٤', steps:['٣×٤=١٢.', '٢+١٢.'], a:'١٤'}, questions:[
        {text:'٥ + ٢ × ٦', answer:'١٧', solution:['١٢+٥.'], marks:2},
        {text:'(٥ + ٢) × ٦', answer:'٤٢', solution:['٧×٦.'], marks:2}]},
      { id:'g4u8l2', title:'تطبيقه في المسائل الكلامية', idea:'نكتب المسألة تعبير عددي.', example:{q:'٣ كتب بـ٢٠ وقلم ١٥', steps:['٦٠+١٥.'], a:'٧٥'}, questions:[
        {text:'٤ × ٥ + ١٠', answer:'٣٠', solution:['٢٠+١٠.'], marks:2},
        {text:'٥٠ − ٢ × ١٥', answer:'٢٠', solution:['٥٠−٣٠.'], marks:2}]}
    ]},
    { id:'g4u9', title:'الكسور الاعتيادية (الترم الثاني)', term:2, summary:['الكسر جزء من الكل، والكسور المتكافئة لها نفس القيمة.','بنجمع ونطرح بنفس المقام.'], lessons:[
      { id:'g4u9l1', title:'كسور الوحدة وتحليل الكسور', idea:'٣/٤ = ١/٤+١/٤+١/٤.', example:{q:'٥/٨ كمجموع', steps:['٥ مرات ١/٨.'], a:'١/٨ × ٥'}, questions:[
        {text:'٣/٥ = كام مرة ١/٥؟', answer:'٣', solution:['البسط.'], marks:1},
        {text:'٢/٦ + ٣/٦', answer:'٥/٦', solution:['جمع البسط.'], marks:1}]},
      { id:'g4u9l2', title:'الأعداد الكسرية', idea:'٢/٣/٤ = ٢ + ٣/٤.', example:{q:'١/٢/٣ ككسر', steps:['١×٣+٢=٥.'], a:'٥/٣'}, questions:[
        {text:'٧/٤ كعدد كسري', answer:'١/٣/٤', solution:['٧÷٤.'], marks:2},
        {text:'٢/١/٢ ككسر', answer:'٥/٢', solution:['٢×٢+١.'], marks:1}]},
      { id:'g4u9l3', title:'الجمع والطرح', idea:'نجمع البسط ونثبّت المقام.', example:{q:'٥/٨ − ٢/٨', steps:['٥−٢.'], a:'٣/٨'}, questions:[
        {text:'٤/٩ + ٣/٩', answer:'٧/٩', solution:['٤+٣.'], marks:1},
        {text:'٧/١٠ − ٣/١٠', answer:'٤/١٠', solution:['٧−٣.'], marks:1}]},
      { id:'g4u9l4', title:'المقارنة والترتيب', idea:'نوحّد المقامات ثم نقارن.', example:{q:'٢/٣ أم ٣/٤؟', steps:['٨/١٢ و٩/١٢.'], a:'٣/٤'}, questions:[
        {text:'١/٢ أم ٢/٥؟', answer:'١/٢', solution:['٥/١٠ > ٤/١٠.'], marks:2},
        {text:'رتّب: ١/٢، ١/٤، ٣/٤', answer:'١/٤، ١/٢، ٣/٤', solution:['بنفس المقام ٤.'], marks:2}]},
      { id:'g4u9l5', title:'الكسور المتكافئة', idea:'نضرب البسط والمقام في نفس العدد.', example:{q:'٢/٣ = ؟/٩', steps:['×٣.'], a:'٦/٩'}, questions:[
        {text:'١/٢ = ؟/٨', answer:'٤/٨', solution:['×٤.'], marks:1},
        {text:'٣/٤ = ؟/١٢', answer:'٩/١٢', solution:['×٣.'], marks:1}]}
    ]},
    { id:'g4u10', title:'الكسور العشرية (الترم الثاني)', term:2, summary:['الأعشار والأجزاء من مائة وألف.','بنقارن من الجزء الصحيح ثم الأعشار.'], lessons:[
      { id:'g4u10l1', title:'الأعشار والأجزاء من مائة', idea:'٠.٧ = ٧/١٠ و٠.٤٥ = ٤٥/١٠٠.', example:{q:'٠.٨ ككسر', steps:['٨ أعشار.'], a:'٨/١٠'}, questions:[
        {text:'٣٥/١٠٠', answer:'٠.٣٥', solution:['٣٥ من مائة.'], marks:1},
        {text:'٠.٩ = كام من عشرة؟', answer:'٩', solution:['٩ أعشار.'], marks:1}]},
      { id:'g4u10l2', title:'القيمة المكانية العشرية', idea:'٠.٢٤٦: أعشار ثم مئات ثم ألوف.', example:{q:'قيمة ٧ في ٠.٣٧٨', steps:['خانة الأجزاء من مائة.'], a:'٠.٠٧'}, questions:[
        {text:'قيمة ٥ في ٠.٥٤٢', answer:'٠.٥', solution:['الأعشار.'], marks:1},
        {text:'٠.٤٠٩ ككسر', answer:'٤٠٩/١٠٠٠', solution:['٤٠٩ من ألف.'], marks:1}]},
      { id:'g4u10l3', title:'صيغ الكسور العشرية', idea:'٠.٥ = ٠.٥٠ = ٠.٥٠٠.', example:{q:'٠.٦ = ؟/١٠٠', steps:['٠.٦٠.'], a:'٦٠'}, questions:[
        {text:'٠.٢٥ = ؟/١٠٠', answer:'٢٥', solution:['٢٥ من مائة.'], marks:1},
        {text:'٠.٧ = ٠.؟', answer:'٧٠', solution:['٠.٧٠.'], marks:1}]},
      { id:'g4u10l4', title:'مقارنة الكسور العشرية', idea:'الجزء الصحيح ثم الأعشار ثم المئات.', example:{q:'٠.٧ أم ٠.٦٩؟', steps:['٧ > ٦ في الأعشار.'], a:'٠.٧'}, questions:[
        {text:'١.٢ أم ١.١٩؟', answer:'١.٢', solution:['٢ > ١.'], marks:1},
        {text:'٠.٠٥ أم ٠.٥؟', answer:'٠.٠٥ أصغر', solution:['٥ من مائة.'], marks:2}]},
      { id:'g4u10l5', title:'جمع الكسور العشرية', idea:'نحاذي الفاصلة ونحمل.', example:{q:'١.٢٥ + ٠.٤٨', steps:['٥+٨=١٣ نكتب ٣ ونحمل ١.', '٢+٤+١=٧.', '١+٠=١.'], a:'١.٧٣'}, questions:[
        {text:'٢.٥ + ١.٧', answer:'٤.٢', solution:['٥+٧=١٢ نكتب ٢ ونحمل ١.','٢+١+١=٤.'], marks:2},
        {text:'٣.٠٥ + ٢.٩٥', answer:'٦', solution:['٥+٥=١٠، ٠+٩+١=١٠، ٣+٢+١=٦.'], marks:3}]}
    ]},
    { id:'g4u11', title:'بيانات تحتوي على كسور (الترم الثاني)', term:2, summary:['بنمثل البيانات وبنقرأ القيم الكسرية.'], lessons:[
      { id:'g4u11l1', title:'التمثيل البياني بالنقاط', idea:'كل نقطة قيمة، والمتكرر بيبان أسرع.', example:{q:'١/٢، ٣/٤، ١/٢', steps:['١/٢ اتكررت.'], a:'١/٢'}, questions:[
        {text:'الأكثر: ١/٤، ٣/٤، ٣/٤', answer:'٣/٤', solution:['مرتين.'], marks:1},
        {text:'الأقل: ١/٢، ١/٤، ٣/٤', answer:'١/٤', solution:['أصغر قيمة.'], marks:1}]},
      { id:'g4u11l2', title:'تحليل التمثيل البياني', idea:'نقرأ الأكثر والأقل والفرق.', example:{q:'٣/٤ − ١/٤', steps:['٢/٤ = ١/٢.'], a:'١/٢'}, questions:[
        {text:'٥/٨ − ٢/٨', answer:'٣/٨', solution:['٥−٢.'], marks:1},
        {text:'١/٤ + ٢/٤', answer:'٣/٤', solution:['١+٢.'], marks:1}]}
    ]},
    { id:'g4u12', title:'الهندسة (الترم الثاني)', term:2, summary:['النقطة والخط والشعاع والقطعة.','الزوايا والمثلثات والتماثل.'], lessons:[
      { id:'g4u12l1', title:'النقطة والخط والشعاع والقطعة', idea:'القطعة لها طرفان، والشعاع بداية واحدة.', example:{q:'له بداية ونهاية', steps:['قطعة.'], a:'قطعة مستقيمة'}, questions:[
        {text:'الشعاع له كام بداية؟', answer:'واحدة', solution:['بيمتد في اتجاه.'], marks:1},
        {text:'الزاوية القائمة كام درجة؟', answer:'٩٠', solution:['٩٠°.'], marks:1}]},
      { id:'g4u12l2', title:'علاقة المستقيمين', idea:'متوازيان أو متعامدان.', example:{q:'زاوية ٩٠°', steps:['تعامد.'], a:'متعامدان'}, questions:[
        {text:'خطين ما بيتقاطعوش', answer:'متوازيان', solution:['مسافة ثابتة.'], marks:1},
        {text:'المستقيم له كام نقطة؟', answer:'لا نهائي', solution:['بلا نهاية.'], marks:1}]},
      { id:'g4u12l3', title:'التماثل', idea:'خط التماثل بيقسم الشكل لنصين متطابقين.', example:{q:'خطوط تماثل المربع', steps:['٤.'], a:'٤'}, questions:[
        {text:'خطوط تماثل المستطيل', answer:'٢', solution:['أفقي ورأسي.'], marks:1},
        {text:'خطوط تماثل مثلث متساوي الأضلاع', answer:'٣', solution:['من كل رأس.'], marks:1}]},
      { id:'g4u12l4', title:'تصنيف الزوايا ورسمها', idea:'حادة أقل من ٩٠، قائمة ٩٠، منفرجة أكبر.', example:{q:'١٢٠°', steps:['بين ٩٠ و١٨٠.'], a:'منفرجة'}, questions:[
        {text:'٤٥°', answer:'حادة', solution:['أقل من ٩٠.'], marks:1},
        {text:'١٨٠°', answer:'مستقيمة', solution:['خط مستقيم.'], marks:1}]},
      { id:'g4u12l5', title:'تصنيف المثلثات', idea:'بالأضلاع وبالزوايا.', example:{q:'زاوية ٩٠°', steps:['قائم.'], a:'قائم الزاوية'}, questions:[
        {text:'كل أضلاعه متساوية', answer:'متساوي الأضلاع', solution:['٣ أضلاع.'], marks:1},
        {text:'زاوية ١٢٠°', answer:'منفرج', solution:['أكبر من ٩٠.'], marks:1}]}
    ]},
    { id:'g4u13', title:'زوايا الدائرة (الترم الثاني)', term:2, summary:['الدائرة ٣٦٠°، ونصها ١٨٠°، وربعها ٩٠°.'], lessons:[
      { id:'g4u13l1', title:'الدائرة وقياسات الزوايا', idea:'الدائرة ٣٦٠ درجة.', example:{q:'ربع الدائرة', steps:['٣٦٠÷٤.'], a:'٩٠°'}, questions:[
        {text:'نص الدائرة', answer:'١٨٠°', solution:['÷٢.'], marks:1},
        {text:'٣ أرباع الدائرة', answer:'٢٧٠°', solution:['×٣÷٤.'], marks:2}]},
      { id:'g4u13l2', title:'استخدام المنقلة', idea:'المركز على رأس الزاوية.', example:{q:'قياس زاوية قائمة', steps:['الضلع على الصفر والآخر ٩٠.'], a:'٩٠°'}, questions:[
        {text:'المنقلة بتقيس إيه؟', answer:'الزوايا', solution:['بالدرجات.'], marks:1},
        {text:'زاوية أكبر من ٩٠ اسمها؟', answer:'منفرجة', solution:['٩٠–١٨٠.'], marks:1}]}
    ]}
  ],
  exams: [
    { title:'امتحان شهر أكتوبر — الصف الرابع', term:1, questions:[
      {text:'٤٦٨ + ٢٧٥ = ؟', answer:'٧٤٣', solution:['٨+٥=١٣ نكتب ٣ ونحمل ١.','٦+٧+١=١٤ نكتب ٤ ونحمل ١.','٤+٢+١=٧.'], marks:3},
      {text:'٦٠٣ − ٢٤٧ = ؟', answer:'٣٥٦', solution:['١٣−٧=٦.','٩−٤=٥.','٥−٢=٣.'], marks:3},
      {text:'ع.م.أ (١٢، ١٨)', answer:'٦', solution:['أكبر عامل مشترك.'], marks:2},
      {text:'قرّب ٤٦٧٨ لأقرب ألف', answer:'٥٠٠٠', solution:['المئات ٦.'], marks:1},
      {text:'مساحة مستطيل ٩ × ٤', answer:'٣٦', solution:['٩×٤.'], marks:1},
      {text:'٢ + ٣ × ٤', answer:'١٤', solution:['الضرب أولًا.'], marks:2},
      {text:'٣ كم = كام متر؟', answer:'٣٠٠٠', solution:['×١٠٠٠.'], marks:1},
      {text:'م.م.أ (٤، ٦)', answer:'١٢', solution:['أصغر مشترك.'], marks:1}
    ]},
    { title:'امتحان شهر نوفمبر — الصف الرابع', term:1, questions:[
      {text:'٣٤ × ٢٣ = ؟', answer:'٧٨٢', solution:['١٠٢+٦٨٠.'], marks:3},
      {text:'٨٦٤ ÷ ٤ = ؟', answer:'٢١٦', solution:['٨÷٤=٢، ٦÷٤=١ والباقي ٢، ٢٤÷٤=٦.'], marks:3},
      {text:'٥٤٣٢ − ٢٨٧٦ = ؟', answer:'٢٥٥٦', solution:['استلاف متكرر.'], marks:3},
      {text:'قدّر ٣٩ × ٢١', answer:'حوالي ٨٠٠', solution:['٤٠×٢٠.'], marks:1},
      {text:'(٥ + ٢) × ٦', answer:'٤٢', solution:['٧×٦.'], marks:2},
      {text:'هل ٢١ عدد أولي؟', answer:'لا', solution:['٣×٧.'], marks:1},
      {text:'١.٥ كم + ٧٥٠ م', answer:'٢٢٥٠ م', solution:['١٥٠٠+٧٥٠.'], marks:2},
      {text:'محيط مربع ضلعه ٧', answer:'٢٨', solution:['٧×٤.'], marks:1}
    ]},
    { title:'امتحان نصف العام — الصف الرابع', term:1, questions:[
      {text:'٤٥ × ٣٢ = ؟', answer:'١٤٤٠', solution:['٩٠+١٣٥٠.'], marks:3},
      {text:'٧٤٥ ÷ ٥ = ؟', answer:'١٤٩', solution:['١٤٩.'], marks:3},
      {text:'١٢٣ × ١١ = ؟', answer:'١٣٥٣', solution:['١٢٣+١٢٣٠.'], marks:2},
      {text:'٥٤٠٠ ÷ ٩٠٠', answer:'٦', solution:['٥٤÷٩.'], marks:1},
      {text:'مساحة مستطيل ١٠ × ٧', answer:'٧٠', solution:['١٠×٧.'], marks:1},
      {text:'٢.٥ + ١.٧', answer:'٤.٢', solution:['حمل من الأعشار.'], marks:2},
      {text:'أيهما أكبر: ٢/٣ أم ٣/٤؟', answer:'٣/٤', solution:['٨/١٢ و٩/١٢.'], marks:2},
      {text:'٣ أضعاف ١٢', answer:'٣٦', solution:['٣×١٢.'], marks:1}
    ]}
  ]
};
