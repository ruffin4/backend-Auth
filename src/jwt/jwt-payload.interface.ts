export interface JwtPayload {
  sub: number; // L'identifiant de l'utilisateur (user_id)
  username: string;
  role_id: number[]; // Ou string[] si tu utilises des noms de rôles
}