import axios from "axios";
import { API_URL } from "../constant";
import { getCookies } from "../utils/cookies";

export const setupAPIClient = (ctx) => {
  let cookies = getCookies(ctx)

  const api = axios.create({
    baseURL: API_URL,
    headers: {
      'x-access-token': cookies.token,
    }
  })

  return api;
}

const api = setupAPIClient();

export default api;