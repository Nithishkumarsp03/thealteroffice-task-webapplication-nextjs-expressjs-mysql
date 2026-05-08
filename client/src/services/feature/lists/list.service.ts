import { requestAdapter } from "@/services/client";

export class ListService {
    static async getLists() {
        try {
            const res = await requestAdapter.get<any>("lists");
            return res;
        } catch (error) {
            throw error;
        }
    }

    static async createList(title: string, description: string) {
        try {
            const res = await requestAdapter.post<any>("lists/createlist", { title, description });
            return res;
        } catch (error) {
            throw error;
        }
    }

    static async shareList(listId: string) {
        try {
            const res = await requestAdapter.put(`lists/sharelist/${listId}`, {});
            return res;
        } catch (error) {
            throw error;
        }
    }

    static async renameList(listId: string, newTitle: string) {
        try {
            const res = await requestAdapter.put(`lists/renamelist/${listId}`, {newtitle: newTitle});
            return res;
        } catch (error) {
            throw error;
        }
    }
}