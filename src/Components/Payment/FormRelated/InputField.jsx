

import { useEffect, useState } from 'react';

const InputField = ({ label, name, value, onChange, ...rest }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDarkMode(darkModeMediaQuery.matches);

    const handleChange = (e) => setIsDarkMode(e.matches);
    darkModeMediaQuery.addEventListener('change', handleChange);

    return () => darkModeMediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <div className="mb-4">
      <label 
        htmlFor={name} 
        className={`block text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-700'}`}
      >
        {label}
      </label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        className={`mt-1 block w-full text-center rounded-md shadow-sm
          ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-slate-100 border-gray-300 text-gray-900'}`}
        {...rest}
      />
    </div>
  );
};

export default InputField;
