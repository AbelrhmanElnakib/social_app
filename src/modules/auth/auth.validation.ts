// zod
import z from "zod";
import { SYS_GENDER } from "../../common";
import { generalFields } from "../../common/constant";
export const signupSchema = z.object({
  email: generalFields.email,
  gender: generalFields.gender,
  password: generalFields.password,
  phoneNumber: generalFields.phoneNumber,
  userName: generalFields.userName,
});

// export const loginSchema =
// export const forgetPasswordSchema =
