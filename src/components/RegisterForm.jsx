import React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

// 1. Schema Validation
const formSchema = z.object({
  email: z.string().email({
    message: "Email không hợp lệ.",
  }),
  password: z.string().min(6, {
    message: "Mật khẩu phải có ít nhất 6 ký tự.",
  }),
  confirmPassword: z.string().min(6, {
    message: "Mật khẩu phải có ít nhất 6 ký tự.",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Mật khẩu không khớp.",
  path: ["confirmPassword"], // Gắn lỗi vào field confirmPassword
});

export function RegisterForm({ onSwitchToLogin }) {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  function onSubmit(values) {
    console.log("Register Values:", values)
    alert(`Đăng ký thành công: ${values.email}`)
    // Gọi API đăng ký ở đây...
  }

  return (
    <div className="w-full">
      {/* --- HEADER --- */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Đăng ký</h2>
        <p className="text-sm text-gray-500 mt-1">Đăng ký để kết nối với chúng tôi</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          
          {/* FIELD: EMAIL */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold flex">
                  Email <span className="text-red-500 ml-1">*</span>
                </FormLabel>
                <FormControl>
                  <Input placeholder="m@example.com" {...field} className="h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* FIELD: PASSWORD */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold flex">
                  Mật khẩu <span className="text-red-500 ml-1">*</span>
                </FormLabel>
                <FormControl>
                  <Input type="password" placeholder="*************" {...field} className="h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* FIELD: CONFIRM PASSWORD */}
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold flex">
                  Nhập lại mật khẩu <span className="text-red-500 ml-1">*</span>
                </FormLabel>
                <FormControl>
                  <Input type="password" placeholder="*************" {...field} className="h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* NÚT SUBMIT */}
          <Button type="submit" className="w-full h-11 bg-gray-900 hover:bg-black text-white font-medium text-base mt-2">
            Đăng ký
          </Button>
        </form>
      </Form>

      {/* --- FOOTER --- */}
      <div className="text-center mt-6 text-sm text-gray-600">
        Bạn đã có tài khoản?{" "}
        {/* Nút chuyển đổi sang Login */}
        <button 
          type="button"
          onClick={onSwitchToLogin} 
          className="font-semibold text-black hover:text-gray-700 hover:underline"
        >
          Đăng nhập
        </button>
      </div>
    </div>
  )
}