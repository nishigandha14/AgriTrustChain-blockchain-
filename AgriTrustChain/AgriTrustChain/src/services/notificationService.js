// src/services/notificationService.js
export async function fetchNotifications() {
  return [
    { id:'1', title:'New Buyer Request',      message:'AgroMart has requested access to your crop details.',               date:'Oct 24, 2025', read: false },
    { id:'2', title:'Certificate Approved',   message:'Your organic certification for Basmati Rice has been verified.',    date:'Oct 23, 2025', read: false },
    { id:'3', title:'Price Alert',            message:'Cotton prices have increased by 12% this week.',                    date:'Oct 22, 2025', read: true  },
  ];
}
