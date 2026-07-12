import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export const UserProfile = () => {
    const { user, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        phone: user?.phone || "",
        address: user?.address || "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSave = (e) => {
        e.preventDefault();
        updateUser(formData);
        setIsEditing(false);
    };

    return (
        <section className="min-h-screen bg-[#F8FAFC] py-20 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Profile Card */}
                <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 flex flex-col md:flex-row items-center gap-6">
                    <div className="w-28 h-28 rounded-full bg-[#0C463C] flex items-center justify-center text-white text-4xl font-bold">
                        {user?.name?.charAt(0) || "U"}
                    </div>

                    <div className="text-center md:text-left">
                        <h1 className="text-3xl font-bold text-slate-900">
                            {user?.name || "User Name"}
                        </h1>
                        <p className="text-slate-600">
                            {user?.email || "user@example.com"}
                        </p>
                    </div>
                </div>

                {/* Information Section */}
                <div className="bg-white rounded-3xl shadow-lg p-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-slate-900">
                            Personal Information
                        </h2>

                        {!isEditing && (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="rounded-xl bg-[#0C463C] px-5 py-2 text-white font-medium hover:bg-[#08352D] transition"
                            >
                                Edit Profile
                            </button>
                        )}
                    </div>

                    {isEditing ? (
                        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Phone Number
                                </label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-700">
                                    Address
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>

                            <div className="md:col-span-2 flex gap-4 mt-4">
                                <button
                                    type="submit"
                                    className="rounded-xl bg-[#0C463C] px-6 py-3 text-white font-medium hover:bg-[#08352D] transition"
                                >
                                    Save Changes
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="rounded-xl border border-slate-300 px-6 py-3 font-medium hover:bg-slate-100 transition"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <p className="text-sm text-slate-500">Full Name</p>
                                <p className="mt-1 text-lg font-medium text-slate-900">
                                    {user?.name || "Not provided"}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">Email Address</p>
                                <p className="mt-1 text-lg font-medium text-slate-900">
                                    {user?.email || "Not provided"}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">Phone Number</p>
                                <p className="mt-1 text-lg font-medium text-slate-900">
                                    {user?.phone || "Not provided"}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">Address</p>
                                <p className="mt-1 text-lg font-medium text-slate-900">
                                    {user?.address || "Not provided"}
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default UserProfile;