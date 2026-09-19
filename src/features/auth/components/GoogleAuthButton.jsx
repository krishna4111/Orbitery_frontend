import { GoogleLogin } from "@react-oauth/google";
import { useGoogleAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authenticated } from "../authSlice";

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
    <div>
      {error && (
        <div className="border-1 bg-amber-200 border-amber-400 rounded-md">
          <p className="p-2 font-semibold text-sm text-red-500">
            {error.message}
          </p>
        </div>
      )}
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          console.log("token id from google ===>", credentialResponse);
          handleGoogleAuth(credentialResponse);
        }}
        onError={() => {
          console.log("Google Login Failed");
        }}
      />
    </div>
  );
};

export default GoogleAuthButton;
