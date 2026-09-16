import { Button, Label, TextInput } from "flowbite-react";
import { FaGoogle } from "react-icons/fa";
import { loginSchema } from "../schemas/auth.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const LoginForm = ({ changeFormState }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const handleLogin = (data) => {
    console.log("handling login", data);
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
          <div className="mb-2 block">
            <Label htmlFor="email1" className="!text-black dark:!text-black">
              Your email
            </Label>
          </div>
          <TextInput
            id="email1"
            type="email"
            placeholder="name@flowbite.com"
            required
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
          <TextInput
            id="password1"
            type="password"
            required
            {...register("password")}
          />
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

        <Button
          type="button"
          className="flex items-center justify-center gap-2 hover:cursor-pointer"
          onClick={handleGoogleLogin}
        >
          <FaGoogle />
          <span>Continue with google</span>
        </Button>
      </form>
      <div className="p-4 flex gap-2">
        <p>Don't have an account? </p>
        <span
          className="text-blue-700 hover:cursor-pointer"
          onClick={() => {
            changeFormState({ status: "signup" });
          }}
        >
          Signup
        </span>
      </div>
    </div>
  );
};

export default LoginForm;
