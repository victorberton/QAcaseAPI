class UsersService {

  getUsers() {
    return cy.request('GET', '/users')
  }

  getUserById(id) {
    return cy.request('GET', `/users/${id}`)
  }

  createUser(body) {
    return cy.request('POST', '/users', body)
  }

  updateUser(id, body) {
    return cy.request('PUT', `/users/${id}`, body)
  }

  deleteUser(id) {
    return cy.request('DELETE', `/users/${id}`)
  }
}

export default new UsersService()