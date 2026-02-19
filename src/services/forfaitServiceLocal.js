let forfaits = [];

export const getForfaits = async () => forfaits;

export const addForfait = async (forfait) => {
  forfait.id = Date.now();
  forfaits.push(forfait);
  // console.log(forfait);
};

export const deleteForfait = async (id) => {
  forfaits = forfaits.filter((f) => f.id !== id);
};

export const updateForfait = async (updated) => {
  forfaits = forfaits.map((f) => (f.id === updated.id ? updated : f));
};
