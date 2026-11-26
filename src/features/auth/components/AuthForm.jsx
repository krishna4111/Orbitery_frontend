import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";
import { useNavigate } from "react-router-dom";

const AuthForm = ({ mode }) => {
  const isSignUp = mode === "signup";
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
      {/* Segmented Mode Switcher */}
      <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
        <button
          type="button"
          onClick={() => navigate("/auth/login")}
          className={`flex-1 py-2 text-center text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            !isSignUp
              ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => navigate("/auth/signup")}
          className={`flex-1 py-2 text-center text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
            isSignUp
              ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          Create Account
        </button>
      </div>

      {isSignUp ? (
        <SignUpForm
          onSwitchToLogin={() => {
            navigate("/auth/login");
          }}
        />
      ) : (
        <LoginForm
          onSwitchToSignin={() => {
            navigate("/auth/signup");
          }}
        />
      )}
    </div>
  );
};

export default AuthForm;
