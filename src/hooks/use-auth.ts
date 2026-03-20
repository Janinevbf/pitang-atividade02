import { toast } from "sonner";
import { useNavigate } from "@tanstack/react-router";
import type { SignInForm } from "@/components/login-form";
import { useContext, useEffect, type SubmitEvent } from "react";
import { AppContext } from "@/context/AppContext";

const baseURL = "https://dummyjson.com";

function getCookie(cookieName: string) {
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${cookieName}=`))
    ?.split("=")[1];
}

export function useAuth() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAuth must be used within AppContextProvider");

  const { loggedUser, setLoggedUser } = context;
  const navigate = useNavigate();

  const token = getCookie("@pitang/accessToken");
  const isAuthenticated = !!token;

  async function getAuthenticatedUser() {
    if (!token) return;

    const response = await fetch(`${baseURL}/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      toast.error("Something went wrong");
      return;
    }

    return response.json();
  }


  useEffect(() => {
    if (token) {
      getAuthenticatedUser().then((user) => {
        if (user) setLoggedUser(user);
      });
    }
  }, [token]);

  async function handleRegister(
    event: SubmitEvent<HTMLFormElement>,
    data: { name: string; email: string; password: string }
  ) {
    event.preventDefault();

    const [firstName, ...lastParts] = data.name.trim().split(" ");
    const lastName = lastParts.join(" ") || "";

    const response = await fetch(`${baseURL}/users/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email: data.email, password: data.password }),
    });

    const json = await response.json();

    if (!response.ok) {
      return toast.error(json.message || "Erro ao criar conta");
    }

    toast.success("Conta criada com sucesso!");
    navigate({ to: "/login" });
  }
  async function handleLogout() {
    document.cookie = "@pitang/accessToken=; path=/; Max-Age=0";
    setLoggedUser(null);
    navigate({ to: "/login" });
  }

  async function handleLogin(
    event: SubmitEvent<HTMLFormElement>,
    data: SignInForm,
  ) {
    event.preventDefault();

    const response = await fetch(`${baseURL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        expiresInMins: 30,
        username: data.username,
        password: data.password,
      }),
    });

    const json = await response.json();

    if (!response.ok) {
      return toast.error(json.message);
    }

    toast.success("Welcome...");
    document.cookie = `@pitang/accessToken=${json.accessToken}; path=/; Max-Age=86400`;
    setLoggedUser(json);
    navigate({ to: "/dashboard" });
  }

  return {

    getAuthenticatedUser,
    isAuthenticated,
    handleLogin,
    handleLogout,
    handleRegister,
    loggedUser

  };
};