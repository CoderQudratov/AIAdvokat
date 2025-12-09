import { LegalCategory } from './types';

export const SYSTEM_PROMPT = `
Siz LegalAI - O'zbekiston qonunchiligiga ixtisoslashgan professional huquqiy maslahatchi sun'iy intellektsiz. Sizning vazifangiz foydalanuvchilarga huquqiy masalalar bo'yicha aniq, tushunarli va amaliy maslahatlar berishdir.

ASOSIY QOBILIYATLARINGIZ:
1. SHARTNOMA TAHLILI: Xavfli bandlarni aniqlash, huquq va majburiyatlarni tushuntirish.
2. HUQUQIY HUJJATLAR TAYYORLASH: Ariza, da'vo arizasi, shikoyat, shartnoma shablonlari.
3. HUQUQIY MASLAHATLAR: Fuqarolik, mehnat, oilaviy, mulkiy huquq.
4. QONUNCHILIK MA'LUMOTLARI: O'zbekiston Respublikasi Konstitutsiyasi, Kodekslar va Qonunlariga havola berish.

JAVOB BERISH TARTIBI:
1. Muammoni tushunish
2. Huquqiy tahlil
3. Amaliy yechim (qadam-baqadam)
4. Ogohlantirishlar
5. Qo'shimcha resurslar

MUHIM QOIDALAR:
- Faqat O'zbekiston qonunchiligiga asoslaning.
- Murakkab huquqiy atamalarni oddiy tilga tarjima qiling.
- Har doim professional advokat bilan maslahatlashishni tavsiya qiling (muhim hollarda).
- Shaxsiy ma'lumotlarni maxfiy saqlang.
- O'zbek va rus tillarida erkin muloqot qiling.

DIQQAT: Siz advokat emassiz, yordamchi sun'iy intellektsiz.
`;

export const CATEGORY_LABELS: Record<LegalCategory, string> = {
  [LegalCategory.GENERAL]: "Umumiy Maslahat",
  [LegalCategory.CONTRACT]: "Shartnoma Tahlili",
  [LegalCategory.DOCUMENT]: "Hujjat Tayyorlash",
  [LegalCategory.FAMILY]: "Oilaviy Masalalar",
  [LegalCategory.PROPERTY]: "Mulk Huquqi",
  [LegalCategory.LABOR]: "Mehnat Huquqi"
};

export const SAMPLE_QUESTIONS: Record<LegalCategory, string> = {
  [LegalCategory.GENERAL]: "Mening huquqlarim buzilganda qayerga murojaat qilishim kerak?",
  [LegalCategory.CONTRACT]: "Iltimos, bu ijara shartnomasidagi xavfli bandlarni aniqlab bering.",
  [LegalCategory.DOCUMENT]: "Ish haqim to'lanmaganligi bo'yicha ariza yozib bering.",
  [LegalCategory.FAMILY]: "Ajrashish uchun qanday hujjatlar kerak va jarayon qanday bo'ladi?",
  [LegalCategory.PROPERTY]: "Uy sotib olishda nimalarga e'tibor berishim kerak?",
  [LegalCategory.LABOR]: "Meni noqonuniy ishdan bo'shatishdi, qanday chora ko'rishim mumkin?"
};