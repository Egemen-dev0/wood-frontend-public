import { useEffect, useState } from 'react';
import UserDetails from './UserDetails';
import { getUserDetails } from '../../ApiRelated/user';

const UserDetailIndex = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await getUserDetails();
        setUserDetails(response);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching user details:', err);
      }
    };

    fetchUserDetails();
  }, []);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="alert alert-error">
          <span>Detaylar Yüklenirken Sorun Oluştu Lütfen Sonra Tekrar Deneyin.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <UserDetails user={userDetails} />
      </div>
    </div>
  );
};

export default UserDetailIndex;