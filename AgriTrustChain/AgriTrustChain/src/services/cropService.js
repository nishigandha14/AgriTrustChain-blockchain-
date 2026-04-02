// src/services/cropService.js
export async function fetchCrops() {
  return [
    { id:'1', name:'Wheat',   type:'Cereal',    quantity:'500 kg', harvestDate:'2025-11-15' },
    { id:'2', name:'Tomato',  type:'Vegetable', quantity:'300 kg', harvestDate:'2025-12-05' },
    { id:'3', name:'Basmati', type:'Grain',     quantity:'200 kg', harvestDate:'2025-10-10' },
  ];
}

export async function addCrop(crop) {
  return { success: true, id: Date.now().toString(), ...crop };
}
