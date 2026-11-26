import { GoogleLogin } from "@react-oauth/google";
import { useGoogleAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authenticated } from "../authSlice";
import { FiAlertCircle } from "react-icons/fi";

const GoogleAuthButton = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { mutate: googleAuth, error } = useGoogleAuth();

  const handleGoogleAuth = (credentialResponse) => {
    googleAuth(credentialResponse.credential, {
      onSuccess: (user) => {
        dispatch(authenticated(user));
        navigate("/tickets");
      },
    });
  };

  return (
    <div className="w-full flex flex-col items-center">
      {error && (
        <div className="mb-3 w-full p-2.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
          <FiAlertCircle className="w-4 h-4 shrink-0" />
          <span>{error.message || "Google authentication failed."}</span>
        </div>
      )}
      <div className="flex justify-center w-full overflow-hidden">
        <GoogleLogin
          onSuccess={(credentialResponse) => {
            handleGoogleAuth(credentialResponse);
          }}
          onError={() => {
            console.log("Google Login Failed");
          }}
          shape="circle"
          size="large"
          width="100%"
        />
      </div>
    </div>
  );
};

export default GoogleAuthButton;
