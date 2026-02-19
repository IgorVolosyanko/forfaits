import * as api from "./forfaitServiceAPI";
import * as local from "./forfaitServiceLocal";

const useApi = import.meta.env.VITE_USE_API === "true";

const service = useApi ? api : local;

export const getForfaits = service.getForfaits;
export const addForfait = service.addForfait;
export const deleteForfait = service.deleteForfait;
export const updateForfait = service.updateForfait;
