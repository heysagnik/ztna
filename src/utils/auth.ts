import type { User } from '../data/mockData';

export function generateFakeJWT(user: User): string {
  const payload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    deviceTrusted: user.deviceTrusted,
    trustScore: user.trustScore,
    iat: Date.now(),
    exp: Date.now() + 3600000 // 1 hour
  };
  return `fakeJWT.${btoa(JSON.stringify(payload))}`;
}

export function decodeFakeJWT(token: string): any | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    return JSON.parse(atob(parts[1]));
  } catch (err) {
    return null;
  }
}

export function isTokenExpired(token: string): boolean {
  const decoded = decodeFakeJWT(token);
  if (!decoded || !decoded.exp) return true;
  return decoded.exp < Date.now();
}

export function checkAccess(userRole: string, zoneId: string, zones: any[]): { granted: boolean; reason: string } {
  const zone = zones.find(z => z.id === zoneId);
  if (!zone) return { granted: false, reason: "Zone not found" };
  
  if (zone.allowedRoles.includes(userRole)) {
    return { granted: true, reason: "Policy matched" };
  }
  return { granted: false, reason: `Role '${userRole}' not authorized` };
}

export function evaluateTrust(user: User): any {
  let riskLevel = "Critical";
  if (user.trustScore >= 96) riskLevel = "Low";
  else if (user.trustScore >= 70) riskLevel = "Medium";
  else if (user.trustScore >= 40) riskLevel = "High";

  return {
    identityVerified: true,
    deviceTrusted: user.deviceTrusted,
    locationSafe: user.location !== "Unknown",
    trustScore: user.trustScore,
    riskLevel
  };
}

export function addAccessLog(logs: any[], entry: any): any[] {
  return [{ ...entry, id: `log_${Date.now()}` }, ...logs];
}
