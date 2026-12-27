# الأميري ماتش — AmiriMatch

تطبيق أندرويد خفيف لمشاهدة قنوات IPTV والقرآن الكريم على الهواتف والتابلت والرسيفرات، بواجهة عربية داكنة/ذهبية تعمل من Android 6.0 (API 23) وما فوق.

## المزايا

- مشغل HLS مدمج (hls.js) مع مشغل أصلي للقنوات الصوتية والملفات المباشرة.
- 48 فئة، 933 قناة، 8714 خيار جودة/بديل؛ تحميل تدريجي للقنوات لتقليل استهلاك الذاكرة.
- عرض الجودة الفعلية أثناء التشغيل، والتمديد 16:9، ووضع الصوت فقط.
- بدء التشغيل من أقل جودة/أسرع مصدر، مع إعادة محاولة تلقائية والتنقل بين البدائل عند الفشل.
- تحكم كامل بالريموت (D-Pad + Enter + Escape) وتركيز واضح للأزرار.
- بحث فوري في القنوات والفئات، ونوافذ المجموعات والباقات والجودات.
- قسم تحديثات يقرأ `updates.json` من المستودع مع تخزين مؤقت للعمل دون اتصال.

## البناء

المتطلبات: Python 3 مع Pillow لتوليد الأيقونات، وJDK 17، وAndroid SDK يحتوي على `android-34/android.jar` وأدوات Build Tools (`d8.jar` و`apksigner.jar`).

```bash
cd /workspace/amirimatch
python3 tools/make_icon.py
python3 tools/build_catalog.py
python3 tools/build_apk.py --sdk /tmp/opencode/sdk
```

الناتج: `out/AmiriMatch.apk` موقّع بمخططات v1 وv2 وv3، مع `out/AmiriMatch-unsigned.apk` عند الحاجة.

مفتاح التوقيع غير مضمّن في المستودع (`keystore/` مستبعد عبر `.gitignore`)؛ أنشئ مفتاحك الخاص وعدّل مسار المفتاح وكلمة المرور في `tools/build_apk.py` أو استخدم `--no-sign` ثم وقّع يدويًا.

## النشر والتحديثات

- ارفع `AmiriMatch.apk` كمرفق في GitHub Releases، لأن التطبيق يقرأ من:
  `https://github.com/m7372/tmat/releases/latest/download/AmiriMatch.apk`
- عند إصدار جديد: ارفع `version` و`versionCode` في `updates.json` بجذر المستودع وفي `app/src/main/assets/updates.json`، ثم أعد البناء.
- `updates.json` في جذر المستودع هو المصدر الذي يفحصه التطبيق على:
  `https://raw.githubusercontent.com/m7372/tmat/main/updates.json`
- `catalog.json` و`updates.json` داخل الأصول يعملان كنسخة محلية احتياطية دون اتصال.

## بنية المشروع

- `app/src/main/java/com/mh/amirimatch/`: `MainActivity` (WebView والجسر واعتراض الطلبات)، `Engine` (الكتالوج والتحديثات وHTTP والبروكسي وإعادة كتابة M3U8)، `Core` (أدوات مشتركة).
- `app/src/main/assets/`: الواجهة (`index.html`, `style.css`, `app.js`) ومكتبة `hls.min.js` والبيانات `catalog.json` و`updates.json` والأيقونات.
- `data/streams.json`: بيانات المصادر الخام.
- `tools/`: مولّد الكتالوج، مولّد الأيقونات، وسكربت بناء APK.
- `out/`: مخرجات البناء (مستبعدة من Git).

## ملاحظات

- روابط كثير من المصادر المجانية تنتهي صلاحيتها أو تتطلب توكينات محدثة، لذا قد تحتاج `data/streams.json` إلى تحديث دوري ثم إعادة بناء الكتالوج.
- باقات STC TV المحمية بـ DRM (`.mpd`) غير مضمّنة لأن المشغل الحالي يدعم HLS والروابط المباشرة فقط.
- التطبيق مخصص للاستخدام الشخصي مع المصادر المتاحة، ومسؤولية توزيع المحتوى تقع على مستخدم المصدر.
