const LoggedInUserDetail = ({ isOpen, onClick, options }) => {
  return (
    <div className="relative">
      {/* Dropdown Trigger */}
      <div
        className="avatar placeholder cursor-pointer flex items-center space-x-2"
        onClick={onClick}
      >
        <div className="bg-neutral text-neutral-content w-16 rounded-full">
          <span className="text-xl">{options.username.charAt(0) || 'U'}</span>
        </div>
        <span className="text-neutral-content">{options.username}</span>
        <svg
          className={`w-4 h-4 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <ul className="absolute right-0 mt-2 w-48 bg-neutral text-neutral-content rounded-lg shadow-lg z-10">
          {options.menuItems.map((item, index) => (
            <li
              key={index}
              className={`px-4 py-2 hover:bg-neutral-focus hover:underline cursor-pointer ${
                item.isDanger ? 'text-red-600' : ''
              }`}
              onClick={item.onClick}
            >
              {item.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LoggedInUserDetail;
