// src/pages/SignUp.jsx
import AuthLayout from '../components/auth/AuthLayout';
import SignUpForm from '../components/auth/SignUpForm';

export default function SignUp() {
  return (
    <AuthLayout 
      title="Create Account" 
      subtitle="Join us today and start exploring premium features" 
      icon="smartphone"
    >
      <SignUpForm />
    </AuthLayout>
  );
}