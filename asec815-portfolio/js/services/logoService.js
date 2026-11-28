import { api } from "./api.js";
export async function getLogo(){ return api.get("logo.json"); }
