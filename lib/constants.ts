export const AUTH_COOKIE_NAME = "fv_token";

export const FREE_LIMITS = {
  maxEntries: 20,
  analyticsDays: 7,
};

export const PREMIUM = {
  priceUsdMonthly: Number(process.env.PREMIUM_PRICE_USD_MONTHLY ?? "5"),
};

