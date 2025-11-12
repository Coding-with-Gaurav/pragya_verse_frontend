import { useAuth } from '../../context/AuthContext';

const LanguageToggle = () => {
  const { language, setLanguage } = useAuth();

  return (
    <button
      onClick={() => setLanguage(language === 'English' ? 'Hindi' : 'English')}
      className="px-3 py-1 bg-gray-700 rounded text-sm hover:bg-gray-600"
    >
      {language === 'Hindi' ? 'EN' : 'हिं'}
    </button>
  );
};

export default LanguageToggle;