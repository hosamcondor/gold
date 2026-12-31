# بوصلة الدهب

سعر الدهب في مصر، توقع يومي مع نسبة صحته، حاسبات، وأخبار مصنفة: https://hosamcondor.github.io/gold/

معلومات للمساعدة، مش نصيحة استثمارية.

## التحديث اليومي
`.github/workflows/update.yml` بيشتغل كل يوم 07:20 UTC، ومرة احتياطي 10:20 UTC. وسعر الأوقية اللحظي بيتجاب من gold-api.com وقت فتح الصفحة:

| الملف | بيعمل إيه |
|---|---|
| `scripts/update.py` | يضيف أسعار الأيام الجديدة ← `data.js` |
| `scripts/model.py` | يدرّب ويختبر التوقع ← `model.js` |
| `scripts/news.py` | يجيب الأخبار ويصنفها ← `news.js` |
| `scripts/log.py` | يسجل التوقع ويقارنه بالواقع ← `track.js` |
| `scripts/check.py` | يفشل لو البيانات قديمة، فيوصلك تنبيه |

للتشغيل يدويًا: Actions ← Update gold prices ← Run workflow.

المواعيد المهمة (`EV` في `app.js`) مكتوبة بالإيد وآخرها 25 مارس 2027، فلازم تتحدث.
