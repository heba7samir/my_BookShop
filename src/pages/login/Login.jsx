import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// استيراد الصورة من مجلد assets
import loginImage from "../../assets/images/bookCollectionHeroImg.f659d119a8bf46d65353.png";

export const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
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
                            مرحبًا بعودتك
                        </h1>

                        <p className="text-slate-500 mb-8 leading-7">
                            سجّل الدخول إلى حسابك لمتابعة رحلتك مع بوك أوريا.
                        </p>

                        <form className="space-y-5" onSubmit={handleLogin}>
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
                                    placeholder="أدخل كلمة المرور"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-right outline-none transition focus:border-[#0C463C] focus:ring-2 focus:ring-emerald-100"
                                    required
                                />
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 text-slate-600">
                                    <input type="checkbox" className="rounded border-gray-300" />
                                    تذكرني
                                </label>

                                <NavLink
                                    to="/forgot-password"
                                    className="text-[#0C463C] hover:underline font-medium"
                                >
                                    نسيت كلمة المرور؟
                                </NavLink>
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-[#0C463C] py-3 text-white font-semibold transition hover:bg-[#08352D]"
                            >
                                تسجيل الدخول
                            </button>
                        </form>

                        <p className="text-center mt-6 text-slate-600">
                            ليس لديك حساب؟{" "}
                            <NavLink
                                to="/register"
                                className="text-[#0C463C] font-semibold hover:underline"
                            >
                                إنشاء حساب
                            </NavLink>
                        </p>
                    </div>
                </div>

                {/* الجزء الأيمن: الصورة */}
                <div className="relative hidden lg:block">
                    <img
                        src={loginImage}
                        alt="Bookoria"
                        className="w-full h-full object-contain"
                    />

                    {/* طبقة شفافة فوق الصورة */}
                    <div className="absolute inset-0 bg-black/15"></div>

               
                </div>
            </div>
        </section>
    );
};

export default Login;