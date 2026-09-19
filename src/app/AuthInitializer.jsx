import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useCurrentUsers } from "../features/auth/hooks/useCurrentUser";
import { authenticated, unauthenticated } from "../features/auth/authSlice";

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();
  const { data: user, isPending, isError } = useCurrentUsers();

  useEffect(() => {
    if (user) {
      dispatch(authenticated(user));
    } else if (isError) {
      dispatch(unauthenticated());
    }
  }, [user, isError, dispatch]);

  if (isPending) {
    return <p>Loading....</p>;
  }

  return children;
};

export default AuthInitializer;
