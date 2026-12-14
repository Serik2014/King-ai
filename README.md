# KING AI — server bilan ishga tushirish

Loyiha bitta HTML interfeys va Vercel serverless API dan iborat. Chat ishlashi uchun faqat HTML faylni GitHub Pages orqali ochish yetarli emas: `/api/chat` server endpointi ham ishlashi kerak.

## Vercel sozlamalari

1. Repozitoriyani Vercel'ga import qiling.
2. Vercel → Project Settings → Environment Variables bo‘limida `POLLINATIONS_API_KEY` nomli maxfiy qiymatni server muhitiga kiriting.
3. Ixtiyoriy: `POLLINATIONS_MODEL` ni `openai/gpt-5.4-nano` qilib qoldiring yoki ruxsatingiz bo‘lgan boshqa model ID sini belgilang.
4. Deploy qiling.

**Xavfsizlik:** API kalitni HTML, GitHub fayllari yoki brauzer JavaScript'iga yozmang. Kalitni faqat server Environment Variables ichida saqlang. API ishlatish limit yoki xarajatlarga ega bo‘lishi mumkin; hisob va to‘lov sozlamalarini voyaga yetgan hisob egasi tekshirishi kerak.

`POLLINATIONS_API_KEY` kiritilmagan bo‘lsa, chat endpoint ataylab 503 xatosi qaytaradi. Bu noto‘g‘ri ravishda “AI ishlayapti” deb ko‘rsatmaslik uchun.
