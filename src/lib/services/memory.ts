import type { SessionState } from './types';

const sessions = new Map<string, SessionState>();

export function createSession(state: SessionState): void {
  sessions.set(state.sessionId, state);
}

export function getSession(sessionId: string): SessionState | undefined {
  return sessions.get(sessionId);
}

export function updateSession(sessionId: string, updater: (state: SessionState) => void): SessionState | undefined {
  const state = sessions.get(sessionId);
  if (!state) return undefined;
  updater(state);
  return state;
}

export function deleteSession(sessionId: string): boolean {
  return sessions.delete(sessionId);
}

export function hasSession(sessionId: string): boolean {
  return sessions.has(sessionId);
}

export function getAllSessions(): SessionState[] {
  return [...sessions.values()];
}
