import React from "react";
import { Mail, Lock, User, Sparkles, ShieldCheck } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const RegisterPage = () => {
  let { register, handleSubmit, errors, onRegister, navigate } = useAuth();

  return (
    <div className="min-h-screen bg-[#09070F] text-white flex flex-col justify-between">
      {/* Main Section */}
      <div className="flex flex-1">
        {/* Left Side */}
        <div className="hidden lg:flex w-1/2 relative border-r border-white/10 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1633412802994-5c058f151b66?q=80&w=1600&auto=format&fit=crop"
            alt="ai-bg"
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A18]/20 to-[#09070F]" />

          <div className="relative z-10 flex flex-col justify-between p-12 w-full">
            {/* Logo */}
            <h1 className="text-3xl font-bold tracking-wide">team-sync</h1>

            {/* Content */}
            <div className="max-w-md space-y-6">
              <div className="flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-purple-300">
                <Sparkles size={16} />
                Next-Gen Intelligence
              </div>

              <h2 className="text-4xl font-bold leading-tight">
                Accelerate your team's intelligence.
              </h2>

              <p className="text-lg text-gray-300 leading-relaxed">
                Connect your enterprise data to our specialized AI models and
                unlock unparalleled strategic insights in seconds.
              </p>

              <div className="flex gap-10 pt-8">
                <div>
                  <h3 className="text-4xl font-bold">99.9%</h3>
                  <p className="text-gray-400 mt-1">Uptime SLA</p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold">ISO</h3>
                  <p className="text-gray-400 mt-1">27001 Certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-xl">
            <div className="space-y-3 mb-10">
              <h1 className="text-5xl font-bold">Create your account</h1>

              <p className="text-gray-400 text-lg">
                Experience the future of collaborative data intelligence.
              </p>
            </div>

            <form onSubmit={handleSubmit(onRegister)} className="space-y-7">
              {/* Full Name */}
              <div>
                <label className="text-sm text-gray-300 mb-2 block">
                  Full Name
                </label>

                <div className="flex items-center gap-3 border border-white/10 bg-white/5 rounded-xl px-4 h-16 focus-within:border-purple-400 transition">
                  <User className="text-gray-500" size={20} />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="bg-transparent outline-none w-full text-lg placeholder:text-gray-500"
                    {...register("name", {
                      required: "Full name is required",
                    })}
                  />
                </div>

                {errors.fullName && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-sm text-gray-300 mb-2 block">
                  Email Address
                </label>

                <div className="flex items-center gap-3 border border-white/10 bg-white/5 rounded-xl px-4 h-16 focus-within:border-purple-400 transition">
                  <Mail className="text-gray-500" size={20} />

                  <input
                    type="email"
                    placeholder="name@company.com"
                    className="bg-transparent outline-none w-full text-lg placeholder:text-gray-500"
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
                <label className="text-sm text-gray-300 mb-2 block">
                  Password
                </label>

                <div className="flex items-center gap-3 border border-white/10 bg-white/5 rounded-xl px-4 h-16 focus-within:border-purple-400 transition">
                  <Lock className="text-gray-500" size={20} />

                  <input
                    type="password"
                    placeholder="••••••••"
                    className="bg-transparent outline-none w-full text-lg placeholder:text-gray-500"
                    {...register("password", {
                      required: "Password is required",
                    })}
                  />
                </div>

                {/* Password Strength */}
                <div className="mt-4">
                  <div className="flex gap-2">
                    <div className="h-1 flex-1 rounded-full bg-purple-400" />
                    <div className="h-1 flex-1 rounded-full bg-purple-400" />
                    <div className="h-1 flex-1 rounded-full bg-white/10" />
                    <div className="h-1 flex-1 rounded-full bg-white/10" />
                  </div>

                  <p className="text-sm text-purple-300 mt-2">
                    Strong password
                  </p>
                </div>

                {errors.password && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Checkbox */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1 h-5 w-5 rounded border-white/20 bg-transparent accent-purple-500"
                  {...register("terms", {
                    required: true,
                  })}
                />

                <p className="text-gray-400 text-sm leading-relaxed">
                  I agree to the{" "}
                  <span className="text-purple-300 cursor-pointer">
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="text-purple-300 cursor-pointer">
                    Privacy Policy
                  </span>
                  .
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full h-16 rounded-xl bg-gradient-to-r from-[#7B5CF5] to-[#C6B6FF] text-black font-semibold text-xl hover:opacity-90 transition"
              >
                Create Account
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4 py-2">
                <div className="flex-1 h-px bg-white/10" />
                <p className="text-sm text-gray-500">OR CONTINUE WITH</p>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Social Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="h-16 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition flex items-center justify-center gap-3 text-lg"
                >
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
                    alt="google"
                    className="w-5 h-5"
                  />
                  Google
                </button>

                <button
                  type="button"
                  className="h-16 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition flex items-center justify-center gap-3 text-lg"
                >
                  <ShieldCheck size={20} />
                  SSO
                </button>
              </div>

              {/* Login */}
              <p className="text-center text-gray-400 text-lg pt-4">
                Already have an account?{" "}
                <span
                  onClick={() => navigate("/")}
                  className="text-purple-300 font-semibold cursor-pointer"
                >
                  Log In
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 px-8 py-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-sm text-gray-400">
        <h1 className="text-xl font-semibold text-white">Synthetix AI</h1>

        <div className="flex gap-6">
          <p className="hover:text-white cursor-pointer">Privacy Policy</p>
          <p className="hover:text-white cursor-pointer">Terms of Service</p>
          <p className="hover:text-white cursor-pointer">Security</p>
          <p className="hover:text-white cursor-pointer">System Status</p>
        </div>

        <p>© 2024 Synthetix AI. Enterprise Intelligence Platforms.</p>
      </footer>
    </div>
  );
};

export default RegisterPage;
