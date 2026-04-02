// src/utils/helpers.js
export const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
};

export const truncateHash = (hash, len = 8) =>
  hash ? `${hash.slice(0, len)}...${hash.slice(-4)}` : '';

export const capitalize = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : '';

export const getRoleColor = (role) => {
  const map = {
    Farmer:'#15803D', Consumer:'#2563EB',
    Admin:'#7C3AED', Lab:'#0D9488', Retailer:'#D97706',
  };
  return map[role] || '#16A34A';
};
