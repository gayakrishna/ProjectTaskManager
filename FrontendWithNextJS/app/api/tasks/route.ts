import { NextResponse } from 'next/server';
import { taskSchema } from '@/lib/types';

// Mock database
let tasks: any[] = [
  {
    id: '1',
    title: 'Design Homepage',
    description: 'Create responsive homepage design',
    status: 'in-progress',
    priority: 'high',
    dueDate: '2024-02-20',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'API Integration',
    description: 'Integrate backend APIs',
    status: 'pending',
    priority: 'medium',
    dueDate: '2024-02-25',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export async function GET() {
  return NextResponse.json(tasks);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedData = taskSchema.parse(body);
    
    const newTask = {
      id: (tasks.length + 1).toString(),
      ...validatedData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    tasks.push(newTask);
    return NextResponse.json(newTask, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid task data' }, { status: 400 });
  }
}
