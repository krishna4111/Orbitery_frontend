import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { FaGoogle } from "react-icons/fa";
import { singUpSchema } from "../schemas/auth.schema";
import { useSignUp } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const SignUpForm = ({ onSwitchToLogin }) => {
  const navigate = useNavigate();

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
        console.log("user data is ===>", user);
        navigate("/auth/login");
      },
    });
  };

  const handleGoogleSignup = () => {
    console.log("handling google  signup");
  };

  return (
    <div>
      <form
        className="flex max-w-md flex-col gap-4"
        onSubmit={handleSubmit(handleSignup)}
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
            <Label htmlFor="username" className="!text-black dark:!text-black">
              User Name
            </Label>
          </div>
          <TextInput
            id="username"
            type="text"
            placeholder="john doe"
            {...register("username")}
          />

          {errors.username && (
            <p className="mt-1 text-sm text-red-500">
              {errors.username.message}
            </p>
          )}
        </div>
        <div>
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
          className="hover:cursor-pointer"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating account..." : "Sign Up"}
        </Button>

        <hr></hr>

        <Button
          type="button"
          className="flex items-center justify-center gap-2 hover:cursor-pointer"
          onClick={handleGoogleSignup}
        >
          <FaGoogle />
          <span>Continue with google</span>
        </Button>
      </form>
      <div className="p-4 flex gap-2">
        <p>Already have an account? </p>
        <span
          className="text-blue-700 hover:cursor-pointer"
          onClick={() => {
            onSwitchToLogin();
          }}
        >
          Login
        </span>
      </div>
    </div>
  );
};

export default SignUpForm;
