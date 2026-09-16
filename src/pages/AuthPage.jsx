import AuthBranding from "../features/auth/components/AuthBranding";
import AuthForm from "../features/auth/components/AuthForm";

const AuthPage = () => {
  return (
    <main className="min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        <AuthBranding />
        <AuthForm />
      </div>
    </main>
  );
};

export default AuthPage;
