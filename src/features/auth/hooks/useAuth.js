import { useMutation } from "@tanstack/react-query";
import { login, logout, signUp } from "../api/authApi";

export const useSignUp = () => {
  return useMutation({
    mutationFn: signUp,
  });
};

export const useLogin = () => {
  return useMutation({
    mutationFn: login,
  });
};

export const useSignOut = () => {
  return useMutation({
    mutationFn: logout,
  });
};
