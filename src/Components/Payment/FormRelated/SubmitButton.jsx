const SubmitButton = ({ disabled }) => {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`w-full py-2 px-4 rounded transition-colors ${
        disabled
          ? 'bg-gray-400 cursor-not-allowed'
          : 'bg-blue-500 hover:bg-blue-600 text-white'
      }`}
    >
      Ödemeyi Tamamla
    </button>
  );
};

export default SubmitButton;
