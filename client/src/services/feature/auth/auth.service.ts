import { requestAdapter } from "@/services/client";

export class AuthService {
    public static isAuthenticated(): boolean {
        const token = localStorage.getItem('authToken');
        return !!token;
    }

    static async login(email: string, password: string) {
        try {
            const res = await requestAdapter.post<{ token: string, name: string }>(
                "auth/login",
                { email, password }
            );
            localStorage.setItem('authToken', res.token);
            return res;
        } catch (error) {
            throw error;
        }
    }

    static async register(email: string, password: string, name: string) {
        try {
            const res = await requestAdapter.post<{message: string}>(
                "auth/register",
                { email, password, name }
            );
            return res;
        } catch (error) {
            throw error;
        }
    }
}