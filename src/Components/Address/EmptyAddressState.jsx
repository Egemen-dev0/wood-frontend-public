const EmptyAddressState = ({ onClick, loading }) => {
  if (loading) {
    return (
      <div className="flex flex-col rounded-lg border border-solid items-center justify-center h-1/6 gap-4">
        <div className="animate-pulse font-bold text-2xl">Loading addresses...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col rounded-lg border border-solid items-center justify-center h-1/6 gap-4">
      <div
        className="flex flex-col items-center gap-2 cursor-pointer"
        onClick={onClick}
      >
        <div className="text-4xl text-gray-500">+</div>
        <p className="text-xl text-white text-center">
          Kayıtlı adresiniz bulunmamaktadır. Adres kaydetmek için buraya tıklayın.
        </p>
      </div>
    </div>
  );
};

export default EmptyAddressState;