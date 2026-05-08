"use client";

export default function ForgotPasswordPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Forgot Password</h1>
            <form className="flex flex-col gap-3">
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="border p-2 rounded"
                />
                <button className="bg-purple-600 text-white py-2 rounded hover:bg-purple-700">
                    Reset Password
                </button>
            </form>
        </div>
    );
}
