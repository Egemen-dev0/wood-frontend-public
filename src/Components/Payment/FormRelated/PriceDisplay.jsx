const PriceDisplay = ({ price }) => {
  const formattedPrice = new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
  }).format(price);

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700">
        Ödenecek Toplam Tutar
      </label>
      <input
        type="text"
        value={formattedPrice}
        readOnly
        className="mt-1 block w-full text-center border-gray-300 rounded-md shadow-sm cursor-not-allowed"
      />
    </div>
  );
};

export default PriceDisplay;
