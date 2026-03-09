export function sanitizeUser(user) {
  return {
    id: user.id,
    email: user.email,
    role: user.role
  };
}
