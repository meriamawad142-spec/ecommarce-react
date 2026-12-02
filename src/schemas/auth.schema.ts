import * as zod from "zod";

export const myRegisterSchema = zod
  .object({
    name: zod
      .string()
      .min(1, "name is required")
      .min(3, "min length is 3 chars")
      .max(10, "max length is 10 chars"),

    email: zod
      .string()
      .min(1, "email is required")
      .email("invalid email"),

    phone: zod
      .string()
      .min(1, "phone is required")
      .regex(/^01[0125][0-9]{8}$/, "invalid phone number"),

    password: zod
      .string()
      .min(1, "password is required")
      .regex(
        /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
        `password must contain:
1 number (0-9)
1 uppercase letter
1 lowercase letter
1 special character
8-16 characters with no spaces`
      ),

    rePassword: zod
      .string()
      .min(1, "confirm password is required"),
  })
  .refine(
    (object) => object.password === object.rePassword,
    {
      error: "passwords do not match",
      path: ["rePassword"],
    }
  );
export type registerSchemaType=zod.infer<typeof myRegisterSchema>

export const myLoginSchema = zod
  .object({


    email: zod
      .string()
      .min(1, "email is required")
      .email("invalid email"),

 
    password: zod
      .string()
      .min(1, "password is required")
      .regex(
        /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
        `password must contain:
1 number (0-9)
1 uppercase letter
1 lowercase letter
1 special character
8-16 characters with no spaces`
      ),


  })
 
export type loginSchemaType=zod.infer<typeof myLoginSchema>