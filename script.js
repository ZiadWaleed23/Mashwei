// --- 1. تأثير حركة القائمة العليا عند التمرير (Sticky Navbar) ---
window.addEventListener('scroll', function() {
    const header = document.getElementById('navbar');
    if (window.scrollY > 50) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

// --- 2. تشغيل قائمة الموبايل (Responsive Menu Toggle) ---
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// إغلاق القائمة تلقائياً عند الضغط على أي رابط في الشاشات الصغيرة
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// --- 3. نظام إرسال بيانات الحجز الفاخر إلى WhatsApp تلقائياً ---
const reserveForm = document.getElementById('reserveForm');

if (reserveForm) {
    reserveForm.addEventListener('submit', function(event) {
        event.preventDefault(); // منع الصفحة من إعادة التحميل
        
        // جلب القيم المدخلة من العميل
        const name = document.getElementById('fullName').value;
        const guests = document.getElementById('guests').value;
        const date = document.getElementById('reserveDate').value;
        const time = document.getElementById('reserveTime').value;

        /* 
           📢 تعديل هام للمطعم:
           اكتب رقم الواتساب الخاص باستقبال الحجوزات هنا بالصيغة الدولية وبدون أصفار أو علامة +.
           مثال لمصر: الرقم 01002345678 يكتب هكذا: 201002345678
        */
        const restaurantPhone = "201098949823"; 

        // صياغة وتنسيق نص الرسالة الملكية
        const message = `🔥 *طلب حجز جديد في مَشْوِي* 🔥%0A%0A` +
                        `👤 *الاسم الكريم:* ${encodeURIComponent(name)}%0A` +
                        `👥 *عدد الضيوف:* ${encodeURIComponent(guests)} أشخاص%0A` +
                        `📅 *التاريخ المحدد:* ${encodeURIComponent(date)}%0A` +
                        `⏱️ *التوقيت المفصل:* ${encodeURIComponent(time)}`;

        // إنشاء رابط الواتساب المباشر بالرسالة وتوجيه العميل إليه
        const whatsappUrl = `https://wa.me/${restaurantPhone}?text=${message}`;
        
        // فتح الرابط في نافذة جديدة
        window.open(whatsappUrl, '_blank');
        
        // إعادة تهيئة واستعادة شكل الفورم فارغاً
        reserveForm.reset();
    });
}