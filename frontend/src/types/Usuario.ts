export interface Usuario {
  username: string;
  role: string;
}

export interface LoginDTO {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}