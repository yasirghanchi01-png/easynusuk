
(function(){
  "use strict";
  var END = new Date("2026-12-20T23:59:59+05:00").getTime();
  var $ = function(id){ return document.getElementById(id); };
  var qs = function(s, r){ return (r||document).querySelector(s); };
  var qsa = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };

  /* ================= I18N ================= */
  var I18N = {
    en:{tabc:"Codes Archive",tabh:"🏠 Home — Umrah Guide",h1:"Nusuk Competition Codes Archive",lede:"The competition ended on 20 Dec 2026. These 337 community codes are kept for reference only and may no longer work in the app. Copying a code earns nothing now, and EasyNusuk is independent and not affiliated with Nusuk.",bget:"🔑 View Reference Codes",bsub:"Code Submission Closed",bfeat:"★ Featured Placement Closed",feath:"Featured codes from the season",codesh:"Community codes — kept for reference",howh:"How codes earned keys during the season",s1t:"A code was copied",s1p:"During the season, visitors picked a free code from the list above and pressed Copy.",s2t:"The Nusuk app was opened",s2p:"During the season, entrants opened the official Nusuk app and went to the competition / keys section.",s3t:"The code was pasted",s3p:"During the season, the NG- code was pasted there and confirmed. Codes may no longer work now.",s4t:"A key for both people",s4p:"During the season, both people earned 1 key. The season has ended, so copying a code now does not earn a key.",subh:"Code submission is closed",priceh:"Featured placement is closed",faqh:"Competition questions",fq1:"Is EasyNusuk the official Nusuk website?",fq2:"Are the codes really free? Do I need a login or password?",fq3:"How many times could one code be used?",fq4:"Did Featured placement guarantee an Umrah trip?",fq5:"What happened after the competition ended on 20 December?",copy:"Copy Code",copied:"Copied ✓",open:"Open in Nusuk",report:"Report",homeh:"Your Complete Guide to Islamic Living",homesub:"EasyNusuk helps Muslims live their faith every day and prepare for the sacred journey: daily duas and azkar with references, prayer guidance and times, Quran and Islamic knowledge, Ramadan preparation, family and character, and our flagship step by step Hajj and Umrah guides, all in simple English.",guidesh:"Guides for every rite",duash:"Azkar & duas for the journey",hfaqh:"Frequently asked questions"},
    ar:{tabc:"المسابقة",tabh:"🏠 الرئيسية — دليل العمرة",h1:"أكواد مفاتيح نسك — <em>انتهى الموسم، الأكواد للمرجع فقط</em>",lede:"انتهت المسابقة في 20 ديسمبر 2026. الأكواد المجتمعية أدناه محفوظة للمرجع فقط حتى يُعلن عن مسابقة جديدة، وقد لا تعمل في التطبيق بعد الآن.",bget:"🔑 عرض أكواد المرجع",bsub:"إرسال الأكواد مغلق",bfeat:"★ التمييز مغلق",feath:"الأكواد المميزة من الموسم",codesh:"أكواد المجتمع — محفوظة للمرجع",howh:"كيف كانت الأكواد تمنح المفاتيح خلال الموسم",s1t:"كان الكود يُنسخ",s1p:"خلال الموسم، كان الزوار يختارون كودًا مجانيًا من القائمة أعلاه ويضغطون نسخ.",s2t:"كان تطبيق نسك يُفتح",s2p:"خلال الموسم، كان المشاركون يفتحون تطبيق نسك الرسمي وينتقلون إلى قسم المسابقة / المفاتيح.",s3t:"كان الكود يُلصق",s3p:"خلال الموسم، كان كود NG- يُلصق هناك ويُؤكَّد. قد لا تعمل الأكواد الآن.",s4t:"مفتاح لكلا الشخصين",s4p:"خلال الموسم، كان كلاهما يكسب مفتاحًا واحدًا. انتهى الموسم، فنسخ كود الآن لا يمنح مفتاحًا.",subh:"إرسال الأكواد مغلق",priceh:"التمييز مغلق",faqh:"أسئلة المسابقة",fq1:"هل EasyNusuk هو موقع نسك الرسمي؟",fq2:"هل الأكواد مجانية حقًا؟ هل أحتاج إلى تسجيل دخول أو كلمة مرور؟",fq3:"كم مرة كان يمكن استخدام كود واحد؟",fq4:"هل كان التمييز يضمن رحلة عمرة؟",fq5:"ماذا حدث بعد انتهاء المسابقة في 20 ديسمبر؟",copy:"نسخ الكود",copied:"تم النسخ ✓",open:"افتح في نسك",report:"إبلاغ",homeh:"رحلة عمرتك، <em>بشرح بسيط</em>",homesub:"أدلة العمرة والحج خطوة بخطوة، شرح تطبيق نسك، تصاريح الروضة، الأذكار والأدعية، أساسيات التأشيرة ومساعدة صادقة في الباقات — بإنجليزية بسيطة، للحجاج في كل مكان.",guidesh:"أدلة لكل شعيرة",duash:"أذكار وأدعية للرحلة",hfaqh:"الأسئلة الشائعة"},
    ur:{tabc:"مقابلہ",tabh:"🏠 ہوم — عمرہ گائیڈ",h1:"نسک کی کوڈز — <em>سیزن ختم، کوڈز صرف حوالے کے لیے</em>",lede:"مقابلہ 20 دسمبر 2026 کو ختم ہو گیا۔ نیچے دیے گئے کمیونٹی کوڈز نئے مقابلے کے اعلان تک صرف حوالے کے لیے رکھے گئے ہیں، اور اب ایپ میں شاید کام نہ کریں۔",bget:"🔑 حوالہ کوڈز دیکھیں",bsub:"کوڈ جمع کرنا بند ہے",bfeat:"★ فیچرڈ پلیسمنٹ بند ہے",feath:"سیزن کے فیچرڈ کوڈز",codesh:"کمیونٹی کوڈز — حوالے کے لیے رکھے گئے",howh:"سیزن کے دوران کوڈز سے کیز کیسے ملتی تھیں",s1t:"کوڈ کاپی کیا جاتا تھا",s1p:"سیزن کے دوران زائرین اوپر کی فہرست سے مفت کوڈ چن کر Copy دباتے تھے۔",s2t:"نسک ایپ کھولی جاتی تھی",s2p:"سیزن کے دوران شرکاء آفیشل نسک ایپ کھول کر مقابلہ / کیز والے سیکشن میں جاتے تھے۔",s3t:"کوڈ پیسٹ کیا جاتا تھا",s3p:"سیزن کے دوران NG- کوڈ وہاں پیسٹ کر کے تصدیق کی جاتی تھی۔ اب کوڈز شاید کام نہ کریں۔",s4t:"دونوں کو ایک کی",s4p:"سیزن کے دوران دونوں کو 1 کی ملتی تھی۔ سیزن ختم ہو گیا ہے، اس لیے اب کوڈ کاپی کرنے سے کی نہیں ملتی۔",subh:"کوڈ جمع کرنا بند ہے",priceh:"فیچرڈ پلیسمنٹ بند ہے",faqh:"مقابلے کے سوالات",fq1:"کیا EasyNusuk آفیشل نسک ویب سائٹ ہے؟",fq2:"کیا کوڈز واقعی مفت ہیں؟ کیا لاگ اِن یا پاس ورڈ چاہیے؟",fq3:"ایک کوڈ کتنی بار استعمال ہو سکتا تھا؟",fq4:"کیا فیچرڈ پلیسمنٹ عمرہ کی ضمانت دیتی تھی؟",fq5:"20 دسمبر کو مقابلہ ختم ہونے کے بعد کیا ہوا؟",copy:"کوڈ کاپی کریں",copied:"کاپی ہو گیا ✓",open:"نسک میں کھولیں",report:"رپورٹ",homeh:"آپ کا عمرہ سفر، <em>آسان الفاظ میں</em>",homesub:"قدم بہ قدم عمرہ و حج گائیڈز، نسک ایپ کی وضاحت، روضہ پرمٹ، اذکار و دعائیں، ویزا کی بنیادی باتیں اور دیانتدارانہ پیکیج رہنمائی — سادہ انگریزی میں، دنیا بھر کے زائرین کے لیے۔",guidesh:"ہر رکن کے لیے گائیڈز",duash:"سفر کے اذکار و دعائیں",hfaqh:"اکثر پوچھے جانے والے سوالات"},
    id:{tabc:"Kompetisi",tabh:"🏠 Beranda — Panduan Umrah",h1:"Kode Kunci Nusuk — <em>Musim Berakhir, Kode untuk Referensi</em>",lede:"Kompetisi berakhir pada 20 Desember 2026. Kode komunitas di bawah ini disimpan hanya untuk referensi sampai kompetisi baru diumumkan, dan mungkin tidak lagi berfungsi di aplikasi.",bget:"🔑 Lihat Kode Referensi",bsub:"Pengiriman Kode Ditutup",bfeat:"★ Penempatan Unggulan Ditutup",feath:"Kode unggulan dari musim lalu",codesh:"Kode komunitas — disimpan untuk referensi",howh:"Bagaimana kode menghasilkan kunci selama musim",s1t:"Kode disalin",s1p:"Selama musim, pengunjung memilih kode gratis dari daftar di atas dan menekan Salin.",s2t:"Aplikasi Nusuk dibuka",s2p:"Selama musim, peserta membuka aplikasi resmi Nusuk dan masuk ke bagian kompetisi / kunci.",s3t:"Kode ditempel",s3p:"Selama musim, kode NG- ditempel di sana dan dikonfirmasi. Kode mungkin tidak lagi berfungsi sekarang.",s4t:"Satu kunci untuk kedua orang",s4p:"Selama musim, kedua orang mendapat 1 kunci. Musim telah berakhir, jadi menyalin kode sekarang tidak menghasilkan kunci.",subh:"Pengiriman kode ditutup",priceh:"Penempatan Unggulan ditutup",faqh:"Pertanyaan kompetisi",fq1:"Apakah EasyNusuk situs resmi Nusuk?",fq2:"Apakah kodenya benar-benar gratis? Perlukah login atau kata sandi?",fq3:"Berapa kali satu kode bisa dipakai selama musim?",fq4:"Apakah penempatan Unggulan menjamin perjalanan Umrah?",fq5:"Apa yang terjadi setelah kompetisi berakhir pada 20 Desember?",copy:"Salin Kode",copied:"Tersalin ✓",open:"Buka di Nusuk",report:"Lapor",homeh:"Perjalanan Umrah Anda, <em>Dijelaskan dengan Sederhana</em>",homesub:"Panduan Umrah dan Haji langkah demi langkah, penjelasan aplikasi Nusuk, izin Rawdah, azkar dan doa, dasar visa dan bantuan paket yang jujur — dalam bahasa Inggris sederhana, untuk jamaah di mana pun.",guidesh:"Panduan untuk setiap rukun",duash:"Azkar & doa untuk perjalanan",hfaqh:"Pertanyaan yang sering diajukan"},
    bn:{tabc:"প্রতিযোগিতা",tabh:"🏠 হোম — ওমরাহ গাইড",h1:"নুসুক কি কোড — <em>মৌসুম শেষ, কোড শুধু রেফারেন্সের জন্য</em>",lede:"প্রতিযোগিতা ২০ ডিসেম্বর ২০২৬-এ শেষ হয়েছে। নিচের কমিউনিটি কোডগুলো নতুন প্রতিযোগিতা ঘোষণা না হওয়া পর্যন্ত শুধু রেফারেন্সের জন্য রাখা হয়েছে, এবং অ্যাপে এখন আর কাজ নাও করতে পারে।",bget:"🔑 রেফারেন্স কোড দেখুন",bsub:"কোড জমা বন্ধ",bfeat:"★ ফিচার্ড প্লেসমেন্ট বন্ধ",feath:"মৌসুমের ফিচার্ড কোড",codesh:"কমিউনিটি কোড — রেফারেন্সের জন্য রাখা",howh:"মৌসুমে কোড থেকে কীভাবে কি পাওয়া যেত",s1t:"কোড কপি করা হতো",s1p:"মৌসুমে দর্শনার্থীরা উপরের তালিকা থেকে ফ্রি কোড বেছে কপি চাপতেন।",s2t:"নুসুক অ্যাপ খোলা হতো",s2p:"মৌসুমে অংশগ্রহণকারীরা অফিসিয়াল নুসুক অ্যাপ খুলে প্রতিযোগিতা / কি বিভাগে যেতেন।",s3t:"কোড পেস্ট করা হতো",s3p:"মৌসুমে NG- কোড সেখানে পেস্ট করে নিশ্চিত করা হতো। এখন কোড আর কাজ নাও করতে পারে।",s4t:"দুজনের জন্যই একটি কি",s4p:"মৌসুমে দুজনেই 1টি কি পেতেন। মৌসুম শেষ, তাই এখন কোড কপি করলে কি পাওয়া যায় না।",subh:"কোড জমা বন্ধ",priceh:"ফিচার্ড প্লেসমেন্ট বন্ধ",faqh:"প্রতিযোগিতার প্রশ্ন",fq1:"EasyNusuk কি অফিসিয়াল নুসুক ওয়েবসাইট?",fq2:"কোডগুলো কি সত্যিই ফ্রি? লগইন বা পাসওয়ার্ড লাগবে?",fq3:"মৌসুমে একটি কোড কতবার ব্যবহার করা যেত?",fq4:"ফিচার্ড প্লেসমেন্ট কি ওমরাহ ভ্রমণের নিশ্চয়তা দিত?",fq5:"২০ ডিসেম্বর প্রতিযোগিতা শেষ হওয়ার পর কী হলো?",copy:"কোড কপি করুন",copied:"কপি হয়েছে ✓",open:"নুসুকে খুলুন",report:"রিপোর্ট",homeh:"আপনার ওমরাহ যাত্রা, <em>সহজ ভাষায় ব্যাখ্যা</em>",homesub:"ধাপে ধাপে ওমরাহ ও হজ গাইড, নুসুক অ্যাপের ব্যাখ্যা, রওদাহ পারমিট, আজকার ও দোয়া, ভিসার মূল বিষয় এবং সৎ প্যাকেজ সহায়তা — সহজ ইংরেজিতে, সব জায়গার তীর্থযাত্রীদের জন্য।",guidesh:"প্রতিটি রুকনের জন্য গাইড",duash:"যাত্রার আজকার ও দোয়া",hfaqh:"সাধারণ জিজ্ঞাসা"},
    tr:{tabc:"Yarışma",tabh:"🏠 Ana Sayfa — Umre Rehberi",h1:"Nusuk Anahtar Kodları — <em>Sezon Bitti, Kodlar Referans İçin</em>",lede:"Yarışma 20 Aralık 2026'da sona erdi. Aşağıdaki topluluk kodları, yeni bir yarışma duyurulana kadar yalnızca referans için saklanmaktadır ve uygulamada artık çalışmayabilir.",bget:"🔑 Referans Kodlarını Gör",bsub:"Kod Gönderimi Kapalı",bfeat:"★ Öne Çıkarma Kapalı",feath:"Sezondan öne çıkan kodlar",codesh:"Topluluk kodları — referans için saklanıyor",howh:"Sezon boyunca kodlar nasıl anahtar kazandırıyordu",s1t:"Kod kopyalanırdı",s1p:"Sezon boyunca ziyaretçiler yukarıdaki listeden ücretsiz bir kod seçip Kopyala'ya basardı.",s2t:"Nusuk uygulaması açılırdı",s2p:"Sezon boyunca katılımcılar resmi Nusuk uygulamasını açıp yarışma / anahtarlar bölümüne giderdi.",s3t:"Kod yapıştırılırdı",s3p:"Sezon boyunca NG- kodu oraya yapıştırılıp onaylanırdı. Kodlar artık çalışmayabilir.",s4t:"İki kişiye de bir anahtar",s4p:"Sezon boyunca iki kişi de 1 anahtar kazanırdı. Sezon sona erdi, bu yüzden şimdi kod kopyalamak anahtar kazandırmaz.",subh:"Kod gönderimi kapalı",priceh:"Öne çıkarma kapalı",faqh:"Yarışma soruları",fq1:"EasyNusuk resmi Nusuk sitesi mi?",fq2:"Kodlar gerçekten ücretsiz mi? Giriş veya şifre gerekiyor mu?",fq3:"Sezon boyunca bir kod kaç kez kullanılabilirdi?",fq4:"Öne çıkarma Umre seyahatini garanti eder miydi?",fq5:"20 Aralık'ta yarışma bittikten sonra ne oldu?",copy:"Kodu Kopyala",copied:"Kopyalandı ✓",open:"Nusuk'ta Aç",report:"Bildir",homeh:"Umre Yolculuğunuz, <em>Sade Bir Dille</em>",homesub:"Adım adım Umre ve Hac rehberleri, Nusuk uygulaması açıklaması, Ravda izinleri, zikirler ve dualar, vize temelleri ve dürüst paket yardımı — sade İngilizceyle, her yerdeki hacılar için.",guidesh:"Her rükün için rehberler",duash:"Yolculuk için zikirler ve dualar",hfaqh:"Sık sorulan sorular"},
    fa:{tabc:"مسابقه",tabh:"🏠 خانه — راهنمای عمره",h1:"کدهای کلید نسک — <em>فصل پایان یافت، کدها فقط برای مرجع</em>",lede:"مسابقه در ۲۰ دسامبر ۲۰۲۶ پایان یافت. کدهای انجمن در زیر فقط برای مرجع نگه داشته شده‌اند تا مسابقهٔ جدیدی اعلام شود و ممکن است دیگر در برنامه کار نکنند.",bget:"🔑 مشاهدهٔ کدهای مرجع",bsub:"ارسال کد بسته است",bfeat:"★ جایگاه ویژه بسته است",feath:"کدهای ویژهٔ فصل گذشته",codesh:"کدهای انجمن — برای مرجع نگه داشته شده‌اند",howh:"کدها در طول فصل چگونه کلید می‌دادند",s1t:"کد کپی می‌شد",s1p:"در طول فصل، بازدیدکنندگان یک کد رایگان از فهرست بالا انتخاب می‌کردند و «کپی» را می‌زدند.",s2t:"برنامهٔ نسک باز می‌شد",s2p:"در طول فصل، شرکت‌کنندگان برنامهٔ رسمی نسک را باز می‌کردند و به بخش مسابقه / کلیدها می‌رفتند.",s3t:"کد چسبانده می‌شد",s3p:"در طول فصل، کد NG- آنجا چسبانده و تأیید می‌شد. کدها ممکن است اکنون دیگر کار نکنند.",s4t:"یک کلید برای هر دو نفر",s4p:"در طول فصل، هر دو نفر ۱ کلید می‌گرفتند. فصل پایان یافته است، پس کپی کردن کد اکنون کلید نمی‌دهد.",subh:"ارسال کد بسته است",priceh:"جایگاه ویژه بسته است",faqh:"پرسش‌های مسابقه",fq1:"آیا EasyNusuk وب‌سایت رسمی نسک است؟",fq2:"آیا کدها واقعاً رایگان‌اند؟ آیا ورود یا گذرواژه لازم است؟",fq3:"در طول فصل هر کد چند بار قابل استفاده بود؟",fq4:"آیا جایگاه ویژه سفر عمره را تضمین می‌کرد؟",fq5:"پس از پایان مسابقه در ۲۰ دسامبر چه اتفاقی افتاد؟",copy:"کپی کد",copied:"کپی شد ✓",open:"باز کردن در نسک",report:"گزارش",homeh:"سفر عمره شما، <em>به زبان ساده</em>",homesub:"راهنمای گام‌به‌گام عمره و حج، توضیح برنامه نسک، مجوز روضه، اذکار و دعاها، اصول ویزا و کمک صادقانه برای بسته‌ها — به انگلیسی ساده، برای زائران همه‌جا.",guidesh:"راهنما برای هر رکن",duash:"اذکار و دعاهای سفر",hfaqh:"پرسش‌های متداول"},
    ms:{tabc:"Pertandingan",tabh:"🏠 Laman Utama — Panduan Umrah",h1:"Kod Kunci Nusuk — <em>Musim Tamat, Kod untuk Rujukan</em>",lede:"Pertandingan tamat pada 20 Disember 2026. Kod komuniti di bawah disimpan untuk rujukan sahaja sehingga pertandingan baharu diumumkan, dan mungkin tidak lagi berfungsi dalam aplikasi.",bget:"🔑 Lihat Kod Rujukan",bsub:"Penghantaran Kod Ditutup",bfeat:"★ Penempatan Pilihan Utama Ditutup",feath:"Kod pilihan utama dari musim lalu",codesh:"Kod komuniti — disimpan untuk rujukan",howh:"Bagaimana kod menghasilkan kunci semasa musim",s1t:"Kod disalin",s1p:"Semasa musim, pelawat memilih kod percuma dari senarai di atas dan menekan Salin.",s2t:"Aplikasi Nusuk dibuka",s2p:"Semasa musim, peserta membuka aplikasi rasmi Nusuk dan pergi ke bahagian pertandingan / kunci.",s3t:"Kod ditampal",s3p:"Semasa musim, kod NG- ditampal di sana dan disahkan. Kod mungkin tidak lagi berfungsi sekarang.",s4t:"Satu kunci untuk kedua-dua orang",s4p:"Semasa musim, kedua-dua orang mendapat 1 kunci. Musim telah tamat, jadi menyalin kod sekarang tidak menghasilkan kunci.",subh:"Penghantaran kod ditutup",priceh:"Penempatan Pilihan Utama ditutup",faqh:"Soalan pertandingan",fq1:"Adakah EasyNusuk laman web rasmi Nusuk?",fq2:"Adakah kod ini benar-benar percuma? Perlukah log masuk atau kata laluan?",fq3:"Berapa kali satu kod boleh digunakan semasa musim?",fq4:"Adakah penempatan Pilihan Utama menjamin perjalanan Umrah?",fq5:"Apa yang berlaku selepas pertandingan tamat pada 20 Disember?",copy:"Salin Kod",copied:"Disalin ✓",open:"Buka dalam Nusuk",report:"Lapor",homeh:"Perjalanan Umrah Anda, <em>Diterangkan Secara Mudah</em>",homesub:"Panduan Umrah dan Haji langkah demi langkah, penerangan aplikasi Nusuk, permit Rawdah, azkar dan doa, asas visa dan bantuan pakej yang jujur — dalam bahasa Inggeris mudah, untuk jemaah di mana sahaja.",guidesh:"Panduan untuk setiap rukun",duash:"Azkar & doa untuk perjalanan",hfaqh:"Soalan lazim"},
    ha:{tabc:"Gasa",tabh:"🏠 Gida — Jagorar Umrah",h1:"Lambobin Makullin Nusuk — <em>Lokaci Ya Ƙare, Lambobi Don Nuni Kawai</em>",lede:"Gasa ta ƙare a ranar 20 ga Disamba 2026. Lambobin al'umma da ke ƙasa an ajiye su don nuni kawai har sai an sanar da sabuwar gasa, kuma watakila ba za su sake aiki a manhajar ba.",bget:"🔑 Duba Lambobin Nuni",bsub:"Aika Lamba A Rufe Yake",bfeat:"★ Matsayin Musamman A Rufe Yake",feath:"Lambobin musamman na lokacin da ya gabata",codesh:"Lambobin al'umma — an ajiye don nuni",howh:"Yadda lambobi suka ba da makullai a lokacin gasa",s1t:"Ana kwafin lamba",s1p:"A lokacin gasa, baƙi suna zaɓar lamba kyauta daga jerin sama su danna Kwafi.",s2t:"Ana buɗe manhajar Nusuk",s2p:"A lokacin gasa, mahalarta suna buɗe manhajar Nusuk ta hukuma su je sashen gasa / makullai.",s3t:"Ana liƙe lamba",s3p:"A lokacin gasa, ana liƙe lambar NG- a can a tabbatar. Lambobin watakila ba za su sake aiki yanzu ba.",s4t:"Makulli ɗaya ga mutane biyu",s4p:"A lokacin gasa, mutane biyu suna samun makulli 1 kowanne. Lokaci ya ƙare, don haka kwafin lamba yanzu ba ya ba da makulli.",subh:"Aika lamba a rufe yake",priceh:"Matsayin Musamman a rufe yake",faqh:"Tambayoyin gasa",fq1:"Shin EasyNusuk shi ne shafin Nusuk na hukuma?",fq2:"Lambobin da gaske kyauta ne? Ana buƙatar shiga ko kalmar sirri?",fq3:"Sau nawa za a iya amfani da lamba ɗaya a lokacin gasa?",fq4:"Shin matsayin Musamman yana tabbatar da tafiyar Umrah a lokacin?",fq5:"Me ya faru bayan gasa ta ƙare a ranar 20 ga Disamba?",copy:"Kwafi Lamba",copied:"An Kwafi ✓",open:"Buɗe a Nusuk",report:"Rahoto",homeh:"Tafiyar Umrah ɗinka, <em>Cikin Sauƙi</em>",homesub:"Jagororin Umrah da Hajji mataki-mataki, bayanin manhajar Nusuk, izinin Rawdah, azkar da addu'o'i, asalin biza da taimakon fakiti na gaskiya — cikin Turanci mai sauƙi, ga mahajjata a ko'ina.",guidesh:"Jagorori ga kowane rukuni",duash:"Azkar da addu'o'i don tafiya",hfaqh:"Tambayoyin da ake yawan yi"},
    fr:{tabc:"Concours",tabh:"🏠 Accueil — Guide Omra",h1:"Codes Clés Nusuk — <em>Saison Terminée, Codes à Titre de Référence</em>",lede:"Le concours s'est terminé le 20 décembre 2026. Les codes communautaires ci-dessous sont conservés à titre de référence uniquement jusqu'à l'annonce d'un nouveau concours, et ils peuvent ne plus fonctionner dans l'application.",bget:"🔑 Voir les Codes de Référence",bsub:"Envoi de Codes Fermé",bfeat:"★ Placement Mis en Avant Fermé",feath:"Codes mis en avant de la saison",codesh:"Codes communautaires — conservés à titre de référence",howh:"Comment les codes donnaient des clés pendant la saison",s1t:"Un code était copié",s1p:"Pendant la saison, les visiteurs choisissaient un code gratuit dans la liste ci-dessus et appuyaient sur Copier.",s2t:"L'application Nusuk était ouverte",s2p:"Pendant la saison, les participants ouvraient l'application officielle Nusuk et allaient dans la section concours / clés.",s3t:"Le code était collé",s3p:"Pendant la saison, le code NG- y était collé et confirmé. Les codes peuvent ne plus fonctionner maintenant.",s4t:"Une clé pour les deux personnes",s4p:"Pendant la saison, les deux personnes gagnaient 1 clé. La saison est terminée, copier un code maintenant ne donne donc pas de clé.",subh:"L'envoi de codes est fermé",priceh:"Le placement Mis en Avant est fermé",faqh:"Questions sur le concours",fq1:"EasyNusuk est-il le site officiel de Nusuk ?",fq2:"Les codes sont-ils vraiment gratuits ? Faut-il un identifiant ou un mot de passe ?",fq3:"Combien de fois un code pouvait-il être utilisé pendant la saison ?",fq4:"Le placement Mis en Avant garantissait-il un voyage Omra ?",fq5:"Que s'est-il passé après la fin du concours le 20 décembre ?",copy:"Copier le Code",copied:"Copié ✓",open:"Ouvrir dans Nusuk",report:"Signaler",homeh:"Votre Voyage Omra, <em>Expliqué Simplement</em>",homesub:"Guides Omra et Hajj étape par étape, l'application Nusuk expliquée, permis Rawdah, azkar et duas, bases du visa et aide honnête pour les forfaits — en anglais simple, pour les pèlerins du monde entier.",guidesh:"Guides pour chaque rite",duash:"Azkar et duas pour le voyage",hfaqh:"Questions fréquentes"}
  };
  var RTL = {ar:1, ur:1, fa:1};
  var curLang = "en";
  function T(){ return I18N[curLang] || I18N.en; }

  /* language switcher — header me insert */
  var sel = document.createElement("select");
  sel.className = "langsel"; sel.id = "lang-select";
  sel.setAttribute("aria-label","Language");
  sel.innerHTML = '<option value="en">🌐 English</option><option value="ar">العربية</option><option value="ur">اردو</option><option value="id">Bahasa Indonesia</option><option value="bn">বাংলা</option><option value="tr">Türkçe</option><option value="fa">فارسی</option><option value="ms">Bahasa Melayu</option><option value="ha">Hausa</option><option value="fr">Français</option>';
  var tabsBox = qs(".mainnav") || qs(".viewtabs");
  if (tabsBox && tabsBox.parentNode) tabsBox.parentNode.insertBefore(sel, tabsBox);
  sel.addEventListener("change", function(){ applyLang(sel.value); });

  function setText(node, txt){ if (node) node.textContent = txt; }
  function applyLang(lang){
    curLang = I18N[lang] ? lang : "en";
    var t = T();
    document.documentElement.lang = curLang;
    document.documentElement.dir = RTL[curLang] ? "rtl" : "ltr";
    $("tab-comp").textContent = t.tabc;
    /* page nav labels stay as page names */
    var h1 = qs("#view-comp .hero h1"); if (h1) h1.innerHTML = t.h1;
    setText(qs("#view-comp .hero .lede"), t.lede);
    var ctas = qsa("#view-comp .hero-ctas a");
    if (ctas[0]) ctas[0].textContent = t.bget;
    if (ctas[1]) ctas[1].textContent = t.bsub;
    if (ctas[2]) ctas[2].textContent = t.bfeat;
    setText(qs(".featured-band h2"), t.feath);
    setText(qs("#codes h2"), t.codesh);
    setText(qs("#how h2"), t.howh);
    var steps = qsa("#how .step");
    var st = [[t.s1t,t.s1p],[t.s2t,t.s2p],[t.s3t,t.s3p],[t.s4t,t.s4p]];
    steps.forEach(function(el, i){ if (st[i]){ setText(el.querySelector("h3"), st[i][0]); setText(el.querySelector("p"), st[i][1]); } });
    setText(qs("#submit h2"), t.subh);
    setText(qs("#submit-form .form-btn"), t.bsub);
    setText(qs("#featured-pricing h2"), t.priceh);
    setText(qs("#faq-comp h2"), t.faqh);
    var sums = qsa("#faq-comp summary");
    [t.fq1,t.fq2,t.fq3,t.fq4,t.fq5].forEach(function(q, i){ if (sums[i]) sums[i].textContent = q; });
    var hh = $("home-h"); if (hh) hh.innerHTML = t.homeh;
    setText($("home-sub"), t.homesub);
    setText(qs("#h-guides h2"), t.guidesh);
    setText(qs("#duas h2"), t.duash);
    setText(qs("#h-faq h2"), t.hfaqh);
    render();
  }

  /* ================= VIEWS ================= */
  var trendActive = Date.now() <= END;
  var VIEWS = ["home","guides","azkar","namaz","articles","qibla","qa","quiz","comp","privacy"];
  function defaultView(){
    var h = (location.hash||"").replace("#","");
    if (VIEWS.indexOf(h) > -1) return h;
    if (h === "competition") return "comp";
    return "home";
  }
  function showView(name, scrollTarget){
    if (VIEWS.indexOf(name) === -1) name = "home";
    VIEWS.forEach(function(v){
      var el = $("view-" + v); if (el) el.hidden = (v !== name);
      var tab = $("tab-" + v); if (tab) tab.setAttribute("aria-selected", v === name ? "true" : "false");
    });
    var notes = {
      comp: "The competition ended on 20 Dec 2026 — the codes here are kept for reference only, and the site now normally opens on Home.",
      home: "🏠 Welcome to <b>EasyNusuk</b> — choose any page from the menu above.",
      guides: "🕋 <b>Hajj &amp; Umrah Guides</b> — step-by-step guides for every rite.",
      azkar: "🤲 <b>Azkar &amp; Duas</b> — Arabic with English translation.",
      namaz: "🕌 <b>Namaz</b> — live prayer times, raka'at table and Wudu steps.",
      articles: "📰 <b>Articles</b> — practical reads for pilgrims.",
      qibla: "🧭 <b>Qibla Finder</b> — direction of the Kaaba from where you are.",
      qa: "❓ <b>Question &amp; Answers</b> — grouped by topic.",
      quiz: "🏆 <b>Islamic Quiz</b> — 12 questions. Good luck!",
      privacy: "🔒 <b>Privacy Policy</b> — what this site collects, cookies and advertising, in plain words."
    };
    $("mode-note").innerHTML = notes[name] || "";
    try { history.replaceState(null, "", "#" + name); } catch(e){}
    if (scrollTarget){
      var el2 = qs(scrollTarget);
      if (el2){ setTimeout(function(){ el2.scrollIntoView({behavior:"smooth"}); }, 60); observeReveals(); return; }
    }
    window.scrollTo({top:0, behavior:"smooth"});
    observeReveals();
    if (name === "quiz") renderQuiz();
  }
  document.addEventListener("click", function(e){
    var v = e.target.closest("[data-view]");
    if (v){
      e.preventDefault();
      var target = v.getAttribute("data-view");
      var href = v.getAttribute("href") || "";
      var anchor = (href && href.charAt(0) === "#" && href.length > 1) ? href : null;
      showView(target, anchor);
    }
  });
  VIEWS.forEach(function(v){ var t = $("tab-" + v); if (t) t.addEventListener("click", function(){ showView(v); }); });

  /* ================= MOBILE NAV — slim bar + collapsible page panel ================= */
  var navToggle = $("nav-toggle"), mainNav = $("mainnav");
  function closeMobileNav(){ if (mainNav) mainNav.classList.remove("open"); if (navToggle){ navToggle.setAttribute("aria-expanded","false"); navToggle.innerHTML = "☰ Menu"; } }
  if (navToggle && mainNav){
    navToggle.addEventListener("click", function(e){
      e.stopPropagation();
      var open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.innerHTML = open ? "✕ Close" : "☰ Menu";
    });
    mainNav.addEventListener("click", function(e){ if (e.target.closest("[data-view]")) closeMobileNav(); });
    document.addEventListener("click", function(e){ if (mainNav.classList.contains("open") && !e.target.closest(".topnav")) closeMobileNav(); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeMobileNav(); });
  }

  /* ================= TOAST + COPY ================= */
  var toastTimer = null;
  function toast(msg){
    var t = $("toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 3200);
  }
  function copyText(text, okMsg){
    function done(){ toast(okMsg); }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    } else { fallback(); }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); }
      catch(e){ toast("Copy failed — please select and copy manually: " + text); }
      document.body.removeChild(ta);
    }
  }

  /* ================= CODES ================= */
  var FLAGS = {"Pakistan":"🇵🇰","Indonesia":"🇮🇩","Bangladesh":"🇧🇩","India":"🇮🇳","Malaysia":"🇲🇾","Nigeria":"🇳🇬","Egypt":"🇪🇬","Türkiye":"🇹🇷","UAE":"🇦🇪","Saudi Arabia":"🇸🇦","United Kingdom":"🇬🇧","United States":"🇺🇸","Kuwait":"🇰🇼","Kazakhstan":"🇰🇿","Other":"🌍"};
    var codes = [
    {code:"NG-mFajol2X", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-Nsn3Ge4c", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-9iCNlVLj", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-W1DuoxZc", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-lQOQwl1X", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-H8T6EOHL", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-OUEDGOtd", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-uCuTJ4HF", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-GnY5wiNv", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-D840lAYA", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-JrXac89w", name:"nusukkey.xyz", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-fvlYyHhd", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-ZiqRWvwe", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-jK7U4cdd", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-b974VVeP", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-GTqkdX1D", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-wYApFRqd", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-ge7cMTjS", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-01r3vVwm", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-01rNmwaY", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-024ESi0I", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-02QL6VPB", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-02laBoNZ", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-02tCxpCI", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-031bz2Pt", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-04H7xPKS", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-06Pz7Hon", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-07NE89MZ", name:"umrahcodes.click", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-M7RDGWBA", name:"nusukkey.com", country:"United Arab Emirates", countryCode:"AE", status:"Unverified", live:true},
    {code:"NG-5VQBJF42", name:"nusukkey.com", country:"Kuwait", countryCode:"KW", status:"Unverified", live:true},
    {code:"NG-8YXAK41U", name:"nusukkey.com", country:"Malaysia", countryCode:"MY", status:"Unverified", live:true},
    {code:"NG-LMZFOGCE", name:"nusukkey.com", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-N8JHTTX5", name:"nusukkey.com", country:"United Kingdom", countryCode:"GB", status:"Unverified", live:true},
    {code:"NG-6VXK4USN", name:"nusukkey.com", country:"Kazakhstan", countryCode:"KZ", status:"Unverified", live:true},
    {code:"NG-IJY4WUOU", name:"nusukkey.com", country:"Kazakhstan", countryCode:"KZ", status:"Unverified", live:true},
    {code:"NG-OF8II3LU", name:"nusukkey.com", country:"Saudi Arabia", countryCode:"SA", status:"Unverified", live:true},
    {code:"NG-11GBMR4J", name:"nusukkey.com", country:"Kuwait", countryCode:"KW", status:"Unverified", live:true},
    {code:"NG-8UULBLUF", name:"nusukkey.com", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-PkKZWK8B", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-DkJSDpLD", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-wSOHqbVo", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-F83np52b", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-1er3aFL6", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-6F9rdx31", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-eijjb4Cc", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-2vCYvlXU", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-9xv5N4nk", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-b3wo1u9U", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-Df6oe7wU", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-dtCgVUsI", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-BiV65N3s", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-9Doa62oP", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-fwb9F2aq", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-FAoC3M5H", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-5x1GSRUT", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-hqy7FtyV", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-dS0iPbnU", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-Ws4mMlqx", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-BVbsWdMe", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-QnKIiPMv", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-tZvkg8MD", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-NrN69Zah", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-ix8zAjnd", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-x7C4c3qX", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-Rjti3oLq", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-rPO5zWGC", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-vXdFVaS2", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-zPAHNT0u", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-yOeBDfuT", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-CEkvD7ji", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-LSj4vjuU", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-wx9Cil7h", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-0OrxkTos", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-XiPf5Qzc", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-bP3raRh5", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-TmMm5IRs", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-kMs7oUyc", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-FXH6HhCo", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-pBcCZM3u", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-f1ICV7by", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-t9ocGXUI", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-bBS0R7Jo", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-WOKgy6lL", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-xq8MNBrf", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-RqW5CdQT", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-CIh1VmGl", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-Fja0oxLN", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-YT2qWYys", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-Iw1tUwU1", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-m1VX9SVQ", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-1GAlE8b3", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-yXlZLraU", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-SWd2ZOtA", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-G0tW1vi9", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-mhJR81sX", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-GGRwuMUH", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-LItfr906", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-JfMn3byn", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-b2mGXl00", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-JZZPvJSn", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-e99yehZi", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-Ce23oR7X", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-vm0g164A", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-tyZ32xlk", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-SYxzErpC", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Tl6js63Z", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-tygK2Xfx", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-BtGbKQ1K", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-hnPqnhF9", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-onGc027l", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-hZgDK2oj", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-eGVR5ws2", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-tfC9xuBG", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-jRsOPeWF", name:"EasyNusuk user", country:"Nigeria", countryCode:"NG", status:"Unverified", live:true},
    {code:"NG-HYwJinFV", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-UlIBacve", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-saifsaif", name:"EasyNusuk user", country:"Nigeria", countryCode:"NG", status:"Unverified", live:true},
    {code:"NG-JI2sxBiL", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-1xBYoDzv", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-zpZ0mPUq", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-JkJcitW6", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-uRA2OoVX", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-xw5U5hsY", name:"EasyNusuk user", country:"Lainnya", countryCode:"", status:"Unverified", live:true},
    {code:"NG-Uxt6lvQd", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-Hu14mXyg", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-6SDteVg8", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-tTQLEo43", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-UMsc0g2Y", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-YRCDKtsP", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-YbtruJvK", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-FaRmnsvn", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-9TUd12p5", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-5Fj1p1Nt", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-kKMD6NOd", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Z79R1PTx", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-IGTEdlvS", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-5qfWtX6D", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-S1VQ17HL", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-5gH5KCD2", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-uLz7c28M", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-YZrdt3ol", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-5cNV5FDt", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-k40iUC8G", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-qxDfDpr6", name:"EasyNusuk user", country:"India", countryCode:"IN", status:"Unverified", live:true},
    {code:"NG-aG4wnIEB", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-1EDleCI6", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-nHjPZTCL", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-gxynG1A1", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-nY9vfkAQ", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-yZ22Efm3", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-wfM1WKIW", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-rDGkLc8A", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-XqhEJWi7", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-fpuKOLwJ", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-uJBWIpFF", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-9571Mi3n", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-ZdFfDp04", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-CPKNxARx", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-XT90Fe2P", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-sXpIXqSG", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-l6AF3S6e", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-qic2aZAt", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-MwvSHxxh", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-PXPnaJk6", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-JBFe0Xik", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-Ef7G7i95", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-CzrR0kbn", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-gKmyzBEw", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-HznZZdm1", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Y6IWVlHJ", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-kjufLxmP", name:"EasyNusuk user", country:"Malaysia", countryCode:"MY", status:"Unverified", live:true},
    {code:"NG-GZpwSmwJ", name:"EasyNusuk user", country:"Malaysia", countryCode:"MY", status:"Unverified", live:true},
    {code:"NG-l01t29ky", name:"EasyNusuk user", country:"Malaysia", countryCode:"MY", status:"Unverified", live:true},
    {code:"NG-OTyQoARv", name:"EasyNusuk user", country:"Malaysia", countryCode:"MY", status:"Unverified", live:true},
    {code:"NG-oFsvac9P", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-QAqXJUgt", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-NTFKyhwv", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Sa4iH2da", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-3yhD7KSb", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-wAR9fKhj", name:"EasyNusuk user", country:"Nigeria", countryCode:"NG", status:"Unverified", live:true},
    {code:"NG-PFHikcqA", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Y281PLGL", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-nd44Jac5", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-FPZU1Szw", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-LZbrhngw", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-sb7R4u9t", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-S4GsEk6X", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-3tt1TMSR", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-dm0Qi3uc", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-2xeYZGdr", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-ghOWMgqQ", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-b6iO7fmj", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-df44oFmD", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-1kIF4aMV", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-kJ990v2o", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-wQRAw3IR", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-5J4zGIup", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-U5TUlb7V", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Higbbcia", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-7jSwDs9Y", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-lY8n6Lhu", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-4PvTiry1", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-oaCS7g7Y", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-21fBIpgY", name:"EasyNusuk user", country:"India", countryCode:"IN", status:"Unverified", live:true},
    {code:"NG-AD1QKgXW", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-en9SJvNP", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-ScKNA6Dj", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-IYqc0n6J", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-yTnVHcO7", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-1JaIab5c", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-DTS8aU3p", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-n28XB7AW", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-myloLfIX", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-dokYNjw5", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-6dIl4ce5", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-mtTwLXbn", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Je6SFaOQ", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-t3n3GtzR", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-qpGILimv", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-wN6wF5zp", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-UFRvh03R", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-mXSXKltk", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-KOXasr5I", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-EqQGOqy6", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-337HnTV7", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-5KhBe9oC", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-9auKzf2Y", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-kHhf7ivg", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-DvS4MLb7", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-217nKGYo", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-IpVhxjgA", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Ov1lnMZc", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-tfRzvgn4", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-TFbV1EIJ", name:"EasyNusuk user", country:"India", countryCode:"IN", status:"Unverified", live:true},
    {code:"NG-SIAk2aRM", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-5FKWvoPB", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-XKk5PCTw", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Yjap30QN", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-KGoeAd7H", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-cikc7SwA", name:"EasyNusuk user", country:"Nigeria", countryCode:"NG", status:"Unverified", live:true},
    {code:"NG-wfpJY9VR", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-ypjSalyO", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-qBDMKJyh", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-rEky17ki", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Rr2aItVS", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-mPg0h1o1", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-fMOEjIJI", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-afJPSg5e", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-r9kPulOa", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Fcx4zauG", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-krrFyJUM", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-RGGtKvhR", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-Iz2izgdq", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-52lCMm8j", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-KQ2zLbzU", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-lz5gu8Z8", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-AY6nY695", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-7nJfMBYq", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-D9IEysIo", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-R8GleXwk", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-flLZwGcV", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-yqdvjrz7", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-fbRA5MNr", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-CruNXtCG", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-Zz7R8f9I", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-HWF9bYdB", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-ZEEfgiJy", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-tNtpsWfU", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-pxqQaiTZ", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-MpparqSM", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-OHtnFTbw", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-fg8wLH8h", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-Fcx4zauK", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-ynq4fCTN", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-IFQMBHGh", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-OcyE0KxP", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-vCJ2jfxr", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-CO1yiLdN", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-HaD34mda", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-o59ilBlK", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-QZgTNm2s", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-Wf0b6Pug", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-BE82k74T", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-pTmfhZkr", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-L6983gw7", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-NGXLVhk6", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-TXkCQmAB", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-DvlaWPr4", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-hADdam7a", name:"EasyNusuk user", country:"Boshqa", countryCode:"", status:"Unverified", live:true},
    {code:"NG-ynB8zUZ4", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-N8n3zObD", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-fJ0E98na", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-K5q3jTZX", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-X7xVxhRo", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-ZNhjC4dL", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-1iLXvdf9", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-mrAzma8p", name:"EasyNusuk user", country:"Boshqa", countryCode:"", status:"Unverified", live:true},
    {code:"NG-XF9wz3Pt", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    { code: "NG-wvKRYx9h", name: "EasyNusuk user", country: "Indonesia", countryCode: "ID", status: "Unverified", live: true },
    { code: "NG-BaFJzCTf", name: "EasyNusuk user", country: "Pakistan", countryCode: "PK", status: "Unverified", live: true },
    {code:"NG-xy0XniBV", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-ZtMxLiH7", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-aFGX3Zr8", name:"EasyNusuk user", country:"Malaysia", countryCode:"MY", status:"Unverified", live:true},
    {code:"NG-dUGak4bA", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-mpZmS5Wy", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-zTEPNuK9", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-ejdg03EX", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-gheiF3cr", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-yvOUNunN", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-9YTGbpIV", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-I99w6i8M", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-zbHqY721", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-l99w6i8M", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-2h2xbePz", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-oYdq4ZNB", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-MsEzH8De", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-8gymGUVL", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-082e1FCD", name:"EasyNusuk user", country:"Indonesia", countryCode:"ID", status:"Unverified", live:true},
    {code:"NG-iqt0vCXB", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-hzjBD9DS", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-K5q3jT2X", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-7kdgEkNL", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-niNTrqI5", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-rHDZMBOW", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-Zr7RxmkM", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-ZxSYH9qM", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-dQMZi5rQ", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-pu2R8PcP", name:"EasyNusuk user", country:"Bangladesh", countryCode:"BD", status:"Unverified", live:true},
    {code:"NG-Tcc10rsC", name:"EasyNusuk user", country:"Other", countryCode:"", status:"Unverified", live:true},
    {code:"NG-WBPVPUV1", name:"EasyNusuk user", country:"Nigeria", countryCode:"NG", status:"Unverified", live:true},
    {code:"NG-1NFfztqx", name:"EasyNusuk user", country:"India", countryCode:"IN", status:"Unverified", live:true},
    {code:"NG-vRB7SBLc", name:"EasyNusuk user", country:"UAE", countryCode:"AE", status:"Unverified", live:true},
    {code:"NG-fXok0Zne", name:"EasyNusuk user", country:"India", countryCode:"IN", status:"Unverified", live:true},
    {code:"NG-dqx9Z2rn", name:"EasyNusuk user", country:"Egypt", countryCode:"EG", status:"Unverified", live:true},
    {code:"NG-cNpQstH8", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-7Pnp5AMP", name:"EasyNusuk user", country:"Pakistan", countryCode:"PK", status:"Unverified", live:true},
    {code:"NG-kaQFVGbC", name:"EasyNusuk user", country:"India", countryCode:"IN", status:"Unverified", live:true},
  ];
  var usedToday = 0, DAILY_LIMIT = 50, activeFilter = "All";
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function initials(name){ var p = name.trim().split(/\s+/); return ((p[0]||"U").charAt(0) + (p[1] ? p[1].charAt(0) : "")).toUpperCase(); }
  function cardHTML(c, isFeatured){
    var t = T();
    var badge = isFeatured ? '<span class="vip">★ FEATURED</span>' : (c.fresh ? '<span class="newtag">NEW</span>' : '');
    var flag = FLAGS[c.country] || "🌍";
    return '<article class="code-card' + (isFeatured ? " featured" : "") + (c.used ? " used" : "") + '">'
      + '<div class="code-top"><div class="avatar" aria-hidden="true">' + esc(initials(c.name)) + '</div>'
      + '<div class="who"><b>' + esc(c.name) + '</b><span>' + flag + ' ' + esc(c.country) + '</span></div>' + badge + '</div>'
      + '<div class="codetext mono">' + esc(c.code) + '</div>'
      + '<div class="code-meta"><span>' + (c.when ? "Added " + esc(c.when) : "Community code") + '</span><span>' + (c.reports ? c.reports + ' report' + (c.reports>1?"s":"") : (c.live ? "Reference only" : "Community code")) + '</span></div>'
      + '<div class="code-actions"><button type="button" class="copy-btn" data-copy="' + esc(c.code) + '">' + (c.used ? t.copied : t.copy) + '</button>'
      + '<a class="open-btn" href="https://hajj.nusuk.sa" target="_blank" rel="noopener">' + t.open + '</a>'
      + '<button type="button" class="report-btn" data-report="' + esc(c.code) + '">' + t.report + '</button></div></article>';
  }
  function render(){
    if (!$("featured-grid")) return;
    var feat = codes.filter(function(c){ return c.featured && !c.hidden; });
    var rest = codes.filter(function(c){ return !c.featured && !c.hidden; });
    if (activeFilter !== "All") rest = rest.filter(function(c){ return c.country === activeFilter; });
    $("featured-grid").innerHTML = feat.map(function(c){ return cardHTML(c, true); }).join("");
    $("code-grid").innerHTML = rest.map(function(c){ return cardHTML(c, false); }).join("");
    $("empty-note").style.display = rest.length ? "none" : "block";
    var seenCodes = {};
    $("stat-ready").textContent = codes.filter(function(c){
      if (c.hidden || c.used || seenCodes[c.code]) return false;
      seenCodes[c.code] = 1;
      return true;
    }).length;
  }
  var countries = ["All","Pakistan","Indonesia","Bangladesh","India","Malaysia","Nigeria","Egypt","Türkiye","UAE","Saudi Arabia","United Kingdom","United States","Kuwait","Kazakhstan","Other"];
  $("filters").innerHTML = countries.map(function(c){
    var label = c === "All" ? "🌐 All" : (FLAGS[c] || "") + " " + c;
    return '<button type="button" class="fchip" data-filter="' + c + '" aria-pressed="' + (c==="All") + '">' + label + '</button>';
  }).join("");

  /* ticker */
  function renderTicker(){
    var items = codes.map(function(c){ return '<span><b>' + esc(c.code) + '</b>' + (FLAGS[c.country]||"") + ' ' + esc(c.country) + '</span>'; }).join("");
    $("ticker-track").innerHTML = items + items;
  }
  renderTicker();

  /* ================= LIVE BACKEND (Google Apps Script + Sheet) ================= */
  var BACKEND_URL = "https://script.google.com/macros/s/AKfycby-vxGqdl9HSMwh0oTALOD3AxnDZBwRcZWxAnEG-mrCDzNLeNR0EXhv_fUL6dTNSlk7/exec";
  var COUNTRY_CODES = {"Pakistan":"PK","Indonesia":"ID","Bangladesh":"BD","India":"IN","Malaysia":"MY","Nigeria":"NG","Egypt":"EG","Türkiye":"TR","Turkey":"TR","UAE":"AE","United Arab Emirates":"AE","Saudi Arabia":"SA","United Kingdom":"GB","United States":"US","Kuwait":"KW","Kazakhstan":"KZ"};
  function countryCodeFor(country){
    for (var i=0;i<codes.length;i++) if (codes[i].country === country && codes[i].countryCode) return codes[i].countryCode;
    return COUNTRY_CODES[country] || "";
  }
  function normalizeCountry(n){
    n = (n || "").trim();
    if (!n) return "Other";
    if (n === "Turkey") return "Türkiye";
    if (n === "United Arab Emirates") return "UAE";
    return n;
  }
  /* POST as text/plain so the browser sends no CORS preflight; Apps Script replies with JSON. */
  function postBackend(payload){
    return fetch(BACKEND_URL, {
      method: "POST",
      headers: {"Content-Type": "text/plain;charset=utf-8"},
      body: JSON.stringify(payload)
    }).then(function(r){
      return r.json().catch(function(){ return {}; });
    }).then(function(d){
      if (d && d.ok === false){
        var e = new Error("backend");
        e.serverMessage = d.message || d.error || "";
        throw e;
      }
      return d;
    });
  }
  /* On load, merge the live codes from the backend into the list already
     built into the page (the same 284 real community codes are baked in, so
     the page shows real, working codes instantly — even on a slow
     connection, and even if the backend fetch fails completely).
     The merge never removes the Featured codes or a code the visitor
     just submitted, and it keeps each code's used / reported state.
     A failed fetch is retried once before giving up. */
  function loadBackendCodes(attempt){
    fetch(BACKEND_URL).then(function(r){ return r.json(); }).then(function(d){
      if (!d || d.ok !== true || !Array.isArray(d.codes) || !d.codes.length) throw new Error("bad backend reply");
      var seen = {}, list = [];
      d.codes.forEach(function(item){
        if (!item || typeof item.code !== "string") return;
        var code = item.code.trim();
        if (code.indexOf("NG-") !== 0 || seen[code]) return;
        seen[code] = 1;
        list.push({
          code: code,
          name: (typeof item.source === "string" && item.source.trim()) ? item.source.trim() : "Community Member",
          country: normalizeCountry(item.country),
          countryCode: (typeof item.countryCode === "string") ? item.countryCode.trim() : "",
          source: (typeof item.source === "string") ? item.source.trim() : "",
          live: true
        });
      });
      if (!list.length) throw new Error("empty backend list");
      var byCode = {};
      codes.forEach(function(c){ byCode[c.code] = c; });
      var merged = [];
      /* Featured placements stay exactly where they are */
      codes.forEach(function(c){ if (c.featured) merged.push(c); });
      /* Live backend codes, carrying over local state where the code already exists */
      list.forEach(function(item){
        var ex = byCode[item.code];
        if (ex && ex.featured) return;
        if (ex){ item.used = ex.used; item.hidden = ex.hidden; item.reports = ex.reports; item.fresh = ex.fresh; }
        merged.push(item);
      });
      /* Anything already on the page that the backend did not send (e.g. a
         code submitted a moment ago) stays on the list */
      codes.forEach(function(c){ if (!c.featured && !seen[c.code]) merged.push(c); });
      codes = merged;
      render();
      renderTicker();
    }).catch(function(){
      if (!attempt){ setTimeout(function(){ loadBackendCodes(1); }, 3000); }
      /* after the retry: keep the real codes already built into the page */
    });
  }

  document.addEventListener("click", function(e){
    var f = e.target.closest("[data-filter]");
    if (f){
      activeFilter = f.getAttribute("data-filter");
      qsa(".fchip").forEach(function(ch){ ch.setAttribute("aria-pressed", ch===f ? "true" : "false"); });
      render(); return;
    }
    var cp = e.target.closest("[data-copy]");
    if (cp){
      if (usedToday >= DAILY_LIMIT){ toast("Daily limit of 50 copies reached — please try again tomorrow."); return; }
      var code = cp.getAttribute("data-copy"), entry = null;
      for (var j=0;j<codes.length;j++) if (codes[j].code === code) entry = codes[j];
      if (entry && !entry.used){ entry.used = true; usedToday++; $("copy-count").textContent = usedToday; }
      copyText(code, code + " copied. The competition ended on 20 Dec 2026, so this code is kept for reference only and may no longer work in the app.");
      render(); return;
    }
    var rp = e.target.closest("[data-report]");
    if (rp){
      var rc = rp.getAttribute("data-report"), reportMsg = null;
      for (var k=0;k<codes.length;k++){
        if (codes[k].code === rc){
          codes[k].reports = (codes[k].reports||0) + 1;
          if (codes[k].reports >= 2) codes[k].hidden = true;
          reportMsg = codes[k].hidden ? "Report received — this code has been removed from the list. Thank you!" : "Report received. If this code is reported again, it will be removed.";
        }
      }
      render();
      if (reportMsg){
        postBackend({action:"report", code:rc}).then(function(){
          toast(reportMsg);
        }, function(){
          toast("Your report could not be sent — please check your internet connection and try again.");
        });
      }
      return;
    }
  });

  /* ================= COUNTDOWN (local timezone) ================= */
  function pad(n){ return (n<10 ? "0" : "") + n; }
  function tick(){
    var diff = END - Date.now(); if (diff < 0) diff = 0;
    var d = Math.floor(diff/86400000), h = Math.floor(diff/3600000)%24, m = Math.floor(diff/60000)%60, s = Math.floor(diff/1000)%60;
    qsa(".cd-days").forEach(function(el){ el.textContent = d; });
    qsa(".cd-hours").forEach(function(el){ el.textContent = pad(h); });
    qsa(".cd-mins").forEach(function(el){ el.textContent = pad(m); });
    qsa(".cd-secs").forEach(function(el){ el.textContent = pad(s); });
  }
  (function(){
    var endLocal = new Date(END).toLocaleString(undefined, {day:"numeric", month:"short", year:"numeric", hour:"numeric", minute:"2-digit", timeZoneName:"short"});
    var en = qs(".countbar .endnote");
    if (en) en.textContent = (Date.now() <= END ? "Ends " : "Ended ") + endLocal + " (your local time)";
  })();
  tick(); setInterval(tick, 1000);

  /* ================= FORMS ================= */
  /* Nusuk codes are case-sensitive: keep the code exactly as typed, never change its case. */
  var CODE_RE = /^NG-[A-Za-z0-9]{8}$/;
  function validateCode(raw){ var v = (raw||"").trim(); return CODE_RE.test(v) ? v : null; }

  var submitBusy = false;
  var submitFormEl = $("submit-form"); if (submitFormEl) submitFormEl.addEventListener("submit", function(e){
    e.preventDefault();
    if (submitBusy) return;
    var form = e.target, err = $("code-err"), v = validateCode($("f-code").value);
    if (!v){ err.textContent = "Please write the code in the right format: NG- followed by 8 characters, typed exactly as in the Nusuk app (codes are case-sensitive), e.g. NG-7mpjM6vp"; err.style.display = "block"; $("f-code").setAttribute("aria-invalid","true"); return; }
    for (var i=0;i<codes.length;i++) if (codes[i].code === v){ err.textContent = "This code is already on the list — duplicates are not accepted."; err.style.display = "block"; return; }
    err.style.display = "none"; $("f-code").removeAttribute("aria-invalid");
    var name = $("f-name").value.trim() || "Community Member";
    var country = $("f-country").value;
    var cc = countryCodeFor(country);
    var btn = form.querySelector(".form-btn"), btnText = btn ? btn.textContent : "";
    submitBusy = true;
    if (btn){ btn.disabled = true; btn.textContent = "Adding your code…"; }
    postBackend({action:"add", code:v, countryCode:cc, country:country}).then(function(){
      submitBusy = false;
      if (btn){ btn.disabled = false; btn.textContent = btnText; }
      codes.unshift({code:v, name:name, country:country, countryCode:cc, when:"just now", fresh:true});
      activeFilter = "All";
      qsa(".fchip").forEach(function(ch){ ch.setAttribute("aria-pressed", ch.getAttribute("data-filter")==="All" ? "true" : "false"); });
      render();
      renderTicker();
      toast("Code submission is closed. It will reopen only if a new competition is announced.");
      form.reset();
      $("codes").scrollIntoView({behavior:"smooth"});
    }, function(postErr){
      submitBusy = false;
      if (btn){ btn.disabled = false; btn.textContent = btnText; }
      err.textContent = (postErr && postErr.serverMessage) ? postErr.serverMessage : "Your code could not be saved — please check your internet connection and try again.";
      err.style.display = "block";
    });
  });

  var featuredFormEl = $("featured-form"); if (featuredFormEl) featuredFormEl.addEventListener("submit", function(e){
    e.preventDefault();
    var err = $("order-err"), v = validateCode($("o-code").value);
    if (!v){ err.textContent = "First write your code in the right format: NG- followed by 8 characters, typed exactly as in the Nusuk app (codes are case-sensitive)."; err.style.display = "block"; return; }
    err.style.display = "none";
    var msg = "Featured placement is closed. The competition season ended on 20 Dec 2026, and Featured placement will reopen only if a new competition is announced. Please do not send any payment.";
    $("order-msg").textContent = msg; $("order-msg").classList.add("show");
    $("order-copy").style.display = "block";
    $("order-copy").onclick = function(){ copyText(msg, "Featured placement is closed — it will reopen only if a new competition is announced."); };
    toast("Featured placement is closed. It will reopen only if a new competition is announced.");
  });

  function leadHandler(formId, nameId, cityId, monthId, peopleId, msgId, copyId){
    var form = $(formId); if (!form) return;
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var name = $(nameId).value.trim() || "—";
      var msg = "Assalam o Alaikum! I need information about an Umrah package.\n"
        + "Name: " + name + "\n"
        + "City/Country: " + ($(cityId).value.trim() || "—") + "\n"
        + "Travel month: " + $(monthId).value + "\n"
        + "Persons: " + $(peopleId).value + "\n"
        + "Please send the complete package price including flights, a hotel near the Haram, and visa. (via EasyNusuk.com)";
      $(msgId).textContent = msg; $(msgId).classList.add("show");
      $(copyId).style.display = "block";
      $(copyId).onclick = function(){ copyText(msg, "Enquiry copied — now send it to any trusted travel agency."); };
      toast("Your enquiry is ready — copy it and send it to an agency.");
    });
  }
  leadHandler("lead-form","l-name","l-city","l-month","l-people","lead-msg","lead-copy");
  leadHandler("h-lead-form","hl-name","hl-city","hl-month","hl-people","hl-msg","hl-copy");

  /* ================= REVEAL ANIMATIONS ================= */
  var io = null;
  function observeReveals(){
    var els = qsa(".reveal:not(.in)");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      els.forEach(function(el){ el.classList.add("in"); }); return;
    }
    if (!io){
      io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
      }, {threshold:.08});
    }
    els.forEach(function(el){ io.observe(el); });
  }


  /* ================= LOCATION PERMISSION MANAGER ================= */
  var userPos = null;
  function locStatus(state, msg){
    qsa("[data-loc-status]").forEach(function(el){
      el.classList.remove("granted","denied","prompt");
      if (state) el.classList.add(state);
      var t = el.querySelector("[data-loc-status-text]"); if (t) t.textContent = msg;
    });
  }
  function locHelpShow(show){
    qsa("[data-loc-help]").forEach(function(el){ el.classList.toggle("show", !!show); });
    var hint = $("pt-city-hint"); if (hint) hint.style.display = show ? "block" : "none";
  }
  var locBusy = false;
  /* ONE shared location flow — every “Use My Location” / Allow / Refresh button on Namaz and Qibla calls this same function. Nothing is stored. */
  function requestLocation(){
    if (locBusy) return;
    if (!navigator.geolocation){
      locStatus("denied","Location: not supported on this device or browser");
      locHelpShow(true);
      toast("This device or browser cannot share location. Please pick your city instead — prayer times and Qibla will update for that city.");
      return;
    }
    locBusy = true;
    locStatus("prompt","Location: waiting for your permission…");
    toast("Your browser will now ask for location permission — tap Allow.");
    navigator.geolocation.getCurrentPosition(function(pos){
      locBusy = false;
      userPos = {lat:pos.coords.latitude, lon:pos.coords.longitude};
      locStatus("granted","Location: allowed ✓ — updated just now");
      locHelpShow(false);
      var acc = pos.coords.accuracy ? " (±" + Math.round(pos.coords.accuracy) + " m accuracy)" : "";
      qsa("[data-loc-coords]").forEach(function(el){ el.textContent = "Your coordinates: " + userPos.lat.toFixed(4) + ", " + userPos.lon.toFixed(4) + acc + ". Used only in your browser for prayer times & Qibla — nothing is stored."; });
      /* One success updates BOTH features at once */
      if (typeof setQibla === "function") setQibla(userPos.lat, userPos.lon, "your location");
      if (typeof loadPrayerTimes === "function") loadPrayerTimes(userPos.lat, userPos.lon, "your location", browserTz());
      toast("Location received — prayer times and Qibla updated for where you are.");
    }, function(err){
      locBusy = false;
      if (err && err.code === 1){ /* PERMISSION_DENIED */
        locStatus("denied","Location: blocked — follow the steps below, or pick a city");
        locHelpShow(true);
        toast("Location is blocked. Follow the steps shown to allow it, or simply pick your city — both work.");
      } else if (err && err.code === 3){
        locStatus("prompt","Location: timed out — please try again");
        locHelpShow(false);
        toast("Location timed out. Move to a clearer signal and tap again, or pick your city.");
      } else {
        locStatus("prompt","Location: could not be detected — please try again");
        toast("Location could not be detected. Please try again, or pick your city.");
      }
    }, {enableHighAccuracy:true, timeout:15000, maximumAge:60000});
  }
  function browserTz(){
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || null; } catch(e){ return null; }
  }
  /* City-picker fallback — shared by Namaz and Qibla pickers */
  function useCity(lat, lon, label, tzName){
    userPos = {lat:lat, lon:lon};
    locStatus("prompt","Showing: " + label + " (city picked manually)");
    locHelpShow(false);
    if (typeof setQibla === "function") setQibla(lat, lon, label);
    if (typeof loadPrayerTimes === "function") loadPrayerTimes(lat, lon, label, tzName || null);
  }
  if (navigator.permissions && navigator.permissions.query){
    try {
      navigator.permissions.query({name:"geolocation"}).then(function(p){
        function sync(){
          if (p.state === "granted") locStatus("granted","Location: allowed ✓");
          else if (p.state === "denied"){ locStatus("denied","Location: blocked — follow the steps below to allow it"); locHelpShow(true); }
          else locStatus("prompt","Location: not requested yet — tap Allow Location Access");
        }
        sync();
        if (p.addEventListener) p.addEventListener("change", sync); else p.onchange = sync;
      }).catch(function(){});
    } catch(e){}
  }
  qsa("[data-loc-allow],[data-loc-refresh]").forEach(function(b){ b.addEventListener("click", requestLocation); });

  /* ================= QIBLA — great-circle bearing + live compass ================= */
  var KAABA = {lat:21.422487, lon:39.826206};
  var qiblaBearing = 0, deviceHeading = null, compassOn = false;
  function qiblaCalc(lat, lon){
    var p1 = lat*Math.PI/180, p2 = KAABA.lat*Math.PI/180, dl = (KAABA.lon-lon)*Math.PI/180;
    var y = Math.sin(dl), x = Math.cos(p1)*Math.tan(p2) - Math.sin(p1)*Math.cos(dl);
    var brg = (Math.atan2(y,x)*180/Math.PI + 360) % 360;
    var R=6371, dp=(KAABA.lat-lat)*Math.PI/180, dll=(KAABA.lon-lon)*Math.PI/180;
    var a = Math.sin(dp/2)*Math.sin(dp/2) + Math.cos(p1)*Math.cos(p2)*Math.sin(dll/2)*Math.sin(dll/2);
    var dist = Math.round(2*R*Math.asin(Math.sqrt(a)));
    return {bearing:brg, dist:dist};
  }
  /* Build degree ticks inside the rotating ring (every 15°, major every 90°) */
  (function buildTicks(){
    var ring = $("qibla-ring"); if (!ring) return;
    for (var a = 0; a < 360; a += 15){
      if (a === 0 || a === 90 || a === 180 || a === 270) continue; /* cardinals already labelled */
      var tick = document.createElement("span");
      tick.className = "qibla-tick" + (a % 90 === 0 ? " major" : "");
      tick.style.transform = "rotate(" + a + "deg) translateY(-112px)";
      ring.appendChild(tick);
    }
  })();
  function paintNeedle(){ paintCompass(); }
  function paintCompass(){
    var needle = $("qibla-needle"), ring = $("qibla-ring"), dial = $("qibla-dial"), facing = $("qibla-facing");
    var heading = (deviceHeading === null || deviceHeading === undefined || isNaN(deviceHeading)) ? null : ((deviceHeading % 360) + 360) % 360;
    /* Outer ring counter-rotates by -heading so North stays true */
    if (ring) ring.style.transform = "rotate(" + (heading === null ? 0 : -heading).toFixed(1) + "deg)";
    /* Needle / Kaaba marker rotates by bearing - heading */
    var rot = (heading === null) ? qiblaBearing : (qiblaBearing - heading);
    if (needle) needle.style.transform = "translate(-50%,-100%) rotate(" + rot.toFixed(1) + "deg)";
    /* Facing check: within ±10° counts as facing Qibla */
    var isFacing = false;
    if (heading !== null){
      var angular = Math.abs(((qiblaBearing - heading + 180) % 360 + 360) % 360 - 180);
      isFacing = angular <= 10;
    }
    if (dial) dial.classList.toggle("facing", isFacing);
    if (facing){
      facing.classList.toggle("show", isFacing);
      if (isFacing) facing.textContent = "🧭 You are facing Qibla ✓ — bearing " + qiblaBearing.toFixed(1) + "°";
    }
  }
  function setQibla(lat, lon, label){
    var r = qiblaCalc(lat, lon);
    if (r.dist < 2) r.bearing = 0; /* at the Kaaba itself the bearing is undefined — show 0 */
    qiblaBearing = r.bearing;
    var dirs = ["North","North-East","East","South-East","South","South-West","West","North-West"];
    var dir = dirs[Math.round(r.bearing/45)%8];
    paintNeedle();
    if (r.dist < 2){
      $("qibla-result").textContent = (label === "Makkah") ? "Qibla from Makkah: 0° — the Kaaba is here 🕋" : "You are in Makkah — Alhamdulillah, the Kaaba is here 🕋";
      $("qibla-detail").textContent = "Distance to the Kaaba: under 2 km, so the bearing is 0°. Inside Masjid al-Haram, face the Kaaba directly. Use your location or pick your city for your own bearing.";
      return;
    }
    $("qibla-result").textContent = "Qibla from " + label + ": " + r.bearing.toFixed(1) + "° (" + dir + ")";
    $("qibla-detail").textContent = "Distance to Makkah: " + r.dist.toLocaleString() + " km. Manual bearing: face " + r.bearing.toFixed(0) + "° clockwise from North to face the Kaaba. (Reference checks: Karachi ≈ 268°, Jakarta ≈ 295°.)";
  }
  var qc = $("qibla-city");
  if (qc) qc.addEventListener("change", function(){ if(!qc.value) return; var parts = qc.value.split(","); var opt = qc.options[qc.selectedIndex]; useCity(parseFloat(parts[0]), parseFloat(parts[1]), opt.textContent, opt.getAttribute("data-tz")); });
  var ptc = $("pt-city");
  if (ptc) ptc.addEventListener("change", function(){ if(!ptc.value) return; var parts = ptc.value.split(","); var opt = ptc.options[ptc.selectedIndex]; useCity(parseFloat(parts[0]), parseFloat(parts[1]), opt.textContent, opt.getAttribute("data-tz")); });
  var ql = $("qibla-locate");
  if (ql) ql.addEventListener("click", requestLocation);

  /* Live compass — deviceorientationabsolute preferred, with the iOS permission flow */
  var absoluteSeen = false;
  function onOrientation(e, isAbsolute){
    if (isAbsolute) absoluteSeen = true;
    else if (absoluteSeen) return; /* once absolute readings arrive, ignore relative ones */
    else if (e && e.absolute === false && typeof DeviceOrientationEvent !== "undefined") { /* still accept as fallback until absolute arrives */ }
    var h = null;
    if (typeof e.webkitCompassHeading === "number" && !isNaN(e.webkitCompassHeading)) h = e.webkitCompassHeading;
    else if (typeof e.alpha === "number" && !isNaN(e.alpha)) h = 360 - e.alpha;
    if (h === null || isNaN(h)) return;
    deviceHeading = (h + 360) % 360;
    if (!compassOn){
      compassOn = true;
      var cs0 = $("compass-status");
      if (cs0) cs0.textContent = "Live compass is ON. Hold the phone flat and turn yourself until the Kaaba needle points straight up.";
    }
    paintCompass();
    var cs = $("compass-status");
    if (cs && compassOn) cs.textContent = "Live compass ON — phone heading " + Math.round(deviceHeading) + "° · Qibla bearing " + qiblaBearing.toFixed(1) + "°. Turn until the Kaaba needle points straight up — when you are within 10°, “You are facing Qibla” will appear.";
  }
  function onOrientationAbsolute(e){ onOrientation(e, true); }
  function onOrientationPlain(e){ onOrientation(e, false); }
  function startCompass(){
    var cs = $("compass-status");
    function begin(){
      window.addEventListener("deviceorientationabsolute", onOrientationAbsolute, true);
      window.addEventListener("deviceorientation", onOrientationPlain, true);
      if (cs) cs.textContent = "Compass starting… hold the phone flat and move it in a figure-8 (∞) to calibrate.";
      setTimeout(function(){
        if (!compassOn && cs) cs.textContent = "No compass readings arrived — this device or browser may not have a compass sensor. Use the manual bearing instead: face " + qiblaBearing.toFixed(0) + "° clockwise from North.";
      }, 4000);
    }
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function"){
      DeviceOrientationEvent.requestPermission().then(function(res){
        if (res === "granted") begin();
        else if (cs) cs.textContent = "Motion-sensor permission was not granted, so the live compass stays off. Use the manual bearing: face " + qiblaBearing.toFixed(0) + "° clockwise from North.";
      }).catch(function(){ if (cs) cs.textContent = "Compass permission could not be requested on this device. Use the manual bearing number instead."; });
    } else if (typeof DeviceOrientationEvent !== "undefined"){ begin(); }
    else if (cs){ cs.textContent = "This device/browser has no compass sensor. Use the manual bearing: face " + qiblaBearing.toFixed(0) + "° clockwise from North."; }
  }
  var cb = $("qibla-compass");
  if (cb) cb.addEventListener("click", startCompass);

  /* ================= PRAYER TIMES =================
     All times are calculated on the device itself (solar calculation —
     no internet needed, so the cards can never stay blank, and nothing
     links out: the visitor stays on this page). One single calculation
     is used for every place:
     Fajr (Subh-e-Sadiq) and Isha Hanafi (Shafaq-e-Abyad) at 18°,
     Isha Shafi (Shafaq-e-Ahmar) at 12°, Asr Shafi shadow factor 1,
     Asr Hanafi shadow factor 2, and Dahwa-e-Kubra at the midpoint
     between Fajr and Maghrib (sunset) — the Islamic midday. */
  var PT_ALL = ["Fajr","Sunrise","Dahwa","Dhuhr","AsrShafi","Asr","Maghrib","IshaShafi","Isha"];
  var PT_PRAYERS = ["Fajr","Dhuhr","Asr","Maghrib","Isha"];
  var ptLastPlace = {lat:21.4225, lon:39.8262, label:"Makkah", tzName:"Asia/Riyadh"};
  var PT_CALC = {fajr:18, isha:18, ishaShafi:12, asrFactor:2, dahwa:true};
  function tzOffsetHours(tzName, date){
    /* UTC offset (hours) of an IANA zone on a given date, from the browser's
       own Intl data — no network. Falls back to the device's own offset. */
    if (!tzName) return -date.getTimezoneOffset()/60;
    try {
      var parts = new Intl.DateTimeFormat("en-US",{timeZone:tzName,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).formatToParts(date);
      var v = {}; parts.forEach(function(p){ v[p.type] = p.value; });
      var asUTC = Date.UTC(+v.year, +v.month - 1, +v.day, (+v.hour) % 24, +v.minute, +v.second);
      return (asUTC - date.getTime())/3600000;
    } catch(e){ return -date.getTimezoneOffset()/60; }
  }
  function tzDateParts(tzName, date){
    /* {y, m, d, readable} for "today" in the target zone. */
    try {
      var f = new Intl.DateTimeFormat("en-GB",{timeZone:tzName || undefined, day:"2-digit", month:"short", year:"numeric"});
      var readable = f.format(date);
      var p = new Intl.DateTimeFormat("en-US",{timeZone:tzName || undefined, year:"numeric", month:"2-digit", day:"2-digit"}).formatToParts(date);
      var v = {}; p.forEach(function(x){ v[x.type] = x.value; });
      return {y:+v.year, m:+v.month, d:+v.day, readable:readable};
    } catch(e){
      return {y:date.getFullYear(), m:date.getMonth()+1, d:date.getDate(), readable:date.toDateString()};
    }
  }
  function calcPrayerTimes(lat, lon, tzName, method){
    /* Solar prayer-time calculation (PrayTimes algorithm), computed for the
       target location's own date and timezone. */
    function rad(x){ return x*Math.PI/180; } function deg(x){ return x*180/Math.PI; }
    function fix360(a){ return ((a % 360) + 360) % 360; } function fix24(a){ return ((a % 24) + 24) % 24; }
    function fmt(t){
      t = fix24(t); var total = Math.round(t*60), h = Math.floor(total/60) % 24, m = total % 60;
      return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
    }
    var dp = tzDateParts(tzName, new Date());
    var y = dp.y, mo = dp.m, d = dp.d;
    var yy = y, mm = mo; if (mm <= 2){ yy -= 1; mm += 12; }
    var A = Math.floor(yy/100), B = 2 - A + Math.floor(A/4);
    var jd = Math.floor(365.25*(yy + 4716)) + Math.floor(30.6001*(mm + 1)) + d + B - 1524.5 - lon/(15*24);
    var ds = jd - 2451545.0;
    var g = fix360(357.529 + 0.98560028*ds);
    var q = fix360(280.459 + 0.98564736*ds);
    var L = fix360(q + 1.915*Math.sin(rad(g)) + 0.020*Math.sin(rad(2*g)));
    var e = 23.439 - 0.00000036*ds;
    var RA = fix24(deg(Math.atan2(Math.cos(rad(e))*Math.sin(rad(L)), Math.cos(rad(L))))/15);
    var decl = deg(Math.asin(Math.sin(rad(e))*Math.sin(rad(L))));
    var eqt = q/15 - RA; if (eqt > 12) eqt -= 24; if (eqt < -12) eqt += 24;
    var tz = tzOffsetHours(tzName, new Date());
    var noon = fix24(12 - eqt - lon/15 + tz);
    function atAngle(angleDeg, morning){
      var cosH = (Math.sin(rad(angleDeg)) - Math.sin(rad(lat))*Math.sin(rad(decl))) / (Math.cos(rad(lat))*Math.cos(rad(decl)));
      cosH = Math.max(-1, Math.min(1, cosH));
      var H = deg(Math.acos(cosH))/15;
      return morning ? noon - H : noon + H;
    }
    var fajr = atAngle(-method.fajr, true);
    var sunrise = atAngle(-0.833, true);
    var asrFactor = method.asrFactor || 2; /* Hanafi: shadow factor 2 */
    var asrAlt = deg(Math.atan(1/(asrFactor + Math.tan(rad(Math.abs(lat - decl))))));
    var asr = atAngle(asrAlt, false);
    var maghrib = atAngle(-0.833, false);
    var isha = method.ishaMin ? maghrib + method.ishaMin/60 : atAngle(-method.isha, false);
    var timings = {Fajr:fmt(fajr), Sunrise:fmt(sunrise), Dhuhr:fmt(noon), Asr:fmt(asr), Maghrib:fmt(maghrib), Isha:fmt(isha)};
    if (method.dahwa){
      /* Extras: Dahwa-e-Kubra (midpoint Fajr → Maghrib),
         Asr Shafi (shadow factor 1) and Isha Shafi (12°). */
      timings.Dahwa = fmt((fajr + maghrib)/2);
      var asrShafiAlt = deg(Math.atan(1/(1 + Math.tan(rad(Math.abs(lat - decl))))));
      timings.AsrShafi = fmt(atAngle(asrShafiAlt, false));
      if (method.ishaShafi) timings.IshaShafi = fmt(atAngle(-method.ishaShafi, false));
    }
    return {timings:timings, readable:dp.readable};
  }
  function paintPrayerTimes(timings, label, note, tzName){
    PT_ALL.forEach(function(n){ var el = qs('[data-pt="' + n + '"]'); if (el && timings[n]) el.textContent = String(timings[n]).split(" ")[0]; });
    var locEl = $("pt-location"); if (locEl) locEl.textContent = note;
    /* Next obligatory prayer, measured in the target place's own time */
    var nextName = null;
    try {
      var nowParts = new Intl.DateTimeFormat("en-US",{timeZone:tzName || undefined, hour:"2-digit", minute:"2-digit", hour12:false}).format(new Date());
      var np = nowParts.replace(/[^0-9:]/g,"").split(":");
      var nowMin = (+np[0] % 24)*60 + (+np[1]);
      for (var i = 0; i < PT_PRAYERS.length; i++){
        var tp = String(timings[PT_PRAYERS[i]]||"").split(" ")[0].split(":");
        if (tp.length < 2) continue;
        if ((+tp[0])*60 + (+tp[1]) > nowMin){ nextName = PT_PRAYERS[i]; break; }
      }
    } catch(e){}
    if (!nextName) nextName = "Fajr";
    qsa(".prayer-card").forEach(function(c){ c.classList.remove("next"); });
    var nextEl = qs('[data-pt="' + nextName + '"]');
    if (nextEl && nextEl.closest) { var card = nextEl.closest(".prayer-card"); if (card) card.classList.add("next"); }
    var nx = $("pt-next"); if (nx) nx.textContent = "Next prayer: " + nextName + " at " + String(timings[nextName]||"").split(" ")[0] + " (" + label + " time).";
  }
  function loadPrayerTimes(lat, lon, label, tzName){
    ptLastPlace = {lat:lat, lon:lon, label:label, tzName:tzName};
    /* One single calculation for every place, done entirely on the
       device — the cards fill immediately and always show. */
    var calc = calcPrayerTimes(lat, lon, tzName, PT_CALC);
    paintPrayerTimes(calc.timings, label, "Prayer times for " + label + " — " + calc.readable + ".", tzName);
  }
  var pl = $("pt-locate");
  if (pl) pl.addEventListener("click", requestLocation);
  var pm = $("pt-makkah");
  if (pm) pm.addEventListener("click", function(){ loadPrayerTimes(21.4225, 39.8262, "Makkah", "Asia/Riyadh"); });
  loadPrayerTimes(21.4225, 39.8262, "Makkah", "Asia/Riyadh");

  /* ================= QUIZ ================= */
  var QUIZ_UI = {
    en:{score:"Score",q:"Question",of:"of",next:"Next Question →",correct:"✅ Correct! Well done.",wrong:"❌ Not quite. The correct answer is:",done:"Quiz Complete",again:"↻ Play Again",msg1:"Excellent! You know your Deen very well. 🌟",msg2:"Good effort! Keep learning — try again to beat your score.",msg3:"A good start! Read the Guides and Azkar pages, then try again."},
    ar:{score:"النقاط",q:"السؤال",of:"من",next:"السؤال التالي ←",correct:"✅ صحيح! أحسنت.",wrong:"❌ ليست الإجابة الصحيحة. الإجابة الصحيحة هي:",done:"اكتمل الاختبار",again:"↻ العب مرة أخرى",msg1:"ممتاز! معرفتك بدينك قوية جدًا. 🌟",msg2:"محاولة جيدة! واصل التعلم وحاول مرة أخرى.",msg3:"بداية جيدة! اقرأ صفحات الأدلة والأذكار ثم حاول مرة أخرى."},
    ur:{score:"اسکور",q:"سوال",of:"میں سے",next:"اگلا سوال ←",correct:"✅ درست! شاباش۔",wrong:"❌ درست نہیں۔ صحیح جواب ہے:",done:"کوئز مکمل",again:"↻ دوبارہ کھیلیں",msg1:"زبردست! آپ کی دینی معلومات بہت اچھی ہیں۔ 🌟",msg2:"اچھی کوشش! سیکھتے رہیں اور دوبارہ کوشش کریں۔",msg3:"اچھی شروعات! گائیڈز اور اذکار پڑھ کر دوبارہ کوشش کریں۔"},
    id:{score:"Skor",q:"Soal",of:"dari",next:"Soal Berikutnya →",correct:"✅ Benar! Kerja bagus.",wrong:"❌ Kurang tepat. Jawaban yang benar adalah:",done:"Kuis Selesai",again:"↻ Main Lagi",msg1:"Luar biasa! Pengetahuan agama Anda sangat baik. 🌟",msg2:"Usaha yang bagus! Terus belajar dan coba lagi.",msg3:"Awal yang baik! Baca halaman Panduan dan Azkar, lalu coba lagi."},
    bn:{score:"স্কোর",q:"প্রশ্ন",of:"এর মধ্যে",next:"পরের প্রশ্ন →",correct:"✅ সঠিক! খুব ভালো।",wrong:"❌ ঠিক নয়। সঠিক উত্তর হলো:",done:"কুইজ সম্পূর্ণ",again:"↻ আবার খেলুন",msg1:"চমৎকার! আপনার দ্বীনি জ্ঞান খুব ভালো। 🌟",msg2:"ভালো চেষ্টা! শিখতে থাকুন, আবার চেষ্টা করুন।",msg3:"ভালো শুরু! গাইড ও আজকার পড়ে আবার চেষ্টা করুন।"},
    tr:{score:"Puan",q:"Soru",of:"/",next:"Sonraki Soru →",correct:"✅ Doğru! Tebrikler.",wrong:"❌ Tam değil. Doğru cevap:",done:"Test Tamamlandı",again:"↻ Tekrar Oyna",msg1:"Mükemmel! Dini bilginiz çok iyi. 🌟",msg2:"İyi çaba! Öğrenmeye devam edin ve tekrar deneyin.",msg3:"İyi bir başlangıç! Rehberler ve Zikirler sayfalarını okuyup tekrar deneyin."},
    fa:{score:"امتیاز",q:"پرسش",of:"از",next:"پرسش بعدی ←",correct:"✅ درست است! آفرین.",wrong:"❌ درست نیست. پاسخ صحیح این است:",done:"آزمون تمام شد",again:"↻ دوباره بازی کنید",msg1:"عالی! دانش دینی شما بسیار خوب است. 🌟",msg2:"تلاش خوبی بود! به یادگیری ادامه دهید و دوباره تلاش کنید.",msg3:"شروع خوبی است! صفحات راهنما و اذکار را بخوانید و دوباره تلاش کنید."},
    ms:{score:"Markah",q:"Soalan",of:"daripada",next:"Soalan Seterusnya →",correct:"✅ Betul! Tahniah.",wrong:"❌ Kurang tepat. Jawapan yang betul ialah:",done:"Kuiz Selesai",again:"↻ Main Semula",msg1:"Cemerlang! Pengetahuan agama anda sangat baik. 🌟",msg2:"Usaha yang baik! Terus belajar dan cuba lagi.",msg3:"Permulaan yang baik! Baca halaman Panduan dan Azkar, kemudian cuba lagi."},
    ha:{score:"Maki",q:"Tambaya",of:"daga",next:"Tambaya ta Gaba →",correct:"✅ Daidai ne! Madalla.",wrong:"❌ Ba daidai ba. Amsa daidai ita ce:",done:"An Kammala Tambayoyi",again:"↻ Sake Yin Wasa",msg1:"Madalla! Ilimin addininka yana da kyau sosai. 🌟",msg2:"Ƙoƙari mai kyau! Ci gaba da koyo ka sake gwadawa.",msg3:"Fara wa mai kyau! Karanta Jagorori da Azkar sannan ka sake gwadawa."},
    fr:{score:"Score",q:"Question",of:"sur",next:"Question Suivante →",correct:"✅ Correct ! Bravo.",wrong:"❌ Pas tout à fait. La bonne réponse est :",done:"Quiz Terminé",again:"↻ Rejouer",msg1:"Excellent ! Vos connaissances religieuses sont très bonnes. 🌟",msg2:"Bel effort ! Continuez à apprendre et réessayez.",msg3:"Bon début ! Lisez les Guides et les Azkar, puis réessayez."}
  };
  var QUIZ_EN = [
    {c:"Hajj",q:"On which date of Zul-Hijjah is the Day of Arafat?",o:["8 Zul-Hijjah","9 Zul-Hijjah","10 Zul-Hijjah","13 Zul-Hijjah"],a:1},
    {c:"Umrah",q:"How many rounds (circuits) are there in Tawaf around the Kaaba?",o:["3","5","7","10"],a:2},
    {c:"Umrah",q:"Sa'i is walked between which two hills?",o:["Noor & Thawr","Safa & Marwah","Uhud & Quba","Arafat & Mina"],a:1},
    {c:"Hajj",q:"At which place do pilgrims stone the pillars (Rami)?",o:["Arafat","Muzdalifah","Mina","Safa"],a:2},
    {c:"Namaz",q:"How many Farz raka'at are there in Fajr prayer?",o:["2","3","4","5"],a:0},
    {c:"Namaz",q:"How many obligatory (Farz) prayers are there each day?",o:["3","4","5","7"],a:2},
    {c:"Namaz",q:"In which direction do Muslims face when praying?",o:["Towards Madinah","Towards the Kaaba in Makkah","Towards the east","Towards Jerusalem"],a:1},
    {c:"Quran",q:"What is the first Surah of the Qur'an?",o:["Al-Baqarah","Al-Fatiha","Ya-Sin","Al-Ikhlas"],a:1},
    {c:"Quran",q:"How many Surahs are there in the Qur'an?",o:["99","110","114","120"],a:2},
    {c:"Quran",q:"Which is the longest Surah of the Qur'an?",o:["Aal-e-Imran","An-Nisa","Al-Baqarah","Al-Ma'idah"],a:2},
    {c:"Islamic History",q:"In which city was Prophet Muhammad ﷺ born?",o:["Madinah","Taif","Makkah","Jerusalem"],a:2},
    {c:"Islamic History",q:"In which Hijri year was the Battle of Badr fought?",o:["1 AH","2 AH","5 AH","8 AH"],a:1}
  ];
  var QUIZ_AR = [
    {c:"الحج",q:"في أي تاريخ من ذي الحجة يكون يوم عرفة؟",o:["٨ ذي الحجة","٩ ذي الحجة","١٠ ذي الحجة","١٣ ذي الحجة"],a:1},
    {c:"العمرة",q:"كم عدد أشواط الطواف حول الكعبة؟",o:["٣","٥","٧","١٠"],a:2},
    {c:"العمرة",q:"يكون السعي بين أي جبلين؟",o:["النور وثور","الصفا والمروة","أحد وقباء","عرفات ومنى"],a:1},
    {c:"الحج",q:"أين يرمي الحجاج الجمرات؟",o:["عرفات","مزدلفة","منى","الصفا"],a:2},
    {c:"الصلاة",q:"كم عدد ركعات فرض صلاة الفجر؟",o:["٢","٣","٤","٥"],a:0},
    {c:"الصلاة",q:"كم عدد الصلوات المفروضة كل يوم؟",o:["٣","٤","٥","٧"],a:2},
    {c:"الصلاة",q:"إلى أي اتجاه يتجه المسلمون في الصلاة؟",o:["نحو المدينة","نحو الكعبة في مكة","نحو الشرق","نحو القدس"],a:1},
    {c:"القرآن",q:"ما هي أول سورة في القرآن؟",o:["البقرة","الفاتحة","يس","الإخلاص"],a:1},
    {c:"القرآن",q:"كم عدد سور القرآن؟",o:["٩٩","١١٠","١١٤","١٢٠"],a:2},
    {c:"القرآن",q:"ما هي أطول سورة في القرآن؟",o:["آل عمران","النساء","البقرة","المائدة"],a:2},
    {c:"التاريخ الإسلامي",q:"في أي مدينة وُلد النبي محمد ﷺ؟",o:["المدينة","الطائف","مكة","القدس"],a:2},
    {c:"التاريخ الإسلامي",q:"في أي سنة هجرية وقعت غزوة بدر؟",o:["١ هـ","٢ هـ","٥ هـ","٨ هـ"],a:1}
  ];
  var QUIZ_UR = [
    {c:"حج",q:"یومِ عرفہ ذوالحجہ کی کس تاریخ کو ہوتا ہے؟",o:["8 ذوالحجہ","9 ذوالحجہ","10 ذوالحجہ","13 ذوالحجہ"],a:1},
    {c:"عمرہ",q:"طواف میں کعبہ کے گرد کتنے چکر ہوتے ہیں؟",o:["3","5","7","10"],a:2},
    {c:"عمرہ",q:"سعی کن دو پہاڑیوں کے درمیان ہوتی ہے؟",o:["نور و ثور","صفا و مروہ","احد و قبا","عرفات و منیٰ"],a:1},
    {c:"حج",q:"حاجی رمی (کنکریاں) کہاں مارتے ہیں؟",o:["عرفات","مزدلفہ","منیٰ","صفا"],a:2},
    {c:"نماز",q:"فجر کی فرض رکعتیں کتنی ہیں؟",o:["2","3","4","5"],a:0},
    {c:"نماز",q:"ہر دن فرض نمازیں کتنی ہیں؟",o:["3","4","5","7"],a:2},
    {c:"نماز",q:"نماز میں مسلمان کس طرف منہ کرتے ہیں؟",o:["مدینہ کی طرف","مکہ میں کعبہ کی طرف","مشرق کی طرف","بیت المقدس کی طرف"],a:1},
    {c:"قرآن",q:"قرآن کی پہلی سورت کون سی ہے؟",o:["البقرہ","الفاتحہ","یٰس","الاخلاص"],a:1},
    {c:"قرآن",q:"قرآن میں کل کتنی سورتیں ہیں؟",o:["99","110","114","120"],a:2},
    {c:"قرآن",q:"قرآن کی سب سے لمبی سورت کون سی ہے؟",o:["آل عمران","النساء","البقرہ","المائدہ"],a:2},
    {c:"اسلامی تاریخ",q:"نبی کریم ﷺ کس شہر میں پیدا ہوئے؟",o:["مدینہ","طائف","مکہ","بیت المقدس"],a:2},
    {c:"اسلامی تاریخ",q:"غزوہ بدر کس ہجری سال میں ہوا؟",o:["1 ہجری","2 ہجری","5 ہجری","8 ہجری"],a:1}
  ];
  var quizIdx = 0, quizScore = 0, quizAnswered = false, quizStarted = false;
  function quizData(){ if (curLang === "ar") return QUIZ_AR; if (curLang === "ur") return QUIZ_UR; return QUIZ_EN; }
  function quizUI(){ return QUIZ_UI[curLang] || QUIZ_UI.en; }
  function renderQuiz(){
    var data = quizData(), ui = quizUI();
    if (!quizStarted){ quizStarted = true; quizIdx = 0; quizScore = 0; }
    if (quizIdx >= data.length){ showQuizResult(); return; }
    $("quiz-result").style.display = "none"; $("quiz-card").style.display = "block";
    quizAnswered = false;
    var item = data[quizIdx];
    $("quiz-cat").textContent = item.c;
    $("quiz-progress-text").textContent = ui.q + " " + (quizIdx+1) + " " + ui.of + " " + data.length;
    $("quiz-score").textContent = ui.score + ": " + quizScore;
    $("quiz-progress-bar").style.width = ((quizIdx)/data.length*100) + "%";
    $("quiz-question").textContent = item.q;
    var fb = $("quiz-feedback"); fb.className = "quiz-feedback"; fb.textContent = "";
    $("quiz-next").style.display = "none";
    $("quiz-opts").innerHTML = item.o.map(function(opt, i){ return '<button type="button" class="quiz-opt" data-opt="' + i + '">' + esc(opt) + '</button>'; }).join("");
  }
  function showQuizResult(){
    var data = quizData(), ui = quizUI();
    $("quiz-card").style.display = "none"; $("quiz-result").style.display = "block";
    $("quiz-done-label").textContent = ui.done;
    $("quiz-final-score").textContent = quizScore + " / " + data.length;
    $("quiz-final-msg").textContent = quizScore >= 10 ? ui.msg1 : (quizScore >= 6 ? ui.msg2 : ui.msg3);
    var rb = $("quiz-restart"); rb.textContent = ui.again;
    rb.onclick = function(){ quizIdx = 0; quizScore = 0; quizStarted = true; renderQuiz(); };
  }
  document.addEventListener("click", function(e){
    var opt = e.target.closest("[data-opt]");
    if (!opt || quizAnswered) return;
    quizAnswered = true;
    var data = quizData(), ui = quizUI(), item = data[quizIdx];
    var chosen = parseInt(opt.getAttribute("data-opt"), 10);
    var opts = qsa(".quiz-opt");
    opts.forEach(function(b){ b.disabled = true; });
    var fb = $("quiz-feedback");
    if (chosen === item.a){
      opt.classList.add("correct"); quizScore++;
      fb.textContent = ui.correct; fb.className = "quiz-feedback show ok";
    } else {
      opt.classList.add("wrong"); if (opts[item.a]) opts[item.a].classList.add("correct");
      fb.textContent = ui.wrong + " " + item.o[item.a]; fb.className = "quiz-feedback show bad";
    }
    $("quiz-score").textContent = ui.score + ": " + quizScore;
    $("quiz-progress-bar").style.width = ((quizIdx+1)/data.length*100) + "%";
    var nb = $("quiz-next"); nb.textContent = (quizIdx === data.length-1) ? ui.done + " ✓" : ui.next; nb.style.display = "block";
  });
  var qn = $("quiz-next");
  if (qn) qn.addEventListener("click", function(){ quizIdx++; renderQuiz(); });
  var qr = $("quiz-restart");
  if (qr) qr.addEventListener("click", function(){ quizIdx = 0; quizScore = 0; quizStarted = true; renderQuiz(); });
  // re-render quiz when language changes
  var oldApply = applyLang;
  applyLang = function(lang){ oldApply(lang); quizIdx = 0; quizScore = 0; quizStarted = true; if (!$("view-quiz").hidden) renderQuiz(); else { var qc2 = $("quiz-card"); if (qc2) renderQuiz(); } };


  /* ================= INIT ================= */
  render();
  loadBackendCodes();
  if (typeof setQibla === "function") setQibla(21.4225,39.8262,"Makkah");
  showView(defaultView());
  observeReveals();
})();
