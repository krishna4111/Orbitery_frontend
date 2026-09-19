import { Button, Label, TextInput } from "flowbite-react";
import { loginSchema } from "../schemas/auth.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import GoogleAuthButton from "./GoogleAuthButton";
import { useDispatch } from "react-redux";
import { authenticated } from "../authSlice";

const LoginForm = ({ onSwitchToSignin }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const { mutate: loginMutate, error } = useLogin();

  const handleLogin = (data) => {
    loginMutate(data, {
      onSuccess: (user) => {
        console.log("user is ===> ", user);

        dispatch(authenticated(user));
        navigate("/tickets");
      },
    });
  };

  const handleGoogleLogin = () => {
    console.log("handling google login");
  };

  return (
    <div>
      {" "}
      <form
        className="flex max-w-md flex-col gap-4"
        onSubmit={handleSubmit(handleLogin)}
      >
        <div>
          {error && (
            <div className="bg-amber-200 border-amber-500 border-1 rounded-md">
              <p className="p-2 text-sm font-semibold text-red-500 text-center">
                {error.message}
              </p>
            </div>
          )}
          <div className="mb-2 block">
            <Label htmlFor="email1" className="!text-black dark:!text-black">
              Your email
            </Label>
          </div>
          <TextInput
            id="email1"
            type="email"
            placeholder="name@flowbite.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="password1" className="!text-black dark:!text-black">
              Your password
            </Label>
          </div>
          <TextInput id="password1" type="password" {...register("password")} />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="hover:cursor-pointer"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>

        <hr></hr>

        <GoogleAuthButton />
      </form>
      <div className="p-4 flex gap-2">
        <p>Don't have an account? </p>
        <span
          className="text-blue-700 hover:cursor-pointer"
          onClick={() => {
            onSwitchToSignin();
          }}
        >
          Signup
        </span>
      </div>
    </div>
  );
};

export default LoginForm;
