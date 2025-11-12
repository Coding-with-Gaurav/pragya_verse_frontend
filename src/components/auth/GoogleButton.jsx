// src/components/auth/GoogleButton.jsx
import { GoogleLogin } from '@react-oauth/google';
import { toast } from 'react-toastify';

function GoogleButton({ onSuccess }) {
  return (
    <GoogleLogin
      onSuccess={async (res) => {
        await onSuccess(res.credential);
      }}
      onError={() => toast.error('Google login failed')}
      size="large"
      width="100%"
      theme="filled_black"
      text="continue_with"
      shape="rectangular"
    />
  );
}

export { GoogleButton };