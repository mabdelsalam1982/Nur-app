# رفع «نور» على جوجل بلاي — خطوة بخطوة

## أولًا: حط مفتاح الرفع على GitHub (مرة واحدة)

هتلاقي ملفين بعتهملك في المحادثة: `NUR_UPLOAD_KEYSTORE.txt` و `upload-password.txt`.

1. افتح المشروع على GitHub ← **Settings** ← **Secrets and variables** ← **Actions** ← **New repository secret**.
2. السر الأول:
   - **Name:** `NUR_UPLOAD_KEYSTORE`
   - **Secret:** الصق كل محتوى ملف `NUR_UPLOAD_KEYSTORE.txt`
3. السر التاني:
   - **Name:** `NUR_UPLOAD_PASSWORD`
   - **Secret:** الصق محتوى ملف `upload-password.txt`
4. **احتفظ بنسخة من الملفين** في مكان آمن (Google Drive مثلًا). لو ضاعوا، هتحتاج تطلب من جوجل تغيير المفتاح.

بعد كده كل إصدار جديد على صفحة Releases هيبقى فيه ملفين:
- `Nur-N.apk` ← للتثبيت على تليفونك مباشرة
- `Nur-N-play.aab` ← **ده اللي بيترفع على جوجل بلاي**

## ثانيًا: فعّل صفحة سياسة الخصوصية (مرة واحدة)

1. على GitHub ← **Settings** ← **Pages**.
2. في **Source** اختار **Deploy from a branch**.
3. في **Branch** اختار `main` والفولدر `/docs` ← **Save**.
4. بعد دقيقتين اللينك ده هيشتغل، وده اللي هتحطه في جوجل بلاي:
   `https://mabdelsalam1982.github.io/Nur-app/privacy.html`

## ثالثًا: حساب المطوّر

1. ادخل `play.google.com/console` بحساب جيميل.
2. اختار **Yourself** (حساب شخصي).
3. ادفع **25 دولار** مرة واحدة.
4. أكّد هويتك (بطاقة شخصية + رقم تليفون + عنوان). المراجعة بتاخد من يوم لكام يوم.

## رابعًا: إنشاء التطبيق

1. **Create app**
   - App name: `نور - مواقيت الصلاة والقرآن`
   - Default language: **Arabic**
   - App or game: **App**
   - Free or paid: **Free**
   - وافق على الإقرارات ← **Create app**
2. لما يسألك عن **Play App Signing** ← وافق (جوجل بيحتفظ بمفتاح التوقيع النهائي، وانت بترفع بمفتاح الرفع بتاعنا).

## خامسًا: بيانات التطبيق

- **صفحة المتجر:** انسخ النصوص من ملف [`listing.md`](listing.md)، وارفع:
  - الأيقونة: [`icon-512.png`](icon-512.png)
  - الصورة الرئيسية: [`feature-graphic-1024x500.png`](feature-graphic-1024x500.png)
  - صور الشاشة: كل الصور في فولدر [`screenshots`](screenshots)
- **App content (الخصوصية والتصنيف):** الإجابات كلها في ملف [`data-safety.md`](data-safety.md).

## سادسًا: الاختبار المغلق (إجباري للحسابات الشخصية الجديدة)

1. **Test and release ← Testing ← Closed testing ← Create track**.
2. **Testers:** اعمل قائمة فيها إيميلات جيميل لـ **12 شخص على الأقل**.
3. **Create new release** ← ارفع ملف `Nur-N-play.aab` من آخر إصدار على GitHub ← اكتب ملاحظة بسيطة ← **Save ← Review ← Start rollout**.
4. ابعت للمختبرين لينك الاشتراك اللي هيظهرلك، وخليهم يثبتوا التطبيق ويفضلوا مشتركين **14 يوم متواصلين**.

## سابعًا: النشر للكل

بعد ما الـ 14 يوم يخلصوا:
1. **Dashboard ← Apply for production** وجاوب على الأسئلة (عن الاختبار وإيه اللي اتعلمته منه).
2. بعد موافقة جوجل: **Production ← Create new release** ← ارفع آخر ملف `.aab` ← **Start rollout**.
3. المراجعة بتاخد من يوم لأسبوع، وبعدها التطبيق يبقى متاح للتحميل للكل.

## التحديثات بعد كده

كل ما ندمج تعديل، هيطلع إصدار جديد فيه ملف `.aab` جديد برقم أكبر. ارفعه في **Production ← Create new release**، والناس هيوصلهم التحديث من جوجل بلاي.
