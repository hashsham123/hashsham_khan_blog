import { AuthForm } from "@/components/auth-form";

export const metadata = {
  title: "Sign In | Hashsham Khan",
};

export default function SignInPage() {
  return <AuthForm defaultTab="sign-in" />;
}
