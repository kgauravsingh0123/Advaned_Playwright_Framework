export const credentials = {
  standardUser: process.env.STANDARD_USER ?? "",
  password: process.env.PASSWORD ?? "",
  firstName:process.env.FIRSTNAME ?? "",
  lastName:process.env.LASTNAME ?? "",
  postalCode:process.env.POSTALCODE ?? ""
} as const;
