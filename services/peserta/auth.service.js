import { API } from "../api.service";
import { authUrl } from "./constant";
import { cleanCookies, updateCookies } from "../../utils/cookies";

export const pesertaAuth = {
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

  signup: async ({
    id_peserta,
    nama_lengkap,
    tanggal_lahir,
    jenis_kelamin,
    no_telp,
    password,
    alamat,
  }) => {
    const response = await API().post(authUrl.signup, {
      id_peserta,
      nama_lengkap,
      tanggal_lahir,
      jenis_kelamin,
      no_telp,
      password,
      alamat,
    });
    return response.data;
  },

  auth: async () => {
    const response = await API().post(authUrl.auth);
    return response.data;
  },
};
