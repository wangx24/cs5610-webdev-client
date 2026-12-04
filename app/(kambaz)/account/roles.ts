// ADMIN is treated as faculty; every other role is treated as a student.
export const isFaculty = (user: { role?: string } | null | undefined) =>
  user?.role === "FACULTY" || user?.role === "ADMIN";
