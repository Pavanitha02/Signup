const users = ["user1", "user2"];
function signup(username) {
  if (users.includes(username)) {
    return "User Already Registered, Please Login";
  } else {
    users.push(username);
    return "Signup Successful, Please Login";
  }
}
