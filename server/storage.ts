import { type User, type InsertUser, type Newsletter, type InsertNewsletter } from "@shared/schema";
import bcrypt from "bcrypt";

// For development, we'll use in-memory storage
// In production, you would use the database
const users: User[] = [];
const newsletters: Newsletter[] = [];

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  verifyPassword(password: string, hashedPassword: string): Promise<boolean>;
  subscribeNewsletter(email: string): Promise<Newsletter>;
  isEmailSubscribed(email: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    return users.find(user => user.id === id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return users.find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // Hash the password before storing
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(insertUser.password, saltRounds);
    
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      ...insertUser,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    users.push(user);
    return user;
  }

  async verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  async subscribeNewsletter(email: string): Promise<Newsletter> {
    const existingIndex = newsletters.findIndex(n => n.email === email);
    
    if (existingIndex >= 0) {
      newsletters[existingIndex].isActive = 1;
      return newsletters[existingIndex];
    }
    
    const newsletter: Newsletter = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      isActive: 1,
      createdAt: new Date().toISOString(),
    };
    
    newsletters.push(newsletter);
    return newsletter;
  }

  async isEmailSubscribed(email: string): Promise<boolean> {
    const newsletter = newsletters.find(n => n.email === email);
    return newsletter ? newsletter.isActive === 1 : false;
  }
}

export const storage = new DatabaseStorage();
