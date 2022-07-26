import { destroyCookie, parseCookies, setCookie } from "nookies";

export const getCookies = (ctx) => {
  return parseCookies(ctx);
};

export const updateCookies = (token, ctx) => {
  const maxAge = 60 * 60 * 24 * 30;
  const path = "/";

  setCookie(ctx, "token", token, {
    maxAge,
    path,
  });
};

export const cleanCookies = (ctx) => {
  destroyCookie(ctx, "token");
};
