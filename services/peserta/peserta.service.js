import { updateCookies } from "../../utils/cookies";
import { API } from "../api.service";

export const pesertaService = {
  update: async (data) => {
    try {
      const response = await API().post("/peserta/update", data);
      const { message, token, peserta } = response.data;
      updateCookies(token);
      return { message, peserta };
    } catch (error) {
      throw error;
    }
  },
};
