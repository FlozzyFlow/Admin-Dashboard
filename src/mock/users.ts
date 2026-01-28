import {type User } from "../shared/types/user";

export const users: User[] = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex@mail.com",
    role: "admin",
    status: "active",
  },
  {
    id: "2",
    name: "Maria Smith",
    email: "maria@mail.com",
    role: "student",
    status: "active",
  },
  {
    id: "3",
    name: "John Doe",
    email: "john@mail.com",
    role: "student",
    status: "blocked",
  },
];
