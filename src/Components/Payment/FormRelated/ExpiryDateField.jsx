const ExpiryDateField = ({ expiryMonth, expiryYear, onChange }) => {
    return (
    <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">
        Expiry Date
        </label>
        <div className="flex space-x-2">
        <input
            type="text"
            name="expiryMonth"
            value={expiryMonth}
            onChange={onChange}
            placeholder="MM"
            maxLength="2"
            required
            className="mt-1 block text-center w-full sm:w-1/2 border-gray-300 rounded-md shadow-sm"
        />
        <input
            type="text"
            name="expiryYear"
            value={expiryYear}
            onChange={onChange}
            placeholder="YY"
            maxLength="2"
            required
            className="mt-1 block text-center w-full sm:w-1/2 border-gray-300 rounded-md shadow-sm"
        />
        </div>
    </div>
        );
};

export default ExpiryDateField;
