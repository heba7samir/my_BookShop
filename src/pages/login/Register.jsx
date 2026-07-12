import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import registerImage from "../../assets/images/bookCollectionHeroImg.f659d119a8bf46d65353.png";

export const Register = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        login({
            name: "Heba",
            email: "heba@example.com",
        });

        navigate("/");
    };

    return (
        <section className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
                {/* الجزء الأيسر: الفورم */}
                <div className="flex items-center justify-center p-8 md:p-12">
                    <div className="w-full max-w-md text-right">
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">
                            إنشاء حساب جديد
                        </h1>

                        <p className="text-slate-500 mb-8 leading-7">
                            انضم إلى بوك أوريا وابدأ في بناء مكتبتك الخاصة من الكتب والروايات.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Full Name */}
                            <div className="text-right">
                                <label className="block mb-2 font-medium text-slate-700">
                                    الاسم الكامل
                                </label>

                                <input
                                    type="text"
                                    placeholder="أدخل اسمك الكامل"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-right outline-none transition focus:border-[#0C463C] focus:ring-2 focus:ring-emerald-100"
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div className="text-right">
                                <label className="block mb-2 font-medium text-slate-700">
                                    البريد الإلكتروني
                                </label>

                                <input
                                    type="email"
                                    placeholder="أدخل بريدك الإلكتروني"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-right outline-none transition focus:border-[#0C463C] focus:ring-2 focus:ring-emerald-100"
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="text-right">
                                <label className="block mb-2 font-medium text-slate-700">
                                    كلمة المرور
                                </label>

                                <input
                                    type="password"
                                    placeholder="أنشئ كلمة مرور"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-right outline-none transition focus:border-[#0C463C] focus:ring-2 focus:ring-emerald-100"
                                    required
                                />
                            </div>

                            {/* Confirm Password */}
                            <div className="text-right">
                                <label className="block mb-2 font-medium text-slate-700">
                                    تأكيد كلمة المرور
                                </label>

                                <input
                                    type="password"
                                    placeholder="أعد إدخال كلمة المرور"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-right outline-none transition focus:border-[#0C463C] focus:ring-2 focus:ring-emerald-100"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-[#0C463C] py-3 text-white font-semibold transition hover:bg-[#08352D]"
                            >
                                إنشاء حساب
                            </button>
                        </form>

                        <p className="text-center mt-6 text-slate-600">
                            لديك حساب بالفعل؟{" "}
                            <Link
                                to="/login"
                                className="text-[#0C463C] font-semibold hover:underline"
                            >
                                تسجيل الدخول
                            </Link>
                        </p>
                    </div>
                </div>

                {/* الجزء الأيمن: الصورة */}
                <div className="relative hidden lg:block">
                    <img
                        src={registerImage}
                        alt="Bookoria Register"
                        className="w-full h-full object-contain"
                    />

                    <div className="absolute inset-0 bg-black/15"></div>

                    
                </div>
            </div>
        </section>
    );
};

export default Register;