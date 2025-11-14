const users = ["user1", "user2"];
function signup(username) {
  if (users.includes(username)) {
    return "User Already Registered, Please Login";
  } else {
    users.push(username);
    return "Signup Successful, Please Login";
  }
}
const users = [{ username: "user1", password: "emp@123" }, { username: "user2", password: "emp@123" }];
function login(username, password) {
  const user = users.find(u => u.username === username);
  if (!user) {
    return "User Not Found, Please Signup";
  } else if (user.password !== "emp@123") {
    return "Wrong Password";
  } else {
    return "Login Successful";
  }
}

