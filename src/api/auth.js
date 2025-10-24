import api from ".";

export const login = async (data) => {
    const form = new URLSearchParams()
    form.append('username', data.username);
    form.append('password', data.password);
    return await api.post("/auth/token", form, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    })};

export const register = async (data) => {
    return await api.post("/auth", data);
};

