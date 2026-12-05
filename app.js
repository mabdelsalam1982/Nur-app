{
'use strict';
/* ================= أدوات عامة ================= */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N = window.Native || {isNative:false};
const isNative = !!N.isNative;
const mem = {};
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return k in mem ? mem[k] : d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){ mem[k] = v; } }
};
const todayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
let toastT;
function toast(msg){ const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2800); }
function buzz(ms = 15){ try{ if(isNative && N.Haptics) N.Haptics.impact({style:'LIGHT'}); else navigator.vibrate && navigator.vibrate(ms); }catch(e){} }

/* ================= الترجمة ================= */
const T = {
ar:{
  tPrayer:'الصلاة', tQuran:'القرآن', tWird:'الورد', tQibla:'القبلة', tMore:'المزيد',
  nextPrayer:'الصلاة القادمة', iqamaIn:'الإقامة بعد', adhanAt:'الأذان', iqamaAt:'الإقامة', iqama:'الإقامة',
  tapHint:'اضغط لمعرفة المنقضي والمتبقي', sinceLine:(p, d) => `مضى على ${p} ${d}`,
  today:'اليوم', tomorrow:'غدًا', yesterday:'أمس',
  elapsedOn:p => `مضى على أذان ${p}`, remainOn:p => `متبقٍ على أذان ${p}`, smaller:'الأقل', closer:(w) => w === 'e' ? 'أنت أقرب إلى الصلاة السابقة' : 'أنت أقرب إلى الصلاة القادمة',
  iqamaRemain:(p, d) => `الإقامة لصلاة ${p} بعد ${d}`, passed:'مضى', remains:'متبقٍ',
  hr:n => n === 1 ? 'ساعة' : n === 2 ? 'ساعتان' : n <= 10 ? 'ساعات' : 'ساعة', mn:n => n === 1 ? 'دقيقة' : n === 2 ? 'دقيقتان' : n <= 10 ? 'دقائق' : 'دقيقة', and:' و',
  surahs:'السور', juzs:'الأجزاء', marks:'العلامات', searchSurah:'ابحث باسم السورة أو رقمها', loadingQ:'جارٍ تحميل المصحف…', noMarks:'لا توجد علامات بعد. اضغط على أي آية في المصحف لحفظها.', noResults:'لا توجد نتائج',
  meccan:'مكية', medinan:'مدنية', ayahs:n => `${n} آية`, page:'صفحة', juz:'الجزء', hizb:'الحزب', quarters:['','ربع','نصف','ثلاثة أرباع'],
  juzTitle:(n, nm) => `الجزء ${n} — ${nm}`, startsAt:(s, v, p) => `يبدأ من ${s} آية ${v} · صفحة ${p}`, lastRead:(s, p) => `آخر قراءة: ${s} · صفحة ${p}`, cont:'متابعة', surah:'سورة',
  nextPage:'الصفحة التالية', prevPage:'السابقة', readUpTo:'قرأت حتى هنا', reviewDone:'تمت المراجعة',
  aPlay:'▶ تلاوة من هذه الآية', aBm:'★ حفظ علامة', aUnbm:'إزالة العلامة', aCopy:'نسخ الآية', aUpto:'قرأت حتى هذه الآية', ayah:'آية',
  bmAdded:'تم حفظ العلامة', bmRemoved:'أزيلت العلامة', copied:'تم النسخ', copyFail:'تعذر النسخ', needNet:'التلاوة تحتاج اتصالًا بالإنترنت', playFail:'تعذر تشغيل التلاوة',
  khatmaDone:'مبارك! أتممت ختمة القرآن الكريم', movedPos:p => `تم نقل موضع ختمتك إلى صفحة ${p}`, loggedPages:n => `تم تسجيل ${n} صفحة في ورد اليوم`,
  todayWird:'ورد اليوم', startReading:'ابدأ القراءة', wirdDoneBtn:'أتممت الورد', wirdDone:'أتممت ورد اليوم ✓', fromTo:(a, b) => `من صفحة ${a} إلى ${b}`, next:'التالي: ',
  streak:'أيام متتالية', ofKhatma:'من الختمة', khatmas:'ختمات', last5:'آخر ٥ أسابيع', khatmaPlan:'خطة الختمة', finishIn:'أريد أن أختم خلال',
  days:n => `${n} ${n <= 10 ? 'أيام' : 'يومًا'}`, orPages:'أو عدد الصفحات يوميًا', myPos:'موضعي الحالي (رقم الصفحة)', dailyIs:n => `وردك اليومي: ${n} صفحة`, wirdAccepted:'تقبل الله، أتممت ورد اليوم',
  hifzReview:'مراجعة الحفظ', fromSurah:'من سورة', toSurah:'إلى سورة', hifzDaily:'صفحات المراجعة يوميًا', openReview:'افتح المراجعة',
  hToday:(a, b, s, len) => `مراجعة اليوم: <b>صفحة ${a} – ${b}</b> (${s}) · المحفوظ ${len} صفحة`, hDoneToday:'✓ تمت مراجعة اليوم. التالي: ', hifzOk:'بارك الله فيك، تمت المراجعة',
  qFromNorth:'اتجاه القبلة من الشمال الجغرافي', distKaaba:km => `المسافة إلى الكعبة المشرفة: ${km} كم`, startCompass:'تشغيل البوصلة',
  compassHint:'ضع الجوال مسطحًا وبعيدًا عن المعادن، وحرّكه على شكل رقم ٨ لمعايرة البوصلة.', facing:'أنت في اتجاه القبلة ✓', turnR:'استدر يمينًا ', turnL:'استدر يسارًا ',
  noHeading:'لم تصل قراءة البوصلة. استخدم الزاوية أعلاه مع بوصلة الجوال.', noCompass:'البوصلة غير متاحة هنا — اتجه بالزاوية الموضحة من الشمال.',
  N:'ش', E:'شرق', S:'ج', W:'غرب',
  azkar:'الأذكار', tasbih:'التسبيح', settings:'الإعدادات', times:n => `${n} مرات`, loading:'جارٍ التحميل…',
  reset:'تصفير', of:n => `من ${n}`, noLimit:'بلا حد', totalT:n => `إجمالي تسبيحاتك: ${n}`, tbDone:n => `أتممت ${n} — بارك الله فيك`,
  language:'اللغة', locMethod:'الموقع وطريقة الحساب', autoLoc:'تحديد موقعي تلقائيًا', addCity:'+ إضافة مدينة', chooseCity:'المدينة', calcMethod:'طريقة الحساب',
  asrLbl:'العصر', shafi:'الجمهور (شافعي/مالكي/حنبلي)', hanafi:'حنفي', hijriAdj:'تعديل التاريخ الهجري', noAdj:'بدون تعديل',
  iqamaTitle:'الإقامة (دقائق بعد الأذان)', notifs:'التنبيهات', nAdhan:'تنبيه الأذان', nIqama:'تنبيه الإقامة', preRemind:'تذكير قبل الأذان', none:'بدون', minN:n => `${n} دقيقة`,
  adhanSound:'صوت الأذان داخل التطبيق', curSound:n => 'الصوت الحالي: ' + n, defSound:'الافتراضي: نغمة تنبيه هادئة', testSound:'تجربة الصوت', stop:'إيقاف', allowNotif:'السماح بالإشعارات',
  testNotif:'إرسال إشعار تجريبي بعد ٥ ثوانٍ', testSent:'أغلق الشاشة الآن — سيصل الإشعار بعد ٥ ثوانٍ',
  nativeOk:n => `تمت جدولة ${n} تنبيهًا للأيام السبعة القادمة، وتظهر على شاشة القفل وفي ستارة الإشعارات. افتح التطبيق مرة أسبوعيًا لتجديدها.`,
  nativeHint:'التنبيهات تظهر على شاشة القفل وفي الستارة حتى والتطبيق مغلق. لو لم تظهر على شاشة القفل: الإعدادات ← الإشعارات ← شاشة القفل ← إظهار كل المحتوى، واستثنِ التطبيق من تحسين البطارية.',
  webHint:'في نسخة المتصفح يعمل الأذان والتطبيق مفتوح. نسخة الأندرويد (APK) تنبّه على شاشة القفل حتى والتطبيق مغلق.', schedFail:'تعذرت جدولة التنبيهات: ',
  mushafLook:'المصحف والمظهر', reciter:'القارئ', fontSize:'حجم خط المصحف', theme:'المظهر', auto:'تلقائي', light:'فاتح', dark:'داكن',
  version:'نور · الإصدار 1.1 · المواقيت تُحسب على جهازك دون إنترنت',
  notifDenied:'لم يتم السماح بالإشعارات', exactAsk:'فعّل "المنبهات والتذكيرات" ليصل الأذان في وقته بالضبط', notifOn:'تم تفعيل التنبيهات', permFail:'تعذر طلب الإذن',
  webNotifOn:'تم تفعيل الإشعارات (أبقِ التطبيق مفتوحًا في الخلفية)', noNotifApi:'المتصفح لا يدعم الإشعارات هنا', bellOn:'تم تفعيل التنبيه', bellOff:'تم إيقاف التنبيه',
  locating:'جارٍ تحديد الموقع…', located:p => 'تم تحديد الموقع: ' + p, locFail:'تعذر تحديد الموقع، اختر مدينتك أو أضفها من الإعدادات', myLoc:'موقعي', chosen:p => 'تم اختيار ' + p,
  locSheet:p => 'الموقع: ' + p, gpsOpt:'📍 تحديد موقعي تلقائيًا', listOpt:'اختيار مدينة من القائمة', addOpt:'+ إضافة مدينة جديدة',
  gSA:'السعودية', gEG:'مصر', gGulf:'الخليج والعالم', gMine:'مدني المضافة',
  acTitle:'إضافة مدينة', acName:'اسم المدينة', acSearch:'بحث', acSearchHint:'ابحث بالاسم (يحتاج إنترنت) أو أدخل الإحداثيات يدويًا', acLat:'خط العرض', acLng:'خط الطول',
  acPaste:'يمكنك لصق الإحداثيات من خرائط جوجل مثل: 24.71, 46.67', acTz:'المنطقة الزمنية', acUseGps:'📍 استخدم موقعي الحالي', acSave:'حفظ المدينة', acCancel:'إلغاء',
  acNeed:'أدخل الاسم والإحداثيات بشكل صحيح', acSaved:n => `تمت إضافة ${n}`, acNoRes:'لا نتائج، جرّب اسمًا آخر أو أدخل الإحداثيات', acOffline:'البحث غير متاح هنا، أدخل الإحداثيات يدويًا', acSearching:'جارٍ البحث…',
  delCity:'حذف', deleted:'تم الحذف',
  adhanNow:p => 'حان الآن موعد أذان ' + p, adhanBody:pl => 'الله أكبر، الله أكبر — ' + pl, sunriseT:'الشروق', sunriseB:pl => 'وقت الشروق في ' + pl,
  iqamaT:p => 'إقامة صلاة ' + p, iqamaB:'أقيمت الصلاة، استووا واعتدلوا', preT:p => 'اقترب أذان ' + p, preB:n => `بعد ${n} دقائق`,
  testT:'تجربة إشعار نور', testB:'لو ظهر هذا على شاشة القفل فالتنبيهات تعمل ✓', hintLoc:'اضغط على اسم المدينة أعلاه لتحديد موقعك',
  fileSaved:'تم حفظ صوت الأذان', fileFail:'تعذر حفظ الملف', loadFail:'تعذر تحميل المصحف', h:'س', m:'د'
},
en:{
  tPrayer:'Prayer', tQuran:'Quran', tWird:'Wird', tQibla:'Qibla', tMore:'More',
  nextPrayer:'Next prayer', iqamaIn:'Iqama in', adhanAt:'Adhan', iqamaAt:'Iqama', iqama:'Iqama',
  tapHint:'Tap for elapsed & remaining', sinceLine:(p, d) => `${d} since ${p}`,
  today:'Today', tomorrow:'Tomorrow', yesterday:'Yesterday',
  elapsedOn:p => `Since ${p} adhan`, remainOn:p => `Until ${p} adhan`, smaller:'Shorter', closer:w => w === 'e' ? 'You are closer to the previous prayer' : 'You are closer to the next prayer',
  iqamaRemain:(p, d) => `${p} iqama in ${d}`, passed:'Elapsed', remains:'Remaining',
  hr:n => n === 1 ? 'hr' : 'hrs', mn:n => 'min', and:' ',
  surahs:'Surahs', juzs:'Juz', marks:'Bookmarks', searchSurah:'Search surah by name or number', loadingQ:'Loading the Mushaf…', noMarks:'No bookmarks yet. Tap any ayah in the Mushaf to save it.', noResults:'No results',
  meccan:'Meccan', medinan:'Medinan', ayahs:n => `${n} ayahs`, page:'Page', juz:'Juz', hizb:'Hizb', quarters:['','¼','½','¾'],
  juzTitle:(n, nm) => `Juz ${n} — ${nm}`, startsAt:(s, v, p) => `Starts at ${s} ${v} · page ${p}`, lastRead:(s, p) => `Last read: ${s} · page ${p}`, cont:'Continue', surah:'Surah',
  nextPage:'Next page', prevPage:'Previous', readUpTo:'Read up to here', reviewDone:'Review done',
  aPlay:'▶ Recite from this ayah', aBm:'★ Bookmark', aUnbm:'Remove bookmark', aCopy:'Copy ayah', aUpto:'I read up to this ayah', ayah:'Ayah',
  bmAdded:'Bookmark saved', bmRemoved:'Bookmark removed', copied:'Copied', copyFail:'Copy failed', needNet:'Recitation needs an internet connection', playFail:'Could not play recitation',
  khatmaDone:'Mabrook! You completed a full Khatma', movedPos:p => `Khatma position moved to page ${p}`, loggedPages:n => `${n} pages added to today's wird`,
  todayWird:"Today's wird", startReading:'Start reading', wirdDoneBtn:'Mark as done', wirdDone:"Today's wird done ✓", fromTo:(a, b) => `Pages ${a} to ${b}`, next:'Next: ',
  streak:'Day streak', ofKhatma:'of Khatma', khatmas:'Khatmas', last5:'Last 5 weeks', khatmaPlan:'Khatma plan', finishIn:'I want to finish in',
  days:n => `${n} days`, orPages:'Or pages per day', myPos:'My current page', dailyIs:n => `Daily wird: ${n} pages`, wirdAccepted:"May Allah accept it — today's wird is done",
  hifzReview:'Memorization review', fromSurah:'From surah', toSurah:'To surah', hifzDaily:'Review pages per day', openReview:'Open review',
  hToday:(a, b, s, len) => `Today's review: <b>pages ${a} – ${b}</b> (${s}) · memorized ${len} pages`, hDoneToday:'✓ Reviewed today. Next: ', hifzOk:'Well done, review complete',
  qFromNorth:'Qibla direction from true north', distKaaba:km => `Distance to the Kaaba: ${km} km`, startCompass:'Start compass',
  compassHint:'Hold the phone flat, away from metal, and move it in a figure 8 to calibrate.', facing:'You are facing the Qibla ✓', turnR:'Turn right ', turnL:'Turn left ',
  noHeading:'No compass reading. Use the angle above with your phone compass.', noCompass:'Compass not available here — use the angle from north.',
  N:'N', E:'E', S:'S', W:'W',
  azkar:'Adhkar', tasbih:'Tasbih', settings:'Settings', times:n => `${n} times`, loading:'Loading…',
  reset:'Reset', of:n => `of ${n}`, noLimit:'No limit', totalT:n => `Total tasbih: ${n}`, tbDone:n => `Completed ${n} — barakAllahu feek`,
  language:'Language', locMethod:'Location & calculation', autoLoc:'Detect my location', addCity:'+ Add city', chooseCity:'City', calcMethod:'Calculation method',
  asrLbl:'Asr', shafi:'Standard (Shafi/Maliki/Hanbali)', hanafi:'Hanafi', hijriAdj:'Hijri date adjustment', noAdj:'No adjustment',
  iqamaTitle:'Iqama (minutes after adhan)', notifs:'Notifications', nAdhan:'Adhan alert', nIqama:'Iqama alert', preRemind:'Reminder before adhan', none:'None', minN:n => `${n} min`,
  adhanSound:'In-app adhan sound', curSound:n => 'Current sound: ' + n, defSound:'Default: gentle chime', testSound:'Test sound', stop:'Stop', allowNotif:'Allow notifications',
  testNotif:'Send a test notification in 5 seconds', testSent:'Lock your screen now — it arrives in 5 seconds',
  nativeOk:n => `${n} alerts scheduled for the next 7 days, shown on the lock screen and notification shade. Open the app weekly to renew them.`,
  nativeHint:'Alerts show on the lock screen and notification shade even when the app is closed. If not on the lock screen: Settings → Notifications → Lock screen → Show all content, and exclude the app from battery optimization.',
  webHint:'In the browser version the adhan plays while the app is open. The Android APK alerts on the lock screen even when closed.', schedFail:'Could not schedule alerts: ',
  mushafLook:'Mushaf & appearance', reciter:'Reciter', fontSize:'Mushaf font size', theme:'Theme', auto:'Auto', light:'Light', dark:'Dark',
  version:'Nur · v1.1 · Prayer times are calculated on your device, offline',
  notifDenied:'Notifications not allowed', exactAsk:'Enable "Alarms & reminders" so the adhan arrives on time', notifOn:'Notifications enabled', permFail:'Could not request permission',
  webNotifOn:'Notifications enabled (keep the app open in the background)', noNotifApi:'Notifications are not supported here', bellOn:'Alert enabled', bellOff:'Alert disabled',
  locating:'Locating…', located:p => 'Location set: ' + p, locFail:'Could not get location — choose or add your city in Settings', myLoc:'My location', chosen:p => p + ' selected',
  locSheet:p => 'Location: ' + p, gpsOpt:'📍 Detect my location', listOpt:'Choose a city from the list', addOpt:'+ Add a new city',
  gSA:'Saudi Arabia', gEG:'Egypt', gGulf:'Gulf & world', gMine:'My cities',
  acTitle:'Add a city', acName:'City name', acSearch:'Search', acSearchHint:'Search by name (needs internet) or enter coordinates manually', acLat:'Latitude', acLng:'Longitude',
  acPaste:'You can paste coordinates from Google Maps, e.g. 24.71, 46.67', acTz:'Time zone', acUseGps:'📍 Use my current location', acSave:'Save city', acCancel:'Cancel',
  acNeed:'Enter a valid name and coordinates', acSaved:n => `${n} added`, acNoRes:'No results — try another name or enter coordinates', acOffline:'Search is unavailable here — enter coordinates manually', acSearching:'Searching…',
  delCity:'Delete', deleted:'Deleted',
  adhanNow:p => `It's time for ${p} adhan`, adhanBody:pl => 'Allahu Akbar — ' + pl, sunriseT:'Sunrise', sunriseB:pl => 'Sunrise in ' + pl,
  iqamaT:p => `${p} iqama`, iqamaB:'The prayer is starting — straighten the rows', preT:p => `${p} adhan is near`, preB:n => `In ${n} minutes`,
  testT:'Nur test notification', testB:'If you see this on the lock screen, alerts work ✓', hintLoc:'Tap the city name above to set your location',
  fileSaved:'Adhan sound saved', fileFail:'Could not save the file', loadFail:'Could not load the Mushaf', h:'h', m:'m'
}};
let L = 'ar';
const t = (k, ...a) => { const v = (T[L][k] ?? T.ar[k]); return typeof v === 'function' ? v(...a) : v; };
const num = n => L === 'ar' ? Number(n).toLocaleString('ar-EG', {useGrouping:false}) : String(n);
const loc = () => L === 'ar' ? 'ar-EG' : 'en-US';

/* ================= البيانات الثابتة ================= */
// [عربي، إنجليزي، عرض، طول، المنطقة الزمنية، طريقة الحساب، مجموعة]
const R = 'Asia/Riyadh', C = 'Africa/Cairo', UQ = 'UmmAlQura', EGM = 'Egyptian', MWL = 'MuslimWorldLeague';
const CITIES = [
  ['الرياض','Riyadh',24.7136,46.6753,R,UQ,'SA'],['جدة','Jeddah',21.4858,39.1925,R,UQ,'SA'],['مكة المكرمة','Makkah',21.3891,39.8579,R,UQ,'SA'],
  ['المدينة المنورة','Madinah',24.5247,39.5692,R,UQ,'SA'],['الدمام','Dammam',26.4207,50.0888,R,UQ,'SA'],['الخبر','Khobar',26.2172,50.1971,R,UQ,'SA'],
  ['الظهران','Dhahran',26.2361,50.0393,R,UQ,'SA'],['الجبيل','Jubail',27.0046,49.646,R,UQ,'SA'],['الأحساء (الهفوف)','Al-Ahsa (Hofuf)',25.3833,49.5864,R,UQ,'SA'],
  ['القطيف','Qatif',26.5652,50.0124,R,UQ,'SA'],['حفر الباطن','Hafar Al-Batin',28.4328,45.9708,R,UQ,'SA'],['بريدة','Buraidah',26.3592,43.9818,R,UQ,'SA'],
  ['عنيزة','Unaizah',26.0843,43.9935,R,UQ,'SA'],['الرس','Ar Rass',25.8694,43.4973,R,UQ,'SA'],['حائل','Hail',27.5114,41.7208,R,UQ,'SA'],
  ['تبوك','Tabuk',28.3838,36.555,R,UQ,'SA'],['أبها','Abha',18.2164,42.5053,R,UQ,'SA'],['خميس مشيط','Khamis Mushait',18.3,42.7333,R,UQ,'SA'],
  ['جازان','Jazan',16.8892,42.5511,R,UQ,'SA'],['نجران','Najran',17.4917,44.1322,R,UQ,'SA'],['شرورة','Sharurah',17.4667,47.1167,R,UQ,'SA'],
  ['الباحة','Al Baha',20.0129,41.4677,R,UQ,'SA'],['الطائف','Taif',21.2703,40.4158,R,UQ,'SA'],['ينبع','Yanbu',24.089,38.0637,R,UQ,'SA'],
  ['العلا','AlUla',26.6085,37.9232,R,UQ,'SA'],['عرعر','Arar',30.9753,41.0381,R,UQ,'SA'],['سكاكا','Sakaka',29.9697,40.2064,R,UQ,'SA'],
  ['القريات','Al Qurayyat',31.3317,37.3428,R,UQ,'SA'],['رفحاء','Rafha',29.6202,43.4948,R,UQ,'SA'],['الخرج','Al Kharj',24.1556,47.3122,R,UQ,'SA'],
  ['المجمعة','Al Majmaah',25.9036,45.3456,R,UQ,'SA'],['الزلفي','Az Zulfi',26.2994,44.8154,R,UQ,'SA'],['الدوادمي','Ad Dawadmi',24.5077,44.3924,R,UQ,'SA'],
  ['وادي الدواسر','Wadi Ad-Dawasir',20.45,44.7833,R,UQ,'SA'],['بيشة','Bisha',19.9874,42.6052,R,UQ,'SA'],['رابغ','Rabigh',22.7986,39.0349,R,UQ,'SA'],
  ['القنفذة','Al Qunfudhah',19.1264,41.0789,R,UQ,'SA'],['ضباء','Duba',27.3513,35.6901,R,UQ,'SA'],
  ['القاهرة','Cairo',30.0444,31.2357,C,EGM,'EG'],['الجيزة','Giza',30.0131,31.2089,C,EGM,'EG'],['الإسكندرية','Alexandria',31.2001,29.9187,C,EGM,'EG'],
  ['شبرا الخيمة','Shubra El Kheima',30.1286,31.2422,C,EGM,'EG'],['بورسعيد','Port Said',31.2653,32.3019,C,EGM,'EG'],['السويس','Suez',29.9668,32.5498,C,EGM,'EG'],
  ['الإسماعيلية','Ismailia',30.5965,32.2715,C,EGM,'EG'],['الزقازيق','Zagazig',30.5877,31.502,C,EGM,'EG'],['فاقوس','Faqous',30.7283,31.7967,C,EGM,'EG'],
  ['بلبيس','Belbeis',30.4204,31.5626,C,EGM,'EG'],['العاشر من رمضان','10th of Ramadan',30.2925,31.7417,C,EGM,'EG'],['المنصورة','Mansoura',31.0409,31.3785,C,EGM,'EG'],
  ['دمياط','Damietta',31.4165,31.8133,C,EGM,'EG'],['طنطا','Tanta',30.7865,31.0004,C,EGM,'EG'],['المحلة الكبرى','El Mahalla El Kubra',30.9697,31.1681,C,EGM,'EG'],
  ['كفر الشيخ','Kafr El Sheikh',31.1107,30.9388,C,EGM,'EG'],['بنها','Banha',30.466,31.1858,C,EGM,'EG'],['شبين الكوم','Shebin El Kom',30.5594,31.0119,C,EGM,'EG'],
  ['دمنهور','Damanhour',31.0341,30.4682,C,EGM,'EG'],['مرسى مطروح','Marsa Matrouh',31.3543,27.2373,C,EGM,'EG'],['الفيوم','Faiyum',29.3084,30.8428,C,EGM,'EG'],
  ['بني سويف','Beni Suef',29.0661,31.0994,C,EGM,'EG'],['المنيا','Minya',28.1099,30.7503,C,EGM,'EG'],['أسيوط','Asyut',27.1809,31.1837,C,EGM,'EG'],
  ['سوهاج','Sohag',26.5591,31.6957,C,EGM,'EG'],['قنا','Qena',26.1551,32.716,C,EGM,'EG'],['الأقصر','Luxor',25.6872,32.6396,C,EGM,'EG'],
  ['أسوان','Aswan',24.0889,32.8998,C,EGM,'EG'],['الغردقة','Hurghada',27.2579,33.8116,C,EGM,'EG'],['شرم الشيخ','Sharm El Sheikh',27.9158,34.33,C,EGM,'EG'],
  ['العريش','El Arish',31.1316,33.7984,C,EGM,'EG'],['الخارجة','Kharga',25.439,30.5586,C,EGM,'EG'],
  ['دبي','Dubai',25.2048,55.2708,'Asia/Dubai','Dubai','GW'],['أبوظبي','Abu Dhabi',24.4539,54.3773,'Asia/Dubai','Dubai','GW'],['الكويت','Kuwait City',29.3759,47.9774,'Asia/Kuwait','Kuwait','GW'],
  ['الدوحة','Doha',25.2854,51.531,'Asia/Qatar','Qatar','GW'],['المنامة','Manama',26.2285,50.586,'Asia/Bahrain',UQ,'GW'],['مسقط','Muscat',23.588,58.3829,'Asia/Muscat',MWL,'GW'],
  ['عمّان','Amman',31.9454,35.9284,'Asia/Amman',MWL,'GW'],['القدس','Jerusalem',31.7683,35.2137,'Asia/Jerusalem',MWL,'GW'],['بيروت','Beirut',33.8938,35.5018,'Asia/Beirut',MWL,'GW'],
  ['دمشق','Damascus',33.5138,36.2765,'Asia/Damascus',MWL,'GW'],['بغداد','Baghdad',33.3152,44.3661,'Asia/Baghdad',MWL,'GW'],['الخرطوم','Khartoum',15.5007,32.5599,'Africa/Khartoum',EGM,'GW'],
  ['إسطنبول','Istanbul',41.0082,28.9784,'Europe/Istanbul','Turkey','GW'],['لندن','London',51.5074,-0.1278,'Europe/London','MoonsightingCommittee','GW'],['نيويورك','New York',40.7128,-74.006,'America/New_York','NorthAmerica','GW']
];
const CC = {sa:[R,UQ],eg:[C,EGM],ae:['Asia/Dubai','Dubai'],kw:['Asia/Kuwait','Kuwait'],qa:['Asia/Qatar','Qatar'],bh:['Asia/Bahrain',UQ],om:['Asia/Muscat',MWL],
  jo:['Asia/Amman',MWL],ps:['Asia/Hebron',MWL],lb:['Asia/Beirut',MWL],sy:['Asia/Damascus',MWL],iq:['Asia/Baghdad',MWL],ye:['Asia/Aden',UQ],sd:['Africa/Khartoum',EGM],
  ly:['Africa/Tripoli',EGM],tn:['Africa/Tunis',MWL],dz:['Africa/Algiers',MWL],ma:['Africa/Casablanca',MWL],tr:['Europe/Istanbul','Turkey'],pk:['Asia/Karachi','Karachi'],
  in:['Asia/Kolkata','Karachi'],bd:['Asia/Dhaka','Karachi'],id:['Asia/Jakarta','Singapore'],my:['Asia/Kuala_Lumpur','Singapore'],sg:['Asia/Singapore','Singapore'],
  gb:['Europe/London','MoonsightingCommittee'],fr:['Europe/Paris',MWL],de:['Europe/Berlin',MWL],it:['Europe/Rome',MWL],es:['Europe/Madrid',MWL],us:[null,'NorthAmerica'],ca:[null,'NorthAmerica']};
const TZS = [...new Set([Intl.DateTimeFormat().resolvedOptions().timeZone || R, R, C, ...Object.values(CC).map(v => v[0]).filter(Boolean), 'America/New_York','America/Chicago','America/Los_Angeles','America/Toronto','Australia/Sydney'])];
const METHODS = {UmmAlQura:['أم القرى (السعودية)','Umm al-Qura (Saudi)'],Egyptian:['الهيئة المصرية العامة للمساحة','Egyptian General Authority'],MuslimWorldLeague:['رابطة العالم الإسلامي','Muslim World League'],
  Karachi:['جامعة العلوم الإسلامية - كراتشي','Univ. of Islamic Sciences, Karachi'],Dubai:['دبي','Dubai'],Kuwait:['الكويت','Kuwait'],Qatar:['قطر','Qatar'],Turkey:['تركيا (ديانت)','Turkey (Diyanet)'],
  NorthAmerica:['أمريكا الشمالية (ISNA)','North America (ISNA)'],MoonsightingCommittee:['لجنة رؤية الهلال','Moonsighting Committee'],Singapore:['سنغافورة','Singapore']};
const PRAYERS = [{k:'fajr',ar:'الفجر',en:'Fajr'},{k:'sunrise',ar:'الشروق',en:'Sunrise'},{k:'dhuhr',ar:'الظهر',en:'Dhuhr'},{k:'asr',ar:'العصر',en:'Asr'},{k:'maghrib',ar:'المغرب',en:'Maghrib'},{k:'isha',ar:'العشاء',en:'Isha'}];
const FARD = PRAYERS.filter(p => p.k !== 'sunrise');
const pn = p => p[L];
const ICONS = {
  fajr:'<path d="M4 18h16v2H4zm8-9a6 6 0 0 1 6 6H6a6 6 0 0 1 6-6zm-1-6h2v3h-2zM4.2 6.6l1.4-1.4 2.1 2.1-1.4 1.4zm12.1.7 2.1-2.1 1.4 1.4-2.1 2.1z"/>',
  sunrise:'<path d="M3 18h18v2H3zm9-8a5 5 0 0 1 5 5H7a5 5 0 0 1 5-5zm-1-8h2v4l2-2 1.4 1.4L12 9.8 7.6 5.4 9 4l2 2z"/>',
  dhuhr:'<circle cx="12" cy="12" r="4.5"/><path d="M11 1h2v3h-2zm0 19h2v3h-2zM1 11h3v2H1zm19 0h3v2h-3zM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4zm12.1 12.1 1.4-1.4 2.1 2.1-1.4 1.4zm0-11.4 2.1-2.1 1.4 1.4-2.1 2.1zM4.2 18.4l2.1-2.1 1.4 1.4-2.1 2.1z"/>',
  asr:'<circle cx="10" cy="10" r="4"/><path d="M9 1h2v3H9zM1 9h3v2H1zm2.2-5.4 1.4-1.4 2.1 2.1-1.4 1.4zM16 13a5 5 0 0 1 4.9 4H22v2H8v-2h3.1A5 5 0 0 1 16 13z"/>',
  maghrib:'<path d="M3 16h18v2H3zm9-7a6 6 0 0 1 6 6H6a6 6 0 0 1 6-6zm-1 11h2l-1 2z"/><path d="M11 3h2v3h-2zM4.2 6.6l1.4-1.4 2.1 2.1-1.4 1.4zm12.1.7 2.1-2.1 1.4 1.4-2.1 2.1z"/>',
  isha:'<path d="M14.5 2.5A9.5 9.5 0 1 0 21.5 17 7.5 7.5 0 0 1 14.5 2.5z"/><circle cx="18" cy="5" r="1"/><circle cx="21" cy="9" r=".8"/>'
};
const BELL = '<svg viewBox="0 0 24 24"><path d="M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.8V3a1.5 1.5 0 0 0-3 0v1.2A7 7 0 0 0 5 11v5l-2 2v1h18v-1z"/></svg>';
const BELL_OFF = '<svg viewBox="0 0 24 24"><path d="M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.8V3a1.5 1.5 0 0 0-3 0v1.2a6.6 6.6 0 0 0-2 .9L19 15.6zM3.3 2.6 2 3.9l3.4 3.4A7 7 0 0 0 5 11v5l-2 2v1h14.1l2 2 1.3-1.3z"/></svg>';
const SKIES = {fajr:['#2b3a67','#e8a87c'],sunrise:['#4f8fd6','#f7d9a8'],dhuhr:['#1f6fb5','#8fcaf2'],asr:['#c9792f','#f3cd7d'],maghrib:['#5b2a58','#ef7f55'],isha:['#0b1430','#2c3566'],none:['#0b1430','#2c3566']};
const RECITERS = {Alafasy_128kbps:['مشاري العفاسي','Mishary Alafasy'],Husary_128kbps:['محمود خليل الحصري','Mahmoud Khalil Al-Husary'],Minshawy_Murattal_128kbps:['محمد صديق المنشاوي','Muhammad Siddiq Al-Minshawi'],
  Abdul_Basit_Murattal_192kbps:['عبد الباسط عبد الصمد','Abdul Basit Abdul Samad'],'Abdurrahmaan_As-Sudais_192kbps':['عبد الرحمن السديس','Abdurrahman As-Sudais'],Maher_AlMuaiqly_64kbps:['ماهر المعيقلي','Maher Al-Muaiqly'],Ghamadi_40kbps:['سعد الغامدي','Saad Al-Ghamdi']};

/* ================= الإعدادات والحالة ================= */
const DEF = {city:'b:0', lat:24.7136, lng:46.6753, tz:R, place:'الرياض', placeEn:'Riyadh', method:UQ, madhab:'shafi', hijAdj:0, lang:'ar', custom:[],
  iq:{fajr:25,dhuhr:20,asr:20,maghrib:10,isha:20}, nAdhan:true, nIqama:true, nPre:0, bells:{fajr:true,dhuhr:true,asr:true,maghrib:true,isha:true,sunrise:false},
  reciter:'Alafasy_128kbps', qSize:26, theme:'auto', adhanName:''};
const S = Object.assign({}, DEF, store.get('nur.s', {}));
S.iq = Object.assign({}, DEF.iq, S.iq); S.bells = Object.assign({}, DEF.bells, S.bells);
if(typeof S.city === 'number') S.city = S.city < 0 ? 'gps' : 'b:0';
if(!Array.isArray(S.custom)) S.custom = [];
L = S.lang === 'en' ? 'en' : 'ar';
const D = Object.assign({wird:{pos:1, daily:20, log:{}, khatmas:0}, hifz:{from:78, to:114, daily:3, pos:0, last:''}, bm:[], last:null, tb:{z:0, n:0, goal:33, total:0}, az:{}}, store.get('nur.d', {}));
const saveS = () => { store.set('nur.s', S); schedule(); };
const saveD = () => store.set('nur.d', D);
const placeName = () => S.city === 'gps' ? (S.place && S.place !== 'gps' ? (L === 'ar' ? S.place : (S.placeEn || S.place)) : t('myLoc')) : (L === 'ar' ? S.place : (S.placeEn || S.place));

function applyTheme(){ const r = document.documentElement; if(S.theme === 'auto') r.removeAttribute('data-theme'); else r.dataset.theme = S.theme; }
function applyLang(){
  const r = document.documentElement; r.lang = L; r.dir = L === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  document.querySelectorAll('[data-tp]').forEach(e => { e.placeholder = t(e.dataset.tp); });
  $('langBtn').textContent = L === 'ar' ? 'EN' : 'ع';
  document.title = L === 'ar' ? 'نور - مواقيت وقرآن' : 'Nur - Prayer & Quran';
  document.querySelectorAll('#langSeg button').forEach(b => b.classList.toggle('on', b.dataset.l === L));
}
applyTheme(); applyLang();

/* ================= حساب المواقيت ================= */
const fmtT = d => new Intl.DateTimeFormat(loc(), {hour:'numeric', minute:'2-digit', timeZone:S.tz}).format(d);
function hijriParts(d){
  const x = new Date(d.getTime() + S.hijAdj * 864e5);
  try{
    const p = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {day:'numeric', month:'numeric', year:'numeric', timeZone:S.tz}).formatToParts(x);
    const g = k => +p.find(e => e.type === k).value;
    return {m:g('month'), txt:new Intl.DateTimeFormat(L === 'ar' ? 'ar-SA-u-ca-islamic-umalqura' : 'en-u-ca-islamic-umalqura', {day:'numeric', month:'long', year:'numeric', timeZone:S.tz}).format(x)};
  }catch(e){ return {m:0, txt:''}; }
}
function localDateIn(tz, base = new Date()){
  const p = new Intl.DateTimeFormat('en-CA', {timeZone:tz, year:'numeric', month:'2-digit', day:'2-digit'}).format(base).split('-');
  return new Date(+p[0], +p[1]-1, +p[2], 12);
}
function times(date){
  const a = window.adhan;
  const params = (a.CalculationMethod[S.method] || a.CalculationMethod.UmmAlQura)();
  params.madhab = S.madhab === 'hanafi' ? a.Madhab.Hanafi : a.Madhab.Shafi;
  if(S.method === 'UmmAlQura' && hijriParts(date).m === 9) params.ishaInterval = 120;
  if(Math.abs(S.lat) > 48) params.highLatitudeRule = a.HighLatitudeRule.recommended(new a.Coordinates(S.lat, S.lng));
  return new a.PrayerTimes(new a.Coordinates(S.lat, S.lng), date, params);
}
function events(fromDay, days){
  const out = [];
  for(let i = 0; i < days; i++){
    const d = new Date(fromDay); d.setDate(d.getDate() + i);
    const pt = times(d);
    PRAYERS.forEach(p => {
      const tm = pt[p.k];
      out.push({p, k:p.k, kind:'adhan', t:tm});
      if(p.k !== 'sunrise'){
        out.push({p, k:p.k, kind:'iqama', t:new Date(tm.getTime() + S.iq[p.k]*6e4)});
        if(S.nPre) out.push({p, k:p.k, kind:'pre', t:new Date(tm.getTime() - S.nPre*6e4)});
      }
    });
  }
  return out;
}
function durText(ms){
  const tot = Math.max(0, Math.round(ms/6e4)), h = Math.floor(tot/60), m = tot % 60;
  const parts = [];
  const one = (n, k) => L === 'ar' && (n === 1 || n === 2) ? t(k, n) : num(n) + ' ' + t(k, n);
  if(h) parts.push(one(h, 'hr'));
  if(m || !h) parts.push(one(m, 'mn'));
  return parts.join(t('and'));
}
const clock = ms => { const h = Math.floor(ms/36e5), m = Math.floor(ms%36e5/6e4), s = Math.floor(ms%6e4/1e3); return [h, m, s].map(v => String(v).padStart(2,'0')).join(':'); };
// السابقة والقادمة من الفروض الخمسة
function span(now = Date.now()){
  const today = localDateIn(S.tz), y = new Date(today), tm = new Date(today);
  y.setDate(y.getDate() - 1); tm.setDate(tm.getDate() + 1);
  const pt = times(today);
  const list = [{p:FARD[4], t:times(y).isha}, ...FARD.map(p => ({p, t:pt[p.k]})), {p:FARD[0], t:times(tm).fajr}];
  let i = list.findIndex(x => x.t.getTime() > now);
  return {prev:list[i-1], next:list[i], pt};
}

/* ================= شاشة الصلاة ================= */
let dayOff = 0;
function renderPrayer(){
  const base = localDateIn(S.tz); base.setDate(base.getDate() + dayOff);
  const pt = times(base);
  const cur = dayOff === 0 ? pt.currentPrayer() : 'x';
  $('dayLbl').textContent = dayOff === 0 ? t('today') : dayOff === 1 ? t('tomorrow') : dayOff === -1 ? t('yesterday') :
    new Intl.DateTimeFormat(loc(), {weekday:'long', day:'numeric', month:'long'}).format(base);
  $('plist').innerHTML = PRAYERS.map(p => {
    const tm = pt[p.k], on = S.bells[p.k];
    const iq = p.k === 'sunrise' ? '' : `<small>${t('iqama')} ${fmtT(new Date(tm.getTime() + S.iq[p.k]*6e4))}</small>`;
    return `<li class="${cur === p.k ? 'now' : ''}" data-row="${p.k}"><span class="pic"><svg viewBox="0 0 24 24">${ICONS[p.k]}</svg></span>
      <span class="pn">${pn(p)}${iq}</span><span class="pt">${fmtT(tm)}</span>
      <button class="bell ${on ? 'on' : ''}" data-b="${p.k}" aria-label="${pn(p)}">${on ? BELL : BELL_OFF}</button></li>`;
  }).join('');
  $('hijri').textContent = hijriParts(base).txt;
  $('greg').textContent = new Intl.DateTimeFormat(loc(), {weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(base);
  $('locName').textContent = placeName();
  tick();
}
function tick(){
  const now = Date.now(), {prev, next, pt} = span(now);
  let lbl = t('nextPrayer'), name = pn(next.p), target = next.t, isIq = false;
  const iq = prev.t.getTime() + S.iq[prev.p.k]*6e4;
  if(iq > now){ lbl = t('iqamaIn'); name = pn(prev.p); target = new Date(iq); isIq = true; }
  $('nextLbl').textContent = lbl; $('nextName').textContent = name;
  $('countdown').textContent = clock(Math.max(0, target - now));
  $('nextAt').textContent = (isIq ? t('iqamaAt') : t('adhanAt')) + ' ' + fmtT(target);
  $('sinceLine').textContent = t('sinceLine', pn(prev.p), clock(now - prev.t));
  const sk = SKIES[pt.currentPrayer()] || SKIES.isha;
  const sky = $('sky'); sky.style.setProperty('--s1', sk[0]); sky.style.setProperty('--s2', sk[1]);
  drawArc(pt, now);
  checkWebAlerts(now);
  if(!$('sheet').hidden && $('spanLive')) fillSpan();
}
function drawArc(pt, now){
  const sr = pt.sunrise.getTime(), ss = pt.maghrib.getTime();
  const day = now >= sr && now <= ss;
  const k0 = day ? (now - sr)/(ss - sr) : 0.5, k = L === 'ar' ? k0 : 1 - k0;
  const x = (1-k)*(1-k)*310 + 2*(1-k)*k*160 + k*k*10, y = (1-k)*(1-k)*112 + 2*(1-k)*k*(-28) + k*k*112;
  const stars = day ? '' : [[40,30],[90,18],[250,26],[280,60],[200,14],[130,44],[60,70]].map(([a,b],i) => `<circle cx="${a}" cy="${b}" r="${i%3?1:1.6}" fill="#fff" opacity=".8"/>`).join('');
  $('arc').innerHTML = stars + `<path d="M310 112 Q160 -28 10 112" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.5" stroke-dasharray="3 5"/>` +
    (day ? `<circle cx="${x}" cy="${y}" r="16" fill="rgba(255,236,170,.35)"/><circle cx="${x}" cy="${y}" r="9" fill="#ffe9a8"/>`
         : `<path d="M${x+6} ${y-11}a11 11 0 1 0 6 19 9 9 0 1 1-6-19z" fill="#f4f1de"/>`);
}
// نافذة المنقضي والمتبقي
function spanSheet(){ sheet(`<div id="spanLive"></div>`); fillSpan(); }
function fillSpan(){
  const now = Date.now(), {prev, next} = span(now);
  const e = now - prev.t, r = next.t - now, w = e <= r ? 'e' : 'r';
  const iq = prev.t.getTime() + S.iq[prev.p.k]*6e4;
  $('spanLive').innerHTML = `<div class="cmp">
      <div class="box ${w === 'e' ? 'win' : ''}"><span>${t('elapsedOn', pn(prev.p))}</span><b>${durText(e)}</b><small>${clock(e)}</small>${w === 'e' ? `<i>${t('smaller')}</i>` : ''}</div>
      <div class="box ${w === 'r' ? 'win' : ''}"><span>${t('remainOn', pn(next.p))}</span><b>${durText(r)}</b><small>${clock(r)}</small>${w === 'r' ? `<i>${t('smaller')}</i>` : ''}</div>
    </div>
    <p class="cmp-note">${t('closer', w)}</p>
    ${iq > now ? `<p class="cmp-note acc">${t('iqamaRemain', pn(prev.p), durText(iq - now))}</p>` : ''}
    <div class="bar"><span style="width:${(e/(e+r)*100).toFixed(1)}%"></span></div>
    <div class="bar-l"><span>${pn(prev.p)} ${fmtT(prev.t)}</span><span>${pn(next.p)} ${fmtT(next.t)}</span></div>`;
}
function rowSheet(k){
  if(dayOff !== 0){ spanSheet(); return; }
  const p = PRAYERS.find(x => x.k === k), pt = times(localDateIn(S.tz)), tm = pt[k].getTime(), now = Date.now();
  const past = tm <= now, d = Math.abs(now - tm);
  let html = `<h3>${pn(p)} · ${fmtT(pt[k])}</h3><div class="cmp one"><div class="box win"><span>${past ? t('elapsedOn', pn(p)) : t('remainOn', pn(p))}</span><b>${durText(d)}</b><small>${clock(d)}</small></div></div>`;
  if(k !== 'sunrise'){ const iq = tm + S.iq[k]*6e4; html += `<p class="cmp-note">${t('iqamaAt')} ${fmtT(new Date(iq))}${iq > now ? ' — ' + t('iqamaRemain', pn(p), durText(iq - now)) : ''}</p>`; }
  html += `<button class="opt" data-act="span">${t('tapHint')}</button>`;
  sheet(html, a => a === 'span' && setTimeout(spanSheet, 50));
}

/* ================= التنبيهات ================= */
let audio, actx;
const fired = new Set(store.get('nur.fired', []));
function chime(){
  try{
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = actx.currentTime;
    [[659,0],[784,.35],[988,.7],[784,1.4],[988,1.75],[1319,2.1]].forEach(([f,d]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(0, t0+d); g.gain.linearRampToValueAtTime(.35, t0+d+.02); g.gain.exponentialRampToValueAtTime(.001, t0+d+1.6);
      o.start(t0+d); o.stop(t0+d+1.7);
    });
  }catch(e){}
}
function idb(){ return new Promise((res, rej) => { try{ const r = indexedDB.open('nur', 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => res(r.result); r.onerror = rej; }catch(e){ rej(e); } }); }
async function idbPut(k, v){ const db = await idb(); return new Promise(r => { const tx = db.transaction('f','readwrite'); tx.objectStore('f').put(v, k); tx.oncomplete = r; }); }
async function idbGet(k){ const db = await idb(); return new Promise(r => { const q = db.transaction('f').objectStore('f').get(k); q.onsuccess = () => r(q.result); q.onerror = () => r(null); }); }
async function playAdhan(kind){
  stopSound();
  if(kind === 'adhan'){ try{ const b = await idbGet('adhan'); if(b){ audio = new Audio(URL.createObjectURL(b)); await audio.play(); return; } }catch(e){} }
  chime();
}
function stopSound(){ try{ audio && audio.pause(); }catch(e){} }
function notifyWeb(title, body, sticky){
  try{
    if(!('Notification' in window) || Notification.permission !== 'granted') return;
    const o = {body, icon:'icons/icon-192.png', badge:'icons/badge.png', lang:L, dir:L === 'ar' ? 'rtl' : 'ltr', vibrate:[200,100,200], requireInteraction:!!sticky, tag:'nur-' + Date.now()};
    if(navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then(r => r.showNotification(title, o));
    else new Notification(title, o);
  }catch(e){}
}
function evText(e){
  const n = pn(e.p);
  if(e.kind === 'adhan') return e.k === 'sunrise' ? [t('sunriseT'), t('sunriseB', placeName())] : [t('adhanNow', n), t('adhanBody', placeName()) + ' · ' + fmtT(e.t)];
  if(e.kind === 'iqama') return [t('iqamaT', n), t('iqamaB')];
  return [t('preT', n), t('preB', num(S.nPre))];
}
function wants(e){ if(!S.bells[e.k]) return false; if(e.kind === 'adhan') return S.nAdhan; if(e.kind === 'iqama') return S.nIqama; return S.nPre > 0; }
function checkWebAlerts(now){
  if(isNative) return;
  events(localDateIn(S.tz), 1).forEach(e => {
    const tm = e.t.getTime(), key = e.kind + tm;
    if(tm <= now && now - tm < 60e3 && !fired.has(key) && wants(e)){
      fired.add(key); store.set('nur.fired', [...fired].slice(-40));
      const [a, b] = evText(e); notifyWeb(a, b, e.kind === 'adhan'); toast(a); playAdhan(e.kind);
    }
  });
}
const SND = () => window.NUR_HAS_ADHAN ? 'adhan.mp3' : 'chime.wav';
const CH_ADHAN = () => 'nur_adhan_' + SND().replace('.', '_');
async function channels(LN){
  // visibility: 1 = يظهر كامل المحتوى على شاشة القفل، importance: 5 = يظهر أعلى الشاشة وفي الستارة مع صوت
  await LN.createChannel({id:CH_ADHAN(), name:L === 'ar' ? 'الأذان' : 'Adhan', description:L === 'ar' ? 'تنبيه دخول وقت الصلاة' : 'Prayer time alerts', importance:5, visibility:1, sound:SND(), vibration:true, lights:true, lightColor:'#0B5D4F'});
  await LN.createChannel({id:'nur_iqama', name:L === 'ar' ? 'الإقامة والتذكير' : 'Iqama & reminders', importance:5, visibility:1, sound:'chime.wav', vibration:true});
}
let schedT;
function schedule(){ clearTimeout(schedT); schedT = setTimeout(scheduleNative, 600); }
async function scheduleNative(){
  if(!isNative || !N.LocalNotifications) return;
  const LN = N.LocalNotifications;
  try{
    const perm = await LN.checkPermissions();
    if(perm.display !== 'granted') return;
    await channels(LN);
    const pend = await LN.getPending();
    if(pend.notifications.length) await LN.cancel({notifications:pend.notifications.map(n => ({id:n.id}))});
    const now = Date.now(), list = [];
    events(localDateIn(S.tz), 7).forEach((e, i) => {
      if(e.t.getTime() <= now + 5e3 || !wants(e)) return;
      const [title, body] = evText(e);
      list.push({id:1000 + i, title, body, largeBody:body, summaryText:placeName(), channelId:e.kind === 'adhan' ? CH_ADHAN() : 'nur_iqama',
        schedule:{at:e.t, allowWhileIdle:true}, smallIcon:'ic_stat_icon', iconColor:'#0B5D4F', sound:e.kind === 'adhan' ? SND() : 'chime.wav', autoCancel:true});
    });
    if(list.length) await LN.schedule({notifications:list});
    $('nativeHint').textContent = t('nativeOk', num(list.length));
  }catch(e){ $('nativeHint').textContent = t('schedFail') + (e.message || e); }
}
async function askPermission(){
  if(isNative){
    const LN = N.LocalNotifications;
    try{
      const r = await LN.requestPermissions();
      if(r.display !== 'granted'){ toast(t('notifDenied')); return; }
      try{ const ex = await LN.checkExactNotificationSetting(); if(ex.exact_alarm !== 'granted'){ toast(t('exactAsk')); await LN.changeExactNotificationSetting(); } }catch(e){}
      await scheduleNative(); toast(t('notifOn'));
    }catch(e){ toast(t('permFail')); }
    return;
  }
  try{ const r = await Notification.requestPermission(); toast(r === 'granted' ? t('webNotifOn') : t('notifDenied')); }catch(e){ toast(t('noNotifApi')); }
}
async function testNotif(){
  if(isNative){
    try{
      const LN = N.LocalNotifications;
      if((await LN.checkPermissions()).display !== 'granted'){ await askPermission(); }
      await channels(LN);
      await LN.schedule({notifications:[{id:99, title:t('testT'), body:t('testB'), channelId:CH_ADHAN(), schedule:{at:new Date(Date.now() + 5000), allowWhileIdle:true}, smallIcon:'ic_stat_icon', iconColor:'#0B5D4F', sound:SND()}]});
      toast(t('testSent'));
    }catch(e){ toast(t('schedFail') + (e.message || e)); }
    return;
  }
  if(!('Notification' in window)){ toast(t('noNotifApi')); return; }
  if(Notification.permission !== 'granted'){ await askPermission(); if(Notification.permission !== 'granted') return; }
  toast(t('testSent')); setTimeout(() => { notifyWeb(t('testT'), t('testB'), true); chime(); }, 5000);
}

/* ================= الموقع والمدن ================= */
function nearestCity(lat, lng){
  let best = 0, bd = 1e9;
  CITIES.forEach((c, i) => { const d = (c[2]-lat)**2 + ((c[3]-lng)*Math.cos(lat*Math.PI/180))**2; if(d < bd){ bd = d; best = i; } });
  return {i:best, km:Math.sqrt(bd)*111};
}
async function getPos(){
  if(isNative && N.Geolocation){ await N.Geolocation.requestPermissions().catch(() => {}); return N.Geolocation.getCurrentPosition({enableHighAccuracy:false, timeout:15000}); }
  return new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej, {timeout:15000, maximumAge:6e5}));
}
async function locate(){
  toast(t('locating'));
  try{
    const {latitude:lat, longitude:lng} = (await getPos()).coords;
    const nc = nearestCity(lat, lng), c = CITIES[nc.i], near = nc.km < 40;
    Object.assign(S, {lat, lng, tz:Intl.DateTimeFormat().resolvedOptions().timeZone || c[4], city:'gps',
      place:near ? c[0] : 'gps', placeEn:near ? c[1] : 'gps'});
    if(nc.km < 400) S.method = c[5];
    saveS(); fillSettings(); renderPrayer(); renderQibla(); toast(t('located', placeName()));
  }catch(e){ toast(t('locFail')); openMore('settings'); }
}
function selectCity(id){
  if(id.startsWith('b:')){ const c = CITIES[+id.slice(2)]; if(!c) return; Object.assign(S, {city:id, place:c[0], placeEn:c[1], lat:c[2], lng:c[3], tz:c[4], method:c[5]}); }
  else if(id.startsWith('c:')){ const c = S.custom[+id.slice(2)]; if(!c) return; Object.assign(S, {city:id, place:c.name, placeEn:c.name, lat:c.lat, lng:c.lng, tz:c.tz, method:c.method}); }
  else return;
  saveS(); fillSettings(); renderPrayer(); renderQibla(); toast(t('chosen', placeName()));
}
function citySheet(){
  const methodOpts = Object.entries(METHODS).map(([k, v]) => `<option value="${k}">${esc(v[L === 'ar' ? 0 : 1])}</option>`).join('');
  sheet(`<h3>${t('acTitle')}</h3>
    <label class="fld"><span>${t('acName')}</span><div class="srch"><input id="acName" autocomplete="off"><button class="btn" data-x="search">${t('acSearch')}</button></div></label>
    <p class="hint" id="acMsg">${t('acSearchHint')}</p><div id="acRes"></div>
    <div class="grid2"><label class="fld"><span>${t('acLat')}</span><input id="acLat" inputmode="decimal"></label><label class="fld"><span>${t('acLng')}</span><input id="acLng" inputmode="decimal"></label></div>
    <p class="hint">${t('acPaste')}</p>
    <button class="btn ghost wide" data-x="gps">${t('acUseGps')}</button>
    <label class="fld"><span>${t('acTz')}</span><select id="acTz">${TZS.map(z => `<option>${z}</option>`).join('')}</select></label>
    <label class="fld"><span>${t('calcMethod')}</span><select id="acMethod">${methodOpts}</select></label>
    <div class="row"><button class="btn" data-x="save">${t('acSave')}</button><button class="btn ghost" data-act="cancel">${t('acCancel')}</button></div>`);
  $('acMethod').value = S.method;
  const guess = () => { const lat = parseFloat($('acLat').value), lng = parseFloat($('acLng').value); if(isNaN(lat) || isNaN(lng)) return; const nc = nearestCity(lat, lng); if(nc.km < 350){ const c = CITIES[nc.i]; $('acTz').value = c[4]; $('acMethod').value = c[5]; } };
  $('acLat').addEventListener('input', e => { const m = e.target.value.match(/(-?\d+(?:\.\d+)?)\s*[,،\s]\s*(-?\d+(?:\.\d+)?)/); if(m){ e.target.value = m[1]; $('acLng').value = m[2]; } guess(); });
  $('acLng').addEventListener('input', guess);
  $('sheetIn').onclick = async ev => {
    const b = ev.target.closest('[data-x]'); if(!b) return;
    if(b.dataset.x === 'search') searchCity();
    if(b.dataset.x === 'gps'){ try{ const c = (await getPos()).coords; $('acLat').value = c.latitude.toFixed(4); $('acLng').value = c.longitude.toFixed(4); $('acTz').value = TZS[0]; guess(); }catch(e){ toast(t('locFail')); } }
    if(b.dataset.x === 'pick'){ $('acName').value = b.dataset.n; $('acLat').value = b.dataset.lat; $('acLng').value = b.dataset.lng; const cc = CC[b.dataset.cc]; if(cc){ if(cc[0]) $('acTz').value = cc[0]; $('acMethod').value = cc[1]; } $('acRes').innerHTML = ''; }
    if(b.dataset.x === 'save'){
      const name = $('acName').value.trim(), lat = parseFloat($('acLat').value), lng = parseFloat($('acLng').value);
      if(!name || !(Math.abs(lat) <= 90) || !(Math.abs(lng) <= 180)){ toast(t('acNeed')); return; }
      S.custom.push({name, lat, lng, tz:$('acTz').value, method:$('acMethod').value});
      $('sheet').hidden = true; selectCity('c:' + (S.custom.length - 1)); toast(t('acSaved', name));
    }
  };
  $('acName').addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); searchCity(); } });
}
async function searchCity(){
  const q = $('acName').value.trim(); if(!q) return;
  $('acMsg').textContent = t('acSearching');
  try{
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=6&accept-language=${L}&q=${encodeURIComponent(q)}`);
    const j = await r.json();
    if(!j.length){ $('acMsg').textContent = t('acNoRes'); return; }
    $('acMsg').textContent = '';
    $('acRes').innerHTML = j.map(x => { const n = (x.name || x.display_name.split(',')[0]); return `<button class="opt" data-x="pick" data-n="${esc(n)}" data-lat="${(+x.lat).toFixed(4)}" data-lng="${(+x.lon).toFixed(4)}" data-cc="${esc((x.address && x.address.country_code) || '')}">${esc(x.display_name)}</button>`; }).join('');
  }catch(e){ $('acMsg').textContent = t('acOffline'); }
}

/* ================= القبلة ================= */
const KAABA = [21.4225, 39.8262];
let qiblaDeg = 0, heading = null;
function renderQibla(){
  qiblaDeg = window.adhan.Qibla(new window.adhan.Coordinates(S.lat, S.lng));
  const r = Math.PI/180, dLat = (KAABA[0]-S.lat)*r, dLng = (KAABA[1]-S.lng)*r;
  const a = Math.sin(dLat/2)**2 + Math.cos(S.lat*r)*Math.cos(KAABA[0]*r)*Math.sin(dLng/2)**2;
  const km = 2*6371*Math.asin(Math.sqrt(a));
  $('qDeg').textContent = num(Math.round(qiblaDeg)) + '°';
  $('qDist').textContent = t('distKaaba', num(Math.round(km)));
  if(heading == null) $('qStatus').textContent = t('qFromNorth');
  let ticks = '';
  for(let i = 0; i < 360; i += 5){
    const big = i % 30 === 0, a1 = i*r, r1 = 140, r2 = big ? 124 : 132;
    ticks += `<line x1="${150+r1*Math.sin(a1)}" y1="${150-r1*Math.cos(a1)}" x2="${150+r2*Math.sin(a1)}" y2="${150-r2*Math.cos(a1)}" stroke="currentColor" stroke-width="${big?2:1}" opacity="${big?.8:.4}"/>`;
  }
  const lab = [[t('N'),0],[t('E'),90],[t('S'),180],[t('W'),270]].map(([x, d]) => `<text x="${150+108*Math.sin(d*r)}" y="${156-108*Math.cos(d*r)}" text-anchor="middle" font-size="${d?14:18}" font-weight="700" fill="${d?'currentColor':'#c0392b'}">${x}</text>`).join('');
  const q = qiblaDeg*r;
  $('dial').innerHTML = `<circle class="rim" cx="150" cy="150" r="146" fill="var(--card)" stroke="var(--line)" stroke-width="4"/>${ticks}${lab}
    <line x1="150" y1="150" x2="${150+92*Math.sin(q)}" y2="${150-92*Math.cos(q)}" stroke="var(--acc)" stroke-width="3" stroke-dasharray="4 4"/>
    <g transform="translate(${150+92*Math.sin(q)-12} ${150-92*Math.cos(q)-12})"><rect width="24" height="24" rx="3" fill="#1d1d1b" stroke="var(--acc)" stroke-width="1.5"/><rect y="6" width="24" height="3" fill="var(--acc)"/></g>
    <circle cx="150" cy="150" r="6" fill="var(--pri2)"/>`;
  $('dial').style.color = 'var(--mut)';
  orient();
}
function orient(){
  const comp = $('compass');
  if(heading == null){ $('dial').style.transform = ''; $('needle').style.transform = `rotate(${qiblaDeg}deg)`; return; }
  $('dial').style.transform = `rotate(${-heading}deg)`;
  $('needle').style.transform = `rotate(${qiblaDeg - heading}deg)`;
  const diff = ((qiblaDeg - heading) % 360 + 540) % 360 - 180, ok = Math.abs(diff) < 4;
  if(ok && !comp.classList.contains('aligned')) buzz(60);
  comp.classList.toggle('aligned', ok);
  $('qStatus').textContent = ok ? t('facing') : (diff > 0 ? t('turnR') : t('turnL')) + num(Math.round(Math.abs(diff))) + '°';
}
function onOri(e){
  let h = null;
  if(typeof e.webkitCompassHeading === 'number') h = e.webkitCompassHeading;
  else if(e.absolute && e.alpha != null) h = 360 - e.alpha;
  if(h == null) return;
  const so = (screen.orientation && screen.orientation.angle) || 0;
  heading = (h + so + 360) % 360; orient();
}
async function startCompass(){
  try{
    if(typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission){ const r = await DeviceOrientationEvent.requestPermission(); if(r !== 'granted') throw 0; }
    if('ondeviceorientationabsolute' in window) window.addEventListener('deviceorientationabsolute', onOri);
    else window.addEventListener('deviceorientation', onOri);
    $('qStartBtn').hidden = true;
    setTimeout(() => { if(heading == null) $('qStatus').textContent = t('noHeading'); }, 3000);
  }catch(e){ $('qStatus').textContent = t('noCompass'); }
}

/* ================= القرآن ================= */
let Q = null, starts = [], qLoad = null;
function loadQuran(){
  if(qLoad) return qLoad;
  qLoad = fetch('data/quran.json').then(r => r.json()).then(j => {
    Q = j; let a = 1; starts = [0];
    Q.s.forEach(s => { starts.push(a); a += s[2].length; });
    return Q;
  }).catch(e => { qLoad = null; toast(t('loadFail')); throw e; });
  return qLoad;
}
const bsearch = (arr, v) => { let lo = 0, hi = arr.length - 1; while(lo < hi){ const m = (lo + hi + 1) >> 1; if(arr[m] <= v) lo = m; else hi = m - 1; } return lo; };
const absSV = a => { const s = bsearch(starts, a); return [s, a - starts[s] + 1]; };
const pageOf = a => bsearch(Q.pages, a) + 1;
const juzOf = a => bsearch(Q.juz, a) + 1;
const surahPage = s => pageOf(starts[s]);
const surahEndPage = s => pageOf((s < 114 ? starts[s+1] : 6237) - 1);
const sName = s => L === 'ar' ? Q.s[s-1][0] : Q.s[s-1][3];
const JUZ_NAMES = ['الم','سيقول','تلك الرسل','لن تنالوا','والمحصنات','لا يحب الله','وإذا سمعوا','ولو أننا','قال الملأ','واعلموا','يعتذرون','وما من دابة','وما أبرئ','ربما','سبحان الذي','قال ألم','اقترب','قد أفلح','وقال الذين','أمن خلق','اتل ما أوحي','ومن يقنت','وما لي','فمن أظلم','إليه يرد','حم','قال فما خطبكم','قد سمع الله','تبارك','عم'];
let qTab = 'surah';
function renderQIndex(){
  if(!Q){ $('qList').innerHTML = `<li><span></span><span class="muted">${t('loadingQ')}</span></li>`; loadQuran().then(renderQIndex); return; }
  const f = $('qSearch').value.trim().toLowerCase();
  $('qSearch').hidden = qTab !== 'surah';
  let html = '';
  if(qTab === 'surah'){
    Q.s.forEach((s, i) => {
      const n = i + 1;
      if(f && !(s[0].includes(f) || s[3].toLowerCase().includes(f) || String(n) === f || num(n) === f)) return;
      html += `<li data-p="${surahPage(n)}"><span class="num">${num(n)}</span><span><b>${esc(sName(n))}</b><small>${s[1] ? t('meccan') : t('medinan')} · ${t('ayahs', num(s[2].length))} · ${t('page')} ${num(surahPage(n))}</small></span><span class="sn">${esc(s[0])}</span></li>`;
    });
  } else if(qTab === 'juz'){
    for(let j = 1; j <= 30; j++){
      const a = Q.juz[j-1], [s, v] = absSV(a);
      html += `<li data-p="${pageOf(a)}"><span class="num">${num(j)}</span><span><b>${t('juzTitle', num(j), JUZ_NAMES[j-1])}</b><small>${t('startsAt', esc(sName(s)), num(v), num(pageOf(a)))}</small></span><span></span></li>`;
    }
  } else {
    if(!D.bm.length) html = `<li><span></span><span class="muted">${t('noMarks')}</span></li>`;
    D.bm.slice().reverse().forEach(a => { const [s, v] = absSV(a); html += `<li data-p="${pageOf(a)}" data-a="${a}"><span class="num">★</span><span><b>${esc(sName(s))} : ${num(v)}</b><small class="ar">${esc(Q.s[s-1][2][v-1].slice(0,60))}…</small></span><span></span></li>`; });
  }
  $('qList').innerHTML = html || `<li><span></span><span class="muted">${t('noResults')}</span></li>`;
  if(D.last){ const [s] = absSV(Q.pages[D.last-1]); $('resume').className = 'resume on'; $('resume').innerHTML = `<span>${t('lastRead', esc(sName(s)), num(D.last))}</span><button class="btn" data-p="${D.last}">${t('cont')}</button>`; }
}

/* ================= القارئ ================= */
let curPage = 1, playing = false, playAbs = 0, player = null, readerMode = 'read';
const anum = n => Number(n).toLocaleString('ar-EG', {useGrouping:false});
async function openReader(p, mode = 'read', hl = 0){
  await loadQuran();
  readerMode = mode; curPage = Math.min(604, Math.max(1, p));
  $('reader').hidden = false; document.body.style.overflow = 'hidden';
  renderPage(hl);
}
function closeReader(){ $('reader').hidden = true; document.body.style.overflow = ''; stopRecite(); renderQIndex(); renderWird(); }
function renderPage(hl){
  const a0 = Q.pages[curPage-1], a1 = Q.pages[curPage] - 1;
  let html = '';
  for(let a = a0; a <= a1; a++){
    const [s, v] = absSV(a);
    if(v === 1){
      html += `<div class="shead">سورة ${esc(Q.s[s-1][0])}</div>`;
      if(s !== 1 && s !== 9) html += `<div class="basm">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>`;
    }
    html += `<span class="ay${D.bm.includes(a) ? ' bm' : ''}${a === hl || a === playAbs && playing ? ' hl' : ''}" data-a="${a}">${esc(Q.s[s-1][2][v-1])} <span class="an">﴿${anum(v)}﴾</span></span> `;
  }
  const pg = $('page'); pg.innerHTML = html; pg.style.setProperty('--qs', S.qSize + 'px'); pg.scrollTop = 0;
  const [s] = absSV(a0);
  $('rSurah').textContent = (L === 'ar' ? 'سورة ' : '') + sName(s);
  const hq = bsearch(Q.hizbq, a0), hizb = Math.floor(hq/4) + 1, quarter = hq % 4;
  $('rMeta').textContent = `${t('page')} ${num(curPage)} · ${t('juz')} ${num(juzOf(a0))} · ${t('hizb')} ${num(hizb)}` + (quarter ? ' (' + t('quarters')[quarter] + ')' : '');
  $('rMark').textContent = readerMode === 'hifz' ? t('reviewDone') : t('readUpTo');
  D.last = curPage; saveD();
  const el = hl && pg.querySelector(`[data-a="${hl}"]`); if(el) el.scrollIntoView({block:'center'});
}
function turn(d){ const n = curPage + d; if(n < 1 || n > 604) return; curPage = n; renderPage(); buzz(8); }
function markRead(){
  if(readerMode === 'hifz'){ hifzDone(); closeReader(); return; }
  const w = D.wird, np = curPage + 1, gained = np - w.pos;
  const far = gained <= 0 || gained > Math.max(w.daily * 3, 30);
  if(!far) w.log[todayKey()] = (w.log[todayKey()] || 0) + gained;
  w.pos = np;
  if(w.pos > 604){ w.pos = 1; w.khatmas++; toast(t('khatmaDone')); }
  else toast(far ? t('movedPos', num(np)) : t('loggedPages', num(gained)));
  saveD(); renderWird();
}
function ayahSheet(a){
  const [s, v] = absSV(a), has = D.bm.includes(a);
  sheet(`<h3>${esc(sName(s))} — ${t('ayah')} ${num(v)}</h3>
    <button class="opt" data-act="play">${t('aPlay')}</button>
    <button class="opt" data-act="bm">${has ? t('aUnbm') : t('aBm')}</button>
    <button class="opt" data-act="copy">${t('aCopy')}</button>
    <button class="opt" data-act="upto">${t('aUpto')}</button>`, act => {
    if(act === 'bm'){ if(has) D.bm = D.bm.filter(x => x !== a); else D.bm.push(a); saveD(); renderPage(); toast(has ? t('bmRemoved') : t('bmAdded')); }
    if(act === 'copy'){ const tx = Q.s[s-1][2][v-1] + ' ﴿' + Q.s[s-1][0] + ': ' + v + '﴾'; (navigator.clipboard ? navigator.clipboard.writeText(tx) : Promise.reject()).then(() => toast(t('copied')), () => toast(t('copyFail'))); }
    if(act === 'play') recite(a);
    if(act === 'upto') markRead();
  });
}
function recite(a){
  stopRecite(); playing = true; playAbs = a; $('rPlay').textContent = '❚❚';
  const [s, v] = absSV(a);
  const url = `https://everyayah.com/data/${S.reciter}/${String(s).padStart(3,'0')}${String(v).padStart(3,'0')}.mp3`;
  if(pageOf(a) !== curPage){ curPage = pageOf(a); renderPage(); }
  document.querySelectorAll('.ay.hl').forEach(e => e.classList.remove('hl'));
  const el = document.querySelector(`.ay[data-a="${a}"]`); if(el){ el.classList.add('hl'); el.scrollIntoView({block:'center', behavior:'smooth'}); }
  player = new Audio(url);
  player.onended = () => { if(playing && a < 6236) recite(a + 1); else stopRecite(); };
  player.onerror = () => { toast(t('needNet')); stopRecite(); };
  player.play().catch(() => { toast(t('playFail')); stopRecite(); });
}
function stopRecite(){ playing = false; $('rPlay').textContent = '▶'; if(player){ player.onended = null; player.pause(); player = null; } }

/* ================= الورد والمراجعة ================= */
function wirdRange(){ const w = D.wird; return [w.pos, Math.min(604, w.pos + w.daily - 1)]; }
function pageSurahs(p1, p2){ const s1 = absSV(Q.pages[p1-1])[0], s2 = absSV(Q.pages[p2] - 1)[0]; return s1 === s2 ? sName(s1) : sName(s1) + (L === 'ar' ? ' ← ' : ' → ') + sName(s2); }
function streak(){
  const log = D.wird.log; let n = 0; const d = new Date();
  if(!log[todayKey(d)]) d.setDate(d.getDate() - 1);
  while(log[todayKey(d)]){ n++; d.setDate(d.getDate() - 1); }
  return n;
}
function ring(pct){
  const r = 46, c = 2*Math.PI*r, off = c*(1 - Math.min(1, pct));
  return `<svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--soft)" stroke-width="10"/>
    <circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--pri2)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 55 55)"/>
    <text x="55" y="62" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">${num(Math.round(Math.min(1,pct)*100))}%</text></svg>`;
}
function hifzRange(){ const hf = D.hifz, hp1 = surahPage(Math.min(hf.from, hf.to)), hp2 = surahEndPage(Math.max(hf.from, hf.to)), len = hp2 - hp1 + 1; const a = hp1 + (hf.pos % len); return [a, Math.min(hp2, a + hf.daily - 1), len]; }
function renderWird(){
  if(!Q){ loadQuran().then(renderWird).catch(() => {}); return; }
  const w = D.wird, [p1, p2] = wirdRange(), done = w.log[todayKey()] || 0;
  $('wRing').innerHTML = ring(done / w.daily);
  $('wRange').textContent = done >= w.daily ? t('wirdDone') : t('fromTo', num(p1), num(p2));
  $('wSurahs').textContent = (done >= w.daily ? t('next') : '') + pageSurahs(p1, p2) + ' · ' + t('juz') + ' ' + num(juzOf(Q.pages[p1-1]));
  $('wStats').innerHTML = `<div class="stat"><b>${num(streak())}</b><span>${t('streak')}</span></div>
    <div class="stat"><b>${num(Math.round((w.pos-1)/604*100))}%</b><span>${t('ofKhatma')}</span></div>
    <div class="stat"><b>${num(w.khatmas)}</b><span>${t('khatmas')}</span></div>`;
  let h = ''; const st = new Date(); st.setDate(st.getDate() - st.getDay() - 28);
  for(let i = 0; i < 35; i++){
    const x = new Date(st); x.setDate(st.getDate() + i);
    const v = w.log[todayKey(x)] || 0, lv = !v ? '' : v >= w.daily ? 'l3' : v >= w.daily/2 ? 'l2' : 'l1';
    h += `<i class="${lv}${todayKey(x) === todayKey() ? ' today' : ''}" title="${todayKey(x)}: ${v}"></i>`;
  }
  $('heat').innerHTML = h;
  $('wDays').innerHTML = [7,10,15,20,30,60,90].map(n => `<option value="${n}">${t('days', num(n))}</option>`).join('');
  $('wDays').value = String([7,10,15,20,30,60,90].reduce((b, n) => Math.abs(Math.ceil(604/n) - w.daily) < Math.abs(Math.ceil(604/b) - w.daily) ? n : b, 30));
  $('wPages').value = w.daily; $('wPos').value = w.pos;
  const opts = Q.s.map((s, i) => `<option value="${i+1}">${num(i+1)}. ${esc(sName(i+1))}</option>`).join('');
  $('hFrom').innerHTML = opts; $('hTo').innerHTML = opts;
  const hf = D.hifz, [a, b, len] = hifzRange();
  $('hToday').innerHTML = (hf.last === todayKey() ? t('hDoneToday') : '') + t('hToday', num(a), num(b), esc(pageSurahs(a, b)), num(len));
  $('hFrom').value = hf.from; $('hTo').value = hf.to; $('hDaily').value = hf.daily;
}
function hifzDone(){ const [a, b, len] = hifzRange(); D.hifz.pos = (D.hifz.pos + (b - a + 1)) % len; D.hifz.last = todayKey(); saveD(); renderWird(); toast(t('hifzOk')); }

/* ================= الأذكار ================= */
const Z = (t, c = 1, note = '') => ({t, c, note});
const QZ = (s, a, b, c = 1, note = '') => ({q:[s, a, b], c, note});
const AZKAR = {
  morning:{n:'أذكار الصباح', l:[
    QZ(2,255,255,1,'آية الكرسي'), QZ(112,1,4,3,'الإخلاص'), QZ(113,1,5,3,'الفلق'), QZ(114,1,6,3,'الناس'),
    Z('أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ'),
    Z('اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ'),
    Z('اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', 1, 'سيد الاستغفار'),
    Z('بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', 3),
    Z('رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا', 3),
    Z('اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ', 3),
    Z('يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ'),
    Z('حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', 7),
    Z('لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', 10),
    Z('سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', 100),
    Z('اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', 10)]},
  evening:{n:'أذكار المساء', l:[
    QZ(2,255,255,1,'آية الكرسي'), QZ(112,1,4,3,'الإخلاص'), QZ(113,1,5,3,'الفلق'), QZ(114,1,6,3,'الناس'),
    Z('أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ'),
    Z('اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ'),
    Z('اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', 1, 'سيد الاستغفار'),
    Z('أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', 3),
    Z('بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', 3),
    Z('رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا', 3),
    Z('حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', 7),
    Z('سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', 100),
    Z('اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', 10)]},
  prayer:{n:'بعد الصلاة', l:[
    Z('أَسْتَغْفِرُ اللَّهَ', 3),
    Z('اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ'),
    Z('لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ'),
    Z('سُبْحَانَ اللَّهِ', 33), Z('الْحَمْدُ لِلَّهِ', 33), Z('اللَّهُ أَكْبَرُ', 33),
    Z('لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', 1, 'تمام المئة'),
    QZ(2,255,255,1,'آية الكرسي'), QZ(112,1,4,1,'الإخلاص'), QZ(113,1,5,1,'الفلق'), QZ(114,1,6,1,'الناس')]},
  sleep:{n:'أذكار النوم', l:[
    QZ(2,255,255,1,'آية الكرسي'), QZ(2,285,286,1,'خواتيم البقرة'), QZ(112,1,4,3,'الإخلاص'), QZ(113,1,5,3,'الفلق'), QZ(114,1,6,3,'الناس'),
    Z('بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ'),
    Z('اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ', 3),
    Z('بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا'),
    Z('سُبْحَانَ اللَّهِ', 33), Z('الْحَمْدُ لِلَّهِ', 33), Z('اللَّهُ أَكْبَرُ', 34)]},
  wake:{n:'الاستيقاظ', l:[ Z('الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ') ]}
};

const AZ_EN = {morning:'Morning', evening:'Evening', prayer:'After prayer', sleep:'Before sleep', wake:'On waking'};
const NOTE_EN = {'آية الكرسي':'Ayat al-Kursi','الإخلاص':'Al-Ikhlas','الفلق':'Al-Falaq','الناس':'An-Nas','سيد الاستغفار':'Sayyid al-Istighfar','تمام المئة':'Completing 100','خواتيم البقرة':'End of Al-Baqarah'};
let azCat = new Date().getHours() < 14 ? 'morning' : 'evening';
function azText(z){ if(!z.q) return z.t; const [s, a, b] = z.q; const out = []; for(let v = a; v <= b; v++) out.push(Q.s[s-1][2][v-1] + ' ﴿' + anum(v) + '﴾'); return out.join(' '); }
function renderAzkar(){
  $('azCats').innerHTML = Object.entries(AZKAR).map(([k, v]) => `<button data-z="${k}" class="${k === azCat ? 'on' : ''}">${L === 'ar' ? v.n : AZ_EN[k]}</button>`).join('');
  if(!Q){ $('azList').innerHTML = `<li class="muted">${t('loading')}</li>`; loadQuran().then(renderAzkar); return; }
  const day = todayKey(); if(D.az.day !== day) D.az = {day};
  $('azList').innerHTML = AZKAR[azCat].l.map((z, i) => {
    const key = azCat + i, left = D.az[key] == null ? z.c : D.az[key];
    const note = z.note ? (L === 'ar' ? z.note : (NOTE_EN[z.note] || z.note)) : '';
    return `<li data-i="${i}" class="${left === 0 ? 'done' : ''}"><p dir="rtl"${z.q ? ' class="qtext"' : ''}>${esc(azText(z))}</p>
      <div class="meta"><span>${esc(note)}${z.c > 1 ? (note ? ' · ' : '') + t('times', num(z.c)) : ''}</span><span class="cnt">${left === 0 ? '✓' : num(left)}</span></div></li>`;
  }).join('');
}

/* ================= التسبيح ================= */
const TASBIH = ['سُبْحَانَ اللَّهِ','الْحَمْدُ لِلَّهِ','اللَّهُ أَكْبَرُ','لَا إِلَهَ إِلَّا اللَّهُ','أَسْتَغْفِرُ اللَّهَ','سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ','اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ','لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ'];
function renderTasbih(){
  const tb = D.tb;
  $('tbCount').textContent = num(tb.n); $('tbTarget').textContent = +tb.goal ? t('of', num(tb.goal)) : t('noLimit');
  $('tbTotal').textContent = t('totalT', num(tb.total));
  $('tbGoal').innerHTML = [33,100,1000,0].map(n => `<option value="${n}">${n ? num(n) : t('noLimit')}</option>`).join('');
  $('tbZikr').value = tb.z; $('tbGoal').value = tb.goal;
}

/* ================= الإعدادات ================= */
function fillSettings(){
  const nm = c => L === 'ar' ? c[0] : c[1];
  const grp = (g, lbl) => `<optgroup label="${lbl}">` + CITIES.map((c, i) => c[6] === g ? `<option value="b:${i}">${esc(nm(c))}</option>` : '').join('') + '</optgroup>';
  let html = S.city === 'gps' ? `<option value="gps">📍 ${esc(placeName())}</option>` : '';
  if(S.custom.length) html += `<optgroup label="${t('gMine')}">` + S.custom.map((c, i) => `<option value="c:${i}">${esc(c.name)}</option>`).join('') + '</optgroup>';
  html += grp('SA', t('gSA')) + grp('EG', t('gEG')) + grp('GW', t('gGulf'));
  $('citySel').innerHTML = html; $('citySel').value = S.city;
  $('myCities').innerHTML = S.custom.map((c, i) => `<div class="mycity"><span>${esc(c.name)} <small>${c.lat.toFixed(2)}, ${c.lng.toFixed(2)}</small></span><button class="btn ghost sm" data-del="${i}">${t('delCity')}</button></div>`).join('');
  $('method').innerHTML = Object.entries(METHODS).map(([k, v]) => `<option value="${k}">${esc(v[L === 'ar' ? 0 : 1])}</option>`).join(''); $('method').value = S.method;
  $('madhab').innerHTML = `<option value="shafi">${t('shafi')}</option><option value="hanafi">${t('hanafi')}</option>`; $('madhab').value = S.madhab;
  $('hijAdj').innerHTML = [-2,-1,0,1,2].map(n => `<option value="${n}">${n ? (n > 0 ? '+' : '-') + num(Math.abs(n)) : t('noAdj')}</option>`).join(''); $('hijAdj').value = S.hijAdj;
  $('iqGrid').innerHTML = FARD.map(p => `<label>${pn(p)}<input type="number" min="0" max="90" inputmode="numeric" data-iq="${p.k}" value="${S.iq[p.k]}"></label>`).join('');
  $('nAdhan').checked = S.nAdhan; $('nIqama').checked = S.nIqama;
  $('nPre').innerHTML = [0,5,10,15,30].map(n => `<option value="${n}">${n ? t('minN', num(n)) : t('none')}</option>`).join(''); $('nPre').value = S.nPre;
  $('reciter').innerHTML = Object.entries(RECITERS).map(([k, v]) => `<option value="${k}">${v[L === 'ar' ? 0 : 1]}</option>`).join(''); $('reciter').value = S.reciter;
  $('qSize').value = S.qSize;
  $('theme').innerHTML = ['auto','light','dark'].map(k => `<option value="${k}">${t(k)}</option>`).join(''); $('theme').value = S.theme;
  $('adhanFileName').textContent = S.adhanName ? t('curSound', S.adhanName) : t('defSound');
  if(!isNative) $('nativeHint').textContent = t('webHint'); else if(!$('nativeHint').textContent) $('nativeHint').textContent = t('nativeHint');
}
function setLang(l){
  L = l; S.lang = l; store.set('nur.s', S); applyLang(); renderPrayer(); fillSettings(); renderTasbih();
  const v = document.querySelector('.view.active').id.slice(2);
  if(v === 'quran') renderQIndex(); if(v === 'wird') renderWird(); if(v === 'qibla') renderQibla(); if(v === 'more') renderAzkar();
  if(isNative){ $('nativeHint').textContent = ''; schedule(); }
}

/* ================= التنقل والأحداث ================= */
function show(v){
  document.querySelectorAll('.view').forEach(e => e.classList.toggle('active', e.id === 'v-' + v));
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  if(v === 'quran') renderQIndex();
  if(v === 'wird') renderWird();
  if(v === 'qibla') renderQibla();
  if(v === 'more'){ renderAzkar(); renderTasbih(); fillSettings(); }
  window.scrollTo(0, 0);
}
function openMore(sub){ show('more'); document.querySelectorAll('#mSeg button').forEach(b => b.classList.toggle('on', b.dataset.m === sub)); document.querySelectorAll('.msub').forEach(e => e.classList.toggle('on', e.id === 'm-' + sub)); }
let sheetCb = null;
function sheet(html, cb){ $('sheetIn').onclick = null; $('sheetIn').innerHTML = html; $('sheet').hidden = false; sheetCb = cb; }
$('sheet').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if(e.target === $('sheet') || b){ $('sheet').hidden = true; if(b && sheetCb) sheetCb(b.dataset.act); } });

$('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if(b) show(b.dataset.v); });
$('langBtn').addEventListener('click', () => setLang(L === 'ar' ? 'en' : 'ar'));
$('langSeg').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if(b) setLang(b.dataset.l); });
$('locBtn').addEventListener('click', () => sheet(`<h3>${esc(t('locSheet', placeName()))}</h3><button class="opt" data-act="gps">${t('gpsOpt')}</button><button class="opt" data-act="city">${t('listOpt')}</button><button class="opt" data-act="add">${t('addOpt')}</button>`,
  a => a === 'gps' ? locate() : a === 'add' ? setTimeout(citySheet, 50) : openMore('settings')));
$('sky').addEventListener('click', spanSheet);
$('sky').addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); spanSheet(); } });
$('plist').addEventListener('click', e => {
  const b = e.target.closest('[data-b]');
  if(b){ S.bells[b.dataset.b] = !S.bells[b.dataset.b]; saveS(); renderPrayer(); toast(S.bells[b.dataset.b] ? t('bellOn') : t('bellOff')); return; }
  const r = e.target.closest('[data-row]'); if(r) rowSheet(r.dataset.row);
});
$('dayPrev').addEventListener('click', () => { dayOff--; renderPrayer(); });
$('dayNext').addEventListener('click', () => { dayOff++; renderPrayer(); });

$('qSeg').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; qTab = b.dataset.q; document.querySelectorAll('#qSeg button').forEach(x => x.classList.toggle('on', x === b)); renderQIndex(); });
$('qSearch').addEventListener('input', renderQIndex);
const openFrom = e => { const li = e.target.closest('[data-p]'); if(li) openReader(+li.dataset.p, 'read', +(li.dataset.a || 0)); };
$('qList').addEventListener('click', openFrom); $('resume').addEventListener('click', openFrom);

$('rClose').addEventListener('click', closeReader);
$('rNext').addEventListener('click', () => turn(1)); $('rPrev').addEventListener('click', () => turn(-1));
$('rMark').addEventListener('click', markRead);
$('rPlay').addEventListener('click', () => playing ? stopRecite() : recite(Q.pages[curPage-1]));
$('page').addEventListener('click', e => { const a = e.target.closest('.ay'); if(a) ayahSheet(+a.dataset.a); });
let tx = 0, ty = 0;
$('page').addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, {passive:true});
$('page').addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if(Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy)*1.5) turn(dx > 0 ? 1 : -1); }, {passive:true});
document.addEventListener('keydown', e => { if($('reader').hidden) return; if(e.key === 'ArrowLeft') turn(1); if(e.key === 'ArrowRight') turn(-1); if(e.key === 'Escape') closeReader(); });

$('wStart').addEventListener('click', () => openReader(D.wird.pos, 'read'));
$('wDone').addEventListener('click', () => { const w = D.wird, [, p2] = wirdRange(); w.log[todayKey()] = (w.log[todayKey()] || 0) + (p2 - w.pos + 1); w.pos = p2 + 1; if(w.pos > 604){ w.pos = 1; w.khatmas++; toast(t('khatmaDone')); } else toast(t('wirdAccepted')); saveD(); renderWird(); });
$('wDays').addEventListener('change', e => { D.wird.daily = Math.max(1, Math.ceil((605 - D.wird.pos) / +e.target.value)); saveD(); renderWird(); toast(t('dailyIs', num(D.wird.daily))); });
$('wPages').addEventListener('change', e => { D.wird.daily = Math.min(604, Math.max(1, +e.target.value || 1)); saveD(); renderWird(); });
$('wPos').addEventListener('change', e => { D.wird.pos = Math.min(604, Math.max(1, +e.target.value || 1)); saveD(); renderWird(); });
['hFrom','hTo','hDaily'].forEach(id => $(id).addEventListener('change', () => { D.hifz.from = +$('hFrom').value; D.hifz.to = +$('hTo').value; D.hifz.daily = Math.max(1, +$('hDaily').value || 1); D.hifz.pos = 0; saveD(); renderWird(); }));
$('hOpen').addEventListener('click', () => openReader(hifzRange()[0], 'hifz'));
$('hDone').addEventListener('click', hifzDone);

$('qStartBtn').addEventListener('click', startCompass);

$('mSeg').addEventListener('click', e => { const b = e.target.closest('button'); if(b) openMore(b.dataset.m); });
$('azCats').addEventListener('click', e => { const b = e.target.closest('[data-z]'); if(b){ azCat = b.dataset.z; renderAzkar(); } });
$('azList').addEventListener('click', e => {
  const li = e.target.closest('[data-i]'); if(!li) return;
  const i = +li.dataset.i, key = azCat + i, z = AZKAR[azCat].l[i];
  let left = D.az[key] == null ? z.c : D.az[key];
  if(left > 0){ left--; D.az[key] = left; buzz(left ? 10 : 50); saveD(); }
  li.querySelector('.cnt').textContent = left ? num(left) : '✓'; li.classList.toggle('done', !left);
  if(!left){ const nx = li.nextElementSibling; if(nx) setTimeout(() => nx.scrollIntoView({block:'center', behavior:'smooth'}), 250); }
});
$('tbZikr').innerHTML = TASBIH.map((x, i) => `<option value="${i}">${x}</option>`).join('');
$('bead').addEventListener('click', () => { const tb = D.tb; tb.n++; tb.total++; if(+tb.goal && tb.n >= +tb.goal){ buzz(120); toast(t('tbDone', num(tb.goal))); tb.n = 0; } else buzz(); saveD(); renderTasbih(); });
$('tbReset').addEventListener('click', () => { D.tb.n = 0; saveD(); renderTasbih(); });
$('tbZikr').addEventListener('change', e => { D.tb.z = +e.target.value; D.tb.n = 0; saveD(); renderTasbih(); });
$('tbGoal').addEventListener('change', e => { D.tb.goal = +e.target.value; saveD(); renderTasbih(); });

$('gpsBtn').addEventListener('click', locate);
$('addCityBtn').addEventListener('click', citySheet);
$('citySel').addEventListener('change', e => selectCity(e.target.value));
$('myCities').addEventListener('click', e => {
  const b = e.target.closest('[data-del]'); if(!b) return;
  const i = +b.dataset.del; S.custom.splice(i, 1);
  if(S.city === 'c:' + i){ selectCity('b:0'); } else if(S.city.startsWith('c:') && +S.city.slice(2) > i){ S.city = 'c:' + (+S.city.slice(2) - 1); }
  saveS(); fillSettings(); toast(t('deleted'));
});
$('method').addEventListener('change', e => { S.method = e.target.value; saveS(); renderPrayer(); });
$('madhab').addEventListener('change', e => { S.madhab = e.target.value; saveS(); renderPrayer(); });
$('hijAdj').addEventListener('change', e => { S.hijAdj = +e.target.value; saveS(); renderPrayer(); });
$('iqGrid').addEventListener('change', e => { const k = e.target.dataset.iq; if(k){ S.iq[k] = Math.min(90, Math.max(0, +e.target.value || 0)); saveS(); renderPrayer(); } });
$('nAdhan').addEventListener('change', e => { S.nAdhan = e.target.checked; saveS(); });
$('nIqama').addEventListener('change', e => { S.nIqama = e.target.checked; saveS(); });
$('nPre').addEventListener('change', e => { S.nPre = +e.target.value; saveS(); });
$('adhanFile').addEventListener('change', async e => { const f = e.target.files[0]; if(!f) return; try{ await idbPut('adhan', f); S.adhanName = f.name; saveS(); fillSettings(); toast(t('fileSaved')); }catch(err){ toast(t('fileFail')); } });
$('testSound').addEventListener('click', () => playAdhan('adhan'));
$('stopSound').addEventListener('click', stopSound);
$('permBtn').addEventListener('click', askPermission);
$('testNotif').addEventListener('click', testNotif);
$('reciter').addEventListener('change', e => { S.reciter = e.target.value; saveS(); });
$('qSize').addEventListener('input', e => { S.qSize = +e.target.value; saveS(); });
$('theme').addEventListener('change', e => { S.theme = e.target.value; saveS(); applyTheme(); });

/* ================= التشغيل ================= */
renderPrayer();
setInterval(tick, 1000);
let lastDay = todayKey();
setInterval(() => { if(todayKey() !== lastDay){ lastDay = todayKey(); dayOff = 0; renderPrayer(); schedule(); } }, 30000);
document.addEventListener('visibilitychange', () => { if(!document.hidden){ renderPrayer(); schedule(); } });
loadQuran().catch(() => {});
fillSettings();
if(isNative){ (async () => { try{ const p = await N.LocalNotifications.checkPermissions(); if(p.display === 'granted') scheduleNative(); else setTimeout(askPermission, 1200); }catch(e){} })(); }
else if('serviceWorker' in navigator && location.protocol === 'https:'){ navigator.serviceWorker.register('sw.js').catch(() => {}); }
if(!store.get('nur.seen', false)){ store.set('nur.seen', true); if(!isNative) toast(t('hintLoc')); else setTimeout(locate, 2500); }
}
