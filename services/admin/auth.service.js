import { cleanCookies, updateCookies } from "../../utils/cookies";
import { authUrl } from "./constant";
import { API } from "../api.service";

export const adminAuth = {
  login: async ({ no_telp, password }) => {
    try {
      const response = await API().post(authUrl.login, { no_telp, password });
      const token = response.data.token;
      updateCookies(token);
    } catch (error) {
      cleanCookies();
      throw error;
    }
  },
  auth: async () => {
    const response = await API().post(authUrl.auth);
    return response.data;
  },
};
