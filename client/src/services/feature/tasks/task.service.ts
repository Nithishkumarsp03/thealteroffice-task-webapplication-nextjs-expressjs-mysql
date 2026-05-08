import { requestAdapter } from "@/services/client";

export class TaskService {
    static async createTask(listId: string, title: string, description: string) {
        try {
            const res = await requestAdapter.post<any>("tasks/createtask", { listId, title, description });
            return res;
        } catch (error) {
            throw error;
        }
    }

    static async completeTask(taskId: string) {
        try {
            const res = await requestAdapter.put(`tasks/completetask/${taskId}`, {});
            return res;
        } catch (error) {
            throw error;
        }
    }

    static async getTasks() {
        try {
            const res = await requestAdapter.get<any>("tasks");
            return res;
        } catch (error) {
            throw error;
        }
    }

    static async deleteTask(taskId: string) {
        try {
            const res = await requestAdapter.delete(`tasks/deletetask/${taskId}`);
            return res;
        } catch (error) {
            throw error;
        }
    }
}