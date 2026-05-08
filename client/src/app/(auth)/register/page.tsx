"use client";

import { ModalInput } from "@/components";
import { useState } from "react";

export default function RegisterPage() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    }
    const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    }
    const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!name.trim()) {
            alert("Name is required");
            return;
        }
        if (!email.trim()) {
            alert("Email is required");
            return;
        }
        if (!password.trim()) {
            alert("Password is required");
            return;
        }
    }
    return (
        <div className="p-1">
            <h1 className="text-2xl font-bold mb-4">Register</h1>
            <form className="flex flex-col gap-3" onSubmit={(e) => handleSubmit(e)}>
                <ModalInput
                    label="Name"
                    placeholder="Enter your name"
                    type="text"
                    value={name}
                    onChange={handleChangeName}
                    isRequired
                />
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
                    placeholder="Enter your password"
                    type="password"
                    value={password}
                    onChange={handleChangePassword}
                    isRequired
                />
                <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
                    Register
                </button>
            </form>
        </div>
    );
}
