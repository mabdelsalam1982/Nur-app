# إجابات استبيان «أمان البيانات» (Data safety)

في Play Console ← **Policy ← App content ← Data safety**. جاوب كده:

1. **Does your app collect or share any of the required user data types?** ← **Yes**
   - السبب: ميزة درجة الحرارة بتبعت موقع تقريبي (مقرّب لحوالي ١١ كم) لخدمة Open-Meteo. باقي الحسابات (المواقيت والقبلة) بتتم على الجهاز.
2. **Is all of the user data collected by your app encrypted in transit?** ← **Yes** (الاتصال HTTPS)
3. **Do you provide a way for users to request that their data is deleted?** ← **No** (مش بنخزّن أي بيانات على أي خادم)
4. في قائمة الأنواع اختار **Location ← Approximate location** بس، وجاوب عنها:
   - Collected ← **Yes** / Shared ← **No** (Open-Meteo مقدّم خدمة بيشتغل لحسابنا، وده مش بيتحسب «مشاركة»)
   - Is this data processed ephemerally? ← **Yes**
   - Is this data required or optional? ← **Users can choose** (فيه زرار يقفلها في الإعدادات)
   - Why is this data collected? ← **App functionality**

# استبيان تصنيف المحتوى (Content rating)

Policy ← App content ← Content rating ← Start questionnaire
- Category: **All other app types** (أو Reference, News, or Educational)
- العنف / الجنس / الألفاظ / المخدرات / القمار: **No** في كل الأسئلة
- User interaction / sharing content between users: **No**
- Shares user location with other users: **No**

# باقي «App content»

| السؤال | الإجابة |
|---|---|
| Ads | No, my app does not contain ads |
| App access | All functionality is available without special access |
| Target audience | 13–15, 16–17, 18+ |
| News app | No |
| Government app | No |
| Financial features | My app doesn't provide any financial features |
| Health | No |
| Exact alarm (لو سألك) | التطبيق بيستخدم SCHEDULE_EXACT_ALARM لتنبيه الأذان في وقته بالظبط، والمستخدم هو اللي بيوافق عليها |
