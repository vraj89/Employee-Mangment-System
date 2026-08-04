const TOKEN_KEY = 'employeeToken';
const USER_KEY = 'employeeUser';

// Keeps browser persistence details out of UI components.
export const sessionStorage = {
  getToken: () => localStorage.getItem(TOKEN_KEY) || '',
  getUser: () => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
    } catch {
      return null;
    }
  },
  save: ({ token, user }) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};
