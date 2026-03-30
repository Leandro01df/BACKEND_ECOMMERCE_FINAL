import UserDAO from "../dao/mongo/user.dao.js";

const dao = new UserDAO();

export default class UserRepository {
  getByEmail(email) {
    return dao.getByEmail(email);
  }

  create(data) {
    return dao.create(data);
  }
}