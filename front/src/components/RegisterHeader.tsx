export default function Register_header() {
    const steps = [
        {
            id: 1,
            title: "إنشاء حساب مجاني:",
            desc: "قم بتعبئة نموذج التسجيل لإنشاء حساب في أكاديمية اللغة اليابانية، وستتلقى رسالة تأكيد على بريدك الإلكتروني لتفعيل الحساب.",
        },
        {
            id: 2,
            title: "اختبار تحديد المستوى:",
            desc: "خذ اختبار تحديد المستوى المجاني عبر الإنترنت لتحديد مستوى دراستك المناسب.",
        },
        {
            id: 3,
            title: "اختيار الدورة المناسبة:",
            desc: "بناءً على نتائج اختبار تحديد المستوى، يمكنك اختيار الدورة التعليمية الأنسب وبدء التسجيل.",
        },
        {
            id: 4,
            title: "إتمام عملية الدفع:",
            desc: "أتمم عملية الدفع من خلال وسائل الدفع الإلكترونية المتاحة (بطاقات ائتمان، PayPal، تحويل بنكي).",
        },
        {
            id: 5,
            title: "الوصول إلى الدروس:",
            desc: "بعد الدفع، ستحصل على وصول فوري إلى منصة الدروس حيث يمكنك البدء في التعلم على الفور.",
        },
    ];

    return (
        <div
            dir="rtl"
            className="w-full h-full p-4 sm:p-6 text-white bg-gradient-to-br from-[#8B151A] via-red-900 to-red-950 rounded-2xl"
        >

            {/* قسم العنوان */}
            <div className="flex flex-col items-start mb-6">
                <h2 className="text-2xl md:text-4xl font-extrabold mt-2 text-[#C5A059]">
                    طريقة التسجيل:
                </h2>
                <div className="mt-2.5 h-[3px] w-24 bg-red-950/70 rounded-full overflow-hidden">
                    <span className="block h-full w-14 bg-[#C5A059] rounded-full" />
                </div>
                <p className="mt-3 text-[#F5E7C6] text-xl md:text-2xl leading-relaxed">
                    عملية التسجيل في أكاديميتنا بسيطة ومرنة، تشمل الخطوات التالية:
                </p>
            </div>

            {/* قائمة الخطوات */}
            <ul className="mt-8 flex flex-col gap-7 p-0 list-none">
                {steps.map((step) => (
                    <li
                        key={step.id}
                        className="relative w-full p-4 md:p-5 rounded-2xl border-2 border-[#C5A059]/90 bg-[#8B151A]/85 backdrop-blur-sm shadow-md transition-all hover:border-[#E2C48D] hover:bg-red-950/80"
                    >
                        {/* شارة رقم الخطوة باللون الذهبي مع تباين داكن */}
                        <div className="absolute -top-3.5 -right-3.5 w-10 h-10 rounded-full bg-[#C5A059] text-[#1A1A1A] font-extrabold text-lg flex items-center justify-center shadow-lg border-2 border-red-900">
                            {step.id}
                        </div>

                        {/* عنوان الخطوة باللون الذهبي */}
                        <h3 className="text-[#C5A059] font-bold text-lg md:text-2xl mb-2 pr-3">
                            {step.title}
                        </h3>

                        {/* تفاصيل الخطوة باللون الأبيض */}
                        <p className="text-white text-[var(--sec--size)] leading-relaxed text-lg md:text-xl pr-3">
                            {step.desc}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
}