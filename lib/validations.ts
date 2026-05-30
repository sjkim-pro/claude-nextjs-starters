import { z } from "zod"

export const emailSchema = z
  .string()
  .min(1, "이메일을 입력해주세요.")
  .email("올바른 이메일 형식이 아닙니다.")

export const passwordSchema = z
  .string()
  .min(8, "비밀번호는 최소 8자 이상이어야 합니다.")
  .regex(/[A-Z]/, "대문자를 하나 이상 포함해야 합니다.")
  .regex(/[0-9]/, "숫자를 하나 이상 포함해야 합니다.")

export const nameSchema = z
  .string()
  .min(2, "이름은 최소 2자 이상이어야 합니다.")
  .max(50, "이름은 50자를 초과할 수 없습니다.")

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "비밀번호를 입력해주세요."),
})

export const registerSchema = z
  .object({
    name: nameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "비밀번호 확인을 입력해주세요."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다.",
    path: ["confirmPassword"],
  })

export const contactSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  subject: z.string().min(1, "제목을 입력해주세요.").max(100, "제목은 100자를 초과할 수 없습니다."),
  message: z.string().min(10, "메시지는 최소 10자 이상이어야 합니다.").max(1000, "메시지는 1000자를 초과할 수 없습니다."),
})

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>
export type ContactFormValues = z.infer<typeof contactSchema>
