import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { FaGoogle } from "react-icons/fa";
import { singUpSchema } from "../schemas/auth.schema";

const SignUpForm = ({ changeFormState }) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(singUpSchema),
  });

  const handleSignup = (e) => {
    console.log("handling signup");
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
          <div className="mb-2 block">
            <Label htmlFor="username" className="!text-black dark:!text-black">
              User Name
            </Label>
          </div>
          <TextInput
            id="username"
            type="username"
            placeholder="john doe"
            required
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
            changeFormState({ status: "login" });
          }}
        >
          Login
        </span>
      </div>
    </div>
  );
};

export default SignUpForm;
