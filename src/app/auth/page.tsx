"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useRequest } from "ahooks";
import auth from "@/service/auth";
import { useRouter } from "next/navigation";

interface LoginForm {
  username: string;
  password: string;
}

export default function Page() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string>("");

  const fetchLogin = useRequest(auth.login, {
    manual: true,
    onSuccess: (res) => {
      if (res) {
        auth.saveToken(res.token);
        auth.setData(res.data);
        router.push("/dashboard");
      }
    },
    onError: (err) => {},
  });

  const onSubmit: SubmitHandler<LoginForm> = async (data) => {
    try {
      await fetchLogin.run({
        ...data,
      });
    } catch (error) {
      setErrorMessage("Invalid username or password");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-4">Login</h2>
        {errorMessage && (
          <p className="text-red-500 text-sm mb-3">{errorMessage}</p>
        )}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              type="text"
              {...register("username", { required: "Username is required" })}
              className="w-full mt-1 px-3 py-2 border rounded-lg"
            />
            {errors.username && (
              <p className="text-red-500 text-sm">{errors.username.message}</p>
            )}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              {...register("password", { required: "Password is required" })}
              className="w-full mt-1 px-3 py-2 border rounded-lg"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
