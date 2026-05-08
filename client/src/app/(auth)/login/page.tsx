"use client";

import { ModalInput } from "@/components";
import { encryptData } from "@/lib/utils/crypto";
import { AuthService } from "@/services/feature/auth/auth.service";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    }
    const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    }
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!email.trim()) {
            alert("Email is required");
            return;
        }
        if (!password.trim()) {
            alert("Password is required");
            return;
        }
        try {
            const res = await AuthService.login(email, password);
            if (res && res.token) {
                localStorage.setItem('authToken', encryptData(res.token));
                router.push("/dashboard");
                return;
            }
            alert("Login failed. Please check your credentials and try again.");
        } catch (error) {
            alert("An error occurred during login. Please try again later.");
        }
    }
    return (
        <div className="">
            <h1 className="text-2xl font-bold mb-4">Login</h1>
            <form className="flex flex-col gap-3" onSubmit={(e) => handleSubmit(e)}>
                <ModalInput
                    label="Email"
                    placeholder="Enter your email"
                    type="email"
                    value={email}
                    onChange={handleChangeEmail}
                    isRequired
                />
                <ModalInput
                    label="Password"
                    placeholder="Enter your password here"
                    type="password"
                    value={password}
                    onChange={handleChangePassword}
                    isRequired
                />
                <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                    Login
                </button>
            </form>
            <div className="flex justify-between">
                <p className="text-blue-600 text-sm hover:underline cursor-pointer" onClick={() => router.push('forget-password')}>
                    Forgot password?
                </p>
                <p className="text-blue-600 text-sm hover:underline cursor-pointer" onClick={() => router.push('register')}>
                    register
                </p>

            </div>
        </div>
    );
}
