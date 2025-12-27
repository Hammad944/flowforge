export interface ApiHealth {
    status: string;
    service:string;
    date: Date
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "user";
  password?:string
}

export interface AuthPayload {
  token: string;
  user: User;
}

export interface Project {
  id: string;
  name: string;
  ownerId: string; // user.id
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  completed: boolean;
}
