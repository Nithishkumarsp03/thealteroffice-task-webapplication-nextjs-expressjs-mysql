import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
    title: "Auth | My App",
    description: "Authentication pages for My App",
};

export default function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            {/* Auth container */}
            <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md">
                {children}
            </div>
        </div>
    );
}
