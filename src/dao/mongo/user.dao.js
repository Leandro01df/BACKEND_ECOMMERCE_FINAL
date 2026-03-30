import User from "./models/user.model.js";

export default class UserDAO {
  getByEmail(email) {
    return User.findOne({ email });
  }

  create(data) {
    return User.create(data);
  }
}