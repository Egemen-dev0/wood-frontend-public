import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const UserDetails = ({ user }) => {
  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-[200px]">
        <div className="animate-pulse font-bold text-base sm:text-xl">
          Loading user details...
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'dd MMMM yyyy HH:mm', { locale: tr });
    } catch {
      return 'Invalid date';
    }
  };

  const InfoField = ({ label, value }) => (
    <div className="bg-base-200 rounded-lg p-3 sm:p-4">
      <label className="text-xs sm:text-sm font-medium text-gray-500 block mb-1">
        {label}
      </label>
      <p className="text-sm sm:text-lg break-words">{value}</p>
    </div>
  );

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body p-3 sm:p-6">
        <h2 className="card-title text-xl sm:text-2xl mb-4 sm:mb-6">
          Kullanıcı Bilgileri
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          <div className="space-y-3 sm:space-y-4">
            <InfoField 
              label="Ad" 
              value={user.username || 'N/A'} 
            />
            <InfoField 
              label="Soyad" 
              value={user.surname || 'N/A'} 
            />
            <InfoField 
              label="E-posta" 
              value={user.email || 'N/A'} 
            />
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            <InfoField 
              label="Hesap Oluşturma Tarihi" 
              value={formatDate(user.createdat)} 
            />
            <InfoField 
              label="Son Güncelleme Tarihi" 
              value={formatDate(user.lastmodifiedat)} 
            />
          </div>
        </div>

        <div className="card-actions justify-center sm:justify-end mt-4 sm:mt-6">
          <button 
            className="btn btn-primary w-full sm:w-auto text-sm sm:text-base"
            onClick={() => {/* Add edit functionality */}}
          >
            Bilgileri Güncelle
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;