// src/services/blockchainService.js
export async function fetchLedger() {
  return [
    { id:'LED-1023', crop:'Organic Wheat',  farmer:'Ramesh Patil',     hash:'0x9a3f...c7e1', date:'Oct 24, 2025' },
    { id:'LED-1022', crop:'Basmati Rice',   farmer:'Gayatri Deshmukh', hash:'0x7b2d...a9f3', date:'Oct 23, 2025' },
    { id:'LED-1021', crop:'Cotton',         farmer:'Suresh Kulkarni',  hash:'0x5c1e...d8b2', date:'Oct 22, 2025' },
  ];
}

export async function verifyHash(hash) {
  return { valid: true, hash };
}
