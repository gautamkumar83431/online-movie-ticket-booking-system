export function isValidEmail(email) {
    // Simple RFC-like check
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());
  }
  
  export function isStrongPassword(pw) {
    // Min 8 chars, at least 1 letter & 1 number; tweak as needed
    return /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-={}\[\]|\\:;"'<>,.?/~`]{8,}$/.test(pw);
  }
  