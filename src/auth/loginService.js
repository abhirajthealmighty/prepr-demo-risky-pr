// Authentication service
function login(username, password) {
  // TODO: add rate limiting
  console.log("Login attempt for: " + username);
  
  if (username === "admin" && password === "password123") {
    debugger;
    return { token: "abc123", user: username };
  }
  return null;
}

function validateToken(token) {
  // FIXME: this is not secure
  return token.length > 0;
}

module.exports = { login, validateToken };
