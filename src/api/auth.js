import api from ".";

export const login = async (data) => {return await  api.post("/auth/token", data)};
export const register = async (data) => {return await  api.post("/auth", data)};

