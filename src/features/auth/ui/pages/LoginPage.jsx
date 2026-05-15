import React from "react";
import { Mail, Lock, ArrowRightToLine, Cloud, CatIcon } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const LoginPage = () => {
  let { register, handleSubmit, errors, onLogin, navigate } = useAuth();

  return (
    <div className="min-h-screen bg-[#09070F] relative overflow-hidden flex items-center justify-center px-4">
      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-700/20 blur-[180px] rounded-full" />

      <div className="absolute bottom-[-250px] right-[-200px] w-[500px] h-[500px] bg-indigo-700/10 blur-[180px] rounded-full" />

      {/* Floating Card */}
      <div className="absolute bottom-20 right-20 hidden lg:block">
        <div className="w-56 h-72 rounded-3xl bg-[#111018] border border-white/5 shadow-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop"
            alt="ai"
            className="w-full h-full object-cover opacity-40"
          />
        </div>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-[#16131F]/95 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
        {/* Logo */}
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#7B5CF5] flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Cloud size={30} className="text-white" />
          </div>

          <h1 className="text-white text-4xl font-bold mt-6">Synthetix AI</h1>

          <p className="text-gray-400 mt-2 text-lg">
            Sign in to your workspace
          </p>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-4 mt-8">
          <button
            type="button"
            className="h-14 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition flex items-center justify-center gap-3 text-white font-medium"
          >
            <Cloud size={18} />
            GOOGLE
          </button>

          <button
            type="button"
            className="h-14 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition flex items-center justify-center gap-3 text-white font-medium"
          >
            <CatIcon size={18} />
            GITHUB
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-white/10" />

          <p className="text-sm text-gray-400 whitespace-nowrap">
            or continue with email
          </p>

          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onLogin)} className="space-y-6">
          {/* Email */}
          <div>
            <label className="text-sm uppercase tracking-wider text-gray-300 mb-3 block">
              Email Address
            </label>

            <div className="flex items-center bg-[#09070F] border border-white/10 rounded-xl px-4 h-14 focus-within:border-purple-500 transition">
              <Mail size={18} className="text-gray-500" />

              <input
                type="email"
                placeholder="name@company.com"
                className="bg-transparent outline-none text-white w-full px-3 placeholder:text-gray-500"
                {...register("email", {
                  required: "Email is required",
                })}
              />
            </div>

            {errors.email && (
              <p className="text-red-400 text-sm mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm uppercase tracking-wider text-gray-300">
                Password
              </label>

              <button
                type="button"
                className="text-sm text-purple-300 hover:text-purple-200"
              >
                Forgot password?
              </button>
            </div>

            <div className="flex items-center bg-[#09070F] border border-white/10 rounded-xl px-4 h-14 focus-within:border-purple-500 transition">
              <Lock size={18} className="text-gray-500" />

              <input
                type="password"
                placeholder="••••••••"
                className="bg-transparent outline-none text-white w-full px-3 placeholder:text-gray-500"
                {...register("password", {
                  required: "Password is required",
                })}
              />
            </div>

            {errors.password && (
              <p className="text-red-400 text-sm mt-2">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              className="w-4 h-4 accent-purple-500"
              {...register("remember")}
            />

            <p className="text-gray-300 text-sm">Stay signed in</p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full h-14 rounded-xl bg-[#7B5CF5] hover:bg-[#6a4de0] transition text-white font-semibold text-lg flex items-center justify-center gap-3 shadow-lg shadow-purple-500/20"
          >
            Sign In
            <ArrowRightToLine size={20} />
          </button>
        </form>

        {/* Footer */}
        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-purple-300 font-semibold cursor-pointer hover:text-purple-200"
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="absolute bottom-8 text-center text-gray-500 text-sm">
        <p>© 2024 Synthetix AI. Enterprise Intelligence Platforms.</p>

        <div className="flex items-center justify-center gap-6 mt-3">
          <p className="hover:text-gray-300 cursor-pointer">Privacy Policy</p>

          <p className="hover:text-gray-300 cursor-pointer">Terms of Service</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
