import { AuthForm } from "@/components/auth-form";

export const metadata = {
  title: "Create Account | Hashsham Khan",
};

export default function SignUpPage() {
  return <AuthForm defaultTab="sign-up" />;
}
