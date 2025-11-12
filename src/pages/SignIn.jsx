// src/pages/SignIn.jsx
import AuthLayout from '../components/auth/AuthLayout';
import SignInForm from '../components/auth/SignInForm';

export default function SignIn() {
  return (
    <AuthLayout 
      title="Welcome Back" 
      subtitle="Sign in to access your account and continue your journey" 
      icon="lock"
    >
      <SignInForm />
    </AuthLayout>
  );
}