export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: string;
  deviceTrusted: boolean;
  deviceName: string;
  deviceOS: string;
  location: string;
  trustScore: number;
  avatar: string;
  mfaEnabled: boolean;
  lastLogin: string;
}

export const USERS: User[] = [
  {
    id: "u1", name: "Admin User", email: "admin@ztna.dev", password: "admin123", role: "Admin",
    deviceTrusted: true, deviceName: "MacBook Pro", deviceOS: "macOS",
    location: "New York, US", trustScore: 96, avatar: "AU", mfaEnabled: true, lastLogin: new Date().toISOString()
  },
  {
    id: "u2", name: "Employee User", email: "employee@ztna.dev", password: "emp123", role: "Employee",
    deviceTrusted: true, deviceName: "Thinkpad", deviceOS: "Windows",
    location: "London, UK", trustScore: 74, avatar: "EU", mfaEnabled: true, lastLogin: new Date().toISOString()
  },
  {
    id: "u3", name: "Guest User", email: "guest@ztna.dev", password: "guest123", role: "Guest",
    deviceTrusted: false, deviceName: "Unknown Mobile", deviceOS: "iOS",
    location: "Unknown", trustScore: 31, avatar: "GU", mfaEnabled: false, lastLogin: new Date().toISOString()
  }
];

export const ZONES = [
  {
    id: "z1", name: "HR System", icon: "Users", description: "Employee records and payroll",
    allowedRoles: ["Admin", "Employee"], sensitivity: "High", dataClassification: "Internal",
    resources: ["Payroll DB", "Employee Profiles", "Leave Management"]
  },
  {
    id: "z2", name: "Finance System", icon: "DollarSign", description: "Financial reporting and approvals",
    allowedRoles: ["Admin"], sensitivity: "Critical", dataClassification: "Confidential",
    resources: ["Q1 Earnings", "Budget Approvals", "Corporate Accounts"]
  },
  {
    id: "z3", name: "Engineering Dashboard", icon: "Code", description: "Source code and deployment tools",
    allowedRoles: ["Admin", "Employee"], sensitivity: "High", dataClassification: "Internal",
    resources: ["GitLab Repos", "AWS Console", "Deploy Pipelines"]
  }
];

export const ACCESS_LOGS = [
  { id: "log1", timestamp: new Date(Date.now() - 3600000).toISOString(), user: "Admin User", role: "Admin", zone: "Finance System", action: "READ", result: "ALLOWED", ip: "192.168.1.10", device: "MacBook Pro", reason: "Policy matched" },
  { id: "log2", timestamp: new Date(Date.now() - 7200000).toISOString(), user: "Employee User", role: "Employee", zone: "HR System", action: "WRITE", result: "ALLOWED", ip: "10.0.0.5", device: "Thinkpad", reason: "Policy matched" },
  { id: "log3", timestamp: new Date(Date.now() - 10800000).toISOString(), user: "Guest User", role: "Guest", zone: "Finance System", action: "READ", result: "DENIED", ip: "203.0.113.45", device: "Unknown Mobile", reason: "Role not authorized" },
  { id: "log4", timestamp: new Date(Date.now() - 14400000).toISOString(), user: "Guest User", role: "Guest", zone: "HR System", action: "LOGIN", result: "DENIED", ip: "203.0.113.45", device: "Unknown Mobile", reason: "MFA not enabled" },
  { id: "log5", timestamp: new Date(Date.now() - 18000000).toISOString(), user: "Admin User", role: "Admin", zone: "Engineering Dashboard", action: "DELETE", result: "ALLOWED", ip: "192.168.1.10", device: "MacBook Pro", reason: "Policy matched" }
];

export const SECURITY_ALERTS = [
  { id: "alt1", type: "Login Attempt", severity: "high", message: "Suspicious login from unknown location", timestamp: new Date(Date.now() - 1200000).toISOString(), user: "Guest User" },
  { id: "alt2", type: "Device Trust", severity: "medium", message: "Untrusted device attempt logged", timestamp: new Date(Date.now() - 4800000).toISOString(), user: "Employee User" },
  { id: "alt3", type: "Authentication", severity: "critical", message: "Multiple failed OTP attempts", timestamp: new Date(Date.now() - 86400000).toISOString(), user: "Admin User" },
  { id: "alt4", type: "Access Setup", severity: "medium", message: "Guest trying to access Finance", timestamp: new Date().toISOString(), user: "Guest User" }
];

export const CHART_DATA = [
  { day: "Mon", allowed: 45, denied: 12 },
  { day: "Tue", allowed: 52, denied: 8 },
  { day: "Wed", allowed: 38, denied: 15 },
  { day: "Thu", allowed: 65, denied: 5 },
  { day: "Fri", allowed: 48, denied: 10 },
  { day: "Sat", allowed: 12, denied: 24 },
  { day: "Sun", allowed: 8, denied: 18 }
];

export const VALID_OTP = "847293";
