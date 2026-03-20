import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { SignupForm } from "@/components/signup-form";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";

export const Route = createFileRoute("/_auth/register")({
  component: RouteComponent,
});

function RouteComponent() {
  const { handleRegister, loggedUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loggedUser) {
      navigate({ to: "/dashboard" });
    }
  }, [loggedUser, navigate]);

  return <SignupForm onSubmit={handleRegister} />;
}