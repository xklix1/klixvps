import { z } from 'zod';
import { OS_TEMPLATES, PAYMENT_METHODS, RECEIPT_ALLOWED_TYPES, RECEIPT_MAX_SIZE } from './constants';

export const loginSchema = z.object({
  email: z.string().email({ message: 'بريد إلكتروني غير صالح' }),
  password: z.string().min(8, { message: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' }),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    full_name: z
      .string()
      .min(2, { message: 'الاسم الكامل يجب أن يكون حرفين على الأقل' })
      .max(100, { message: 'الاسم الكامل طويل جداً' })
      .regex(/^[\p{L}\p{M}\s\-'.]+$/u, { message: 'الاسم يحتوي على حروف غير مسموحة' }),
    email: z.string().email({ message: 'بريد إلكتروني غير صالح' }),
    password: z
      .string()
      .min(8, { message: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' })
      .max(128, { message: 'كلمة المرور طويلة جداً' })
      .regex(/[A-Z]/, { message: 'يجب أن تحتوي على حرف كبير واحد على الأقل' })
      .regex(/[a-z]/, { message: 'يجب أن تحتوي على حرف صغير واحد على الأقل' })
      .regex(/[0-9]/, { message: 'يجب أن تحتوي على رقم واحد على الأقل' }),
    confirmPassword: z.string(),
    termsAccepted: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'كلمتا المرور غير متطابقتين',
    path: ['confirmPassword'],
  })
  .refine((data) => data.termsAccepted === true, {
    message: 'يجب الموافقة على الشروط والأحكام وسياسة الخصوصية',
    path: ['termsAccepted'],
  });

export type RegisterInput = z.infer<typeof registerSchema>;

export const checkoutSchema = z.object({
  planId: z.string().uuid({ message: 'معرف الباقة غير صالح' }),
  osTemplate: z.enum(OS_TEMPLATES, {
    message: 'يرجى اختيار نظام تشغيل صالح',
  }),
  hostname: z
    .string()
    .min(1, { message: 'اسم المضيف مطلوب' })
    .max(253, { message: 'اسم المضيف طويل جداً (الحد الأقصى 253 حرف)' })
    .regex(
      /^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?)*$/,
      { message: 'اسم المضيف غير صالح (RFC 1123)' }
    ),
  paymentMethod: z.enum(PAYMENT_METHODS.map((m) => m.value) as [string, ...string[]], {
    message: 'طريقة الدفع غير صالحة',
  }),
  receiptFile: z
    .instanceof(File, { message: 'ملف الإيصال مطلوب' })
    .refine(
      (file) => RECEIPT_ALLOWED_TYPES.includes(file.type as (typeof RECEIPT_ALLOWED_TYPES)[number]),
      { message: 'نوع الملف غير مدعوم. المسموح: JPEG, PNG, WebP' }
    )
    .refine((file) => file.size <= RECEIPT_MAX_SIZE, {
      message: 'حجم الملف يتجاوز الحد المسموح (' + RECEIPT_MAX_SIZE / 1024 / 1024 + ' ميجابايت)',
    }),
  termsAccepted: z.boolean(),
}).refine((data) => data.termsAccepted === true, {
  message: 'يجب الموافقة على الشروط والأحكام وسياسة الخصوصية والاسترجاع',
  path: ['termsAccepted'],
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const adminApproveSchema = z.object({
  orderId: z.string().uuid({ message: 'معرف الطلب غير صالح' }),
  action: z.enum(['approve', 'reject'], {
    message: 'إجراء غير صالح',
  }),
  ovhServiceName: z.string().optional(),
  adminNote: z.string().max(500, { message: 'الملاحظة طويلة جداً' }).optional(),
});

export type AdminApproveInput = z.infer<typeof adminApproveSchema>;

export const serverActionSchema = z.object({
  serverId: z.string().uuid({ message: 'معرف السيرفر غير صالح' }),
  action: z.enum(['start', 'stop', 'reboot', 'reinstall'], {
    message: 'إجراء غير صالح',
  }),
  templateId: z.number().int().positive().optional(),
});

export type ServerActionInput = z.infer<typeof serverActionSchema>;

export const reinstallSchema = z.object({
  serverId: z.string().uuid({ message: 'معرف السيرفر غير صالح' }),
  osTemplate: z.enum(OS_TEMPLATES, {
    message: 'يرجى اختيار نظام تشغيل صالح',
  }),
  confirm: z.literal(true, { message: 'يجب تأكيد العملية' }),
});

export type ReinstallInput = z.infer<typeof reinstallSchema>;

export const planCreateSchema = z.object({
  name: z.string().min(1).max(50),
  ovhPlanCode: z.string().min(1).max(100),
  vcpu: z.number().int().positive(),
  ramGb: z.number().int().positive(),
  storageGb: z.number().int().positive(),
  bandwidth: z.string().min(1).max(50),
  priceEgp: z.number().positive(),
  isActive: z.boolean().default(true),
});

export type PlanCreateInput = z.infer<typeof planCreateSchema>;

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(10),
});

export type PaginationInput = z.infer<typeof paginationSchema>;

export function validateSchema<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: Record<string, string> } {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }

  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join('.') || '_form';
    if (!errors[key]) {
      errors[key] = issue.message;
    }
  }

  return { success: false, errors };
}
