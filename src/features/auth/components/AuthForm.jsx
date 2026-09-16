import { useState } from "react";
import LoginForm from "./LoginForm";
import SignUpForm from "./SignUpForm";

const AuthForm = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  const changeFormStatus = ({ status }) => {
    const change = status === "signup" ? true : false;
    setIsSignUp(change);
  };

  return (
    <div className="p-6 mt-36 border-2 m-4 rounded-2xl">
      <div className="flex gap-2 p-2 border rounded-xl w-50 items-center justify-center mb-6 bg-gray-400 mx-auto">
        <button
          type="button"
          className={`p-1 px-2 hover:cursor-pointer ${
            isSignUp ? "bg-gray-200 rounded-md " : ""
          }`}
          onClick={() => {
            setIsSignUp(true);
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
            setIsSignUp(false);
          }}
        >
          Login
        </button>
      </div>
      {isSignUp ? (
        <SignUpForm changeFormState={changeFormStatus} />
      ) : (
        <LoginForm changeFormState={changeFormStatus} />
      )}
    </div>
  );
};

export default AuthForm;
