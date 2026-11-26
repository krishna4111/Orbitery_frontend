import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { singUpSchema } from "../schemas/auth.schema";
import { useSignUp } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import GoogleAuthButton from "./GoogleAuthButton";
import { useDispatch } from "react-redux";
import { authenticated } from "../authSlice";
import { FiUser, FiMail, FiLock, FiAlertCircle } from "react-icons/fi";

const SignUpForm = ({ onSwitchToLogin }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(singUpSchema),
  });

  const { mutate: signUpMutate, error } = useSignUp();

  const handleSignup = (data) => {
    signUpMutate(data, {
      onSuccess: (user) => {
        dispatch(authenticated(user));
        navigate("/auth/login");
      },
    });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Create an account
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Set up your workspace credentials and get started immediately.
        </p>
      </div>

      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(handleSignup)}
      >
        {error && (
          <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
            <FiAlertCircle className="w-4 h-4 shrink-0" />
            <span>{error.message || "Failed to create account."}</span>
          </div>
        )}

        {/* Username Field */}
        <div>
          <label
            htmlFor="username"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
          >
            User Name
          </label>
          <div className="relative">
            <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="username"
              type="text"
              placeholder="e.g. John Doe"
              {...register("username")}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>
          {errors.username && (
            <p className="mt-1 text-xs text-red-500 font-medium pl-1">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label
            htmlFor="email1"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
          >
            Email Address
          </label>
          <div className="relative">
            <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="email1"
              type="email"
              placeholder="name@company.com"
              {...register("email")}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs text-red-500 font-medium pl-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="password1"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="password1"
              type="password"
              placeholder="••••••••"
              {...register("password")}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
            />
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-500 font-medium pl-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 rounded-xl font-semibold text-sm text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 transition cursor-pointer shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        >
          {isSubmitting ? "Creating account..." : "Create Account"}
        </button>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-2">
          <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
          <span className="bg-white dark:bg-slate-900 px-3 text-[11px] uppercase tracking-wider font-semibold text-slate-400 dark:text-slate-500 absolute">
            Or continue with
          </span>
        </div>

        {/* Google Auth Button */}
        <div className="flex justify-center pt-1">
          <GoogleAuthButton />
        </div>
      </form>

      {/* Switch to Login */}
      <div className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Already have an account?{" "}
        <button
          type="button"
          className="text-blue-600 dark:text-blue-400 hover:underline font-semibold cursor-pointer"
          onClick={() => {
            onSwitchToLogin();
          }}
        >
          Sign in
        </button>
      </div>
    </div>
  );
};

export default SignUpForm;
