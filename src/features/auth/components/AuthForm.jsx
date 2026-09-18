import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";
import { useNavigate } from "react-router-dom";

const AuthForm = ({ mode }) => {
  const isSignUp = mode === "signup";

  const navigate = useNavigate();

  return (
    <div className="p-6 mt-36 border-2 m-4 rounded-2xl">
      <div className="flex gap-2 p-2 border rounded-xl w-50 items-center justify-center mb-6 bg-gray-400 mx-auto">
        <button
          type="button"
          className={`p-1 px-2 hover:cursor-pointer ${
            isSignUp ? "bg-gray-200 rounded-md " : ""
          }`}
          onClick={() => {
            navigate("/auth/signup");
          }}
        >
          Sign Up
        </button>
        <button
          type="button"
          className={`p-1 px-2 hover:cursor-pointer ${
            !isSignUp ? "bg-gray-200 rounded-md " : ""
          }`}
          onClick={() => {
            navigate("/auth/login");
          }}
        >
          Login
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
