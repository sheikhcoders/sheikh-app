// Authentication utilities
export const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return document.cookie.split('; ').find(row => row.startsWith('auth-token='))?.split('=')[1];
  }
  return null;
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};
