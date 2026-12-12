export const validateLogin = ({ email, password }) => {
  const identifier = email ? email.trim() : "";
  if (!identifier) {
    return "Work email or username is required.";
  }

  if (identifier.includes("@")) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(identifier)) {
      return "Please enter a valid email address.";
    }
  } else if (identifier.length < 2) {
    return "Please enter a valid username.";
  }

  if (!password) {
    return "Password is required.";
  }

  return null;
};