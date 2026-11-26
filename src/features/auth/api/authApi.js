import apiClient from "../../../lib/apiClient";

export const login = (loginData) => {
  return apiClient("/auth/login", {
    method: "POST",
    body: JSON.stringify(loginData),
  });
};

export const signUp = (singUpData) => {
  return apiClient("/auth/signup", {
    method: "POST",
    body: JSON.stringify(singUpData),
  });
};

export const logout = () => {
  return apiClient("/auth/logout", { method: "POST" });
};

export const googleAuth = (idToken) => {
  return apiClient("/auth/google-auth", {
    method: "POST",
    body: JSON.stringify({ idToken }),
  });
};

export const getCurrentUser = () => {
  return apiClient("/auth/me");
};
