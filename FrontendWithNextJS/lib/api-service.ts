// lib/api-service.ts - CRUD API Service
const API_BASE = "http://localhost:5015/api";

// Project CRUD operations
export const projectAPI = {
    getAll: async () => {
        const res = await fetch(`${API_BASE}/projects`);
        return res.json();
    },
    getById: async (id: number) => {
        const res = await fetch(`${API_BASE}/projects/${id}`);
        return res.json();
    },
    create: async (data: any) => {
        const res = await fetch(`${API_BASE}/projects`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return res.json();
    },
    update: async (id: number, data: any) => {
        const res = await fetch(`${API_BASE}/projects/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return res.json();
    },
    delete: async (id: number) => {
        const res = await fetch(`${API_BASE}/projects/${itemId}`, { method: 'DELETE' });
        return res.ok;
    }
};

// Task CRUD operations
export const taskAPI = {
    getAll: async () => {
        const res = await fetch(`${API_BASE}/tasks`);
        return res.json();
    },
    getByProject: async (projectId: number) => {
        const res = await fetch(`${API_BASE}/projects/${projectId}/tasks`);
        return res.json();
    },
    getById: async (id: number) => {
        const res = await fetch(`${API_BASE}/tasks/${id}`);
        return res.json();
    },
    create: async (data: any) => {
        const res = await fetch(`${API_BASE}/tasks`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return res.json();
    },
    update: async (id: number, data: any) => {
        const res = await fetch(`${API_BASE}/tasks/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return res.json();
    },
    delete: async (id: number) => {
        const res = await fetch(`${API_BASE}/tasks/${id}`, { method: 'DELETE' });
        return res.ok;
    }
};
