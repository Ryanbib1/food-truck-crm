// Frontend RPC Auth
import { useRouter } from 'next/navigation';

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('frontend_token');
}

export function setToken(token: string): void {
  localStorage.setItem('frontend_token', token);
}

export function clearToken(): void {
  localStorage.removeItem('frontend_token');
}

export function handleUnauthorized(): void {
  clearToken();
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
}
