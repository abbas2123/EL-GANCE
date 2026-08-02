export interface StoredUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function useAuth(): { user: StoredUser | null; isAuthenticated: boolean } {
  const token = localStorage.getItem("accessToken");
  const raw = localStorage.getItem("user");

  if (!token || !raw) {
    return { user: null, isAuthenticated: false };
  }

  try {
    const user: StoredUser = JSON.parse(raw);
    return { user, isAuthenticated: true };
  } catch {
    return { user: null, isAuthenticated: false };
  }
}

/** Returns the user's initials (max 2 chars) for avatar display */
export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0]?.toUpperCase() ?? "")
    .slice(0, 2)
    .join("");
}
