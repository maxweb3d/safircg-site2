// Mock version since Firebase setup failed
export const db = {} as any;
export const auth = {
  currentUser: null,
  onAuthStateChanged: () => {},
  signInWithPopup: async () => {},
  signOut: async () => {},
} as any;
