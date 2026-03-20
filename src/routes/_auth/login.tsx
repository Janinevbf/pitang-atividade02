import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { LoginForm } from "@/components/login-form";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";

export const Route = createFileRoute("/_auth/login")({
  component: RouteComponent,

});


function RouteComponent() {
  const { handleLogin, loggedUser } = useAuth();
  const navigate = useNavigate();


  useEffect(() => {
    if (loggedUser) {
      navigate({ to: "/dashboard" });
    }
  }, [loggedUser, navigate]);

  return <LoginForm onSubmit={handleLogin} />;
}
