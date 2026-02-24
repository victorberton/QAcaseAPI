import Ajv from "ajv"
import addFormats from "ajv-formats"
import schema from "../fixtures/schemas/userSchema.json"
import usersService from '../support/api/usersService'

const ajv = new Ajv({ allErrors: true, strict: false })
addFormats(ajv)

    describe('GET /users', () => {

      it('Deve validar todos os usuários contra o schema', () => {

        usersService.getUsers().then((response) => {
          expect(response.status).to.eq(200)
          expect(response.body).to.be.an('array')

            response.body.forEach(user => {
                const valid = ajv.validate(schema, user)
                expect(valid, JSON.stringify(ajv.errors)).to.be.true
            })
          //cy.log(JSON.stringify(response.body))
        })
      })

    })

  describe('POST /users', () => {
    it('POST - Deve criar usuário', () => {

      cy.fixture('userPayload').then((payload) => {

        usersService.createUser(payload).then((response) => {

          expect(response.status).to.eq(201)
          expect(response.body).to.have.property('id')
          expect(response.body.name).to.eq(payload.name)
          cy.log(JSON.stringify(response.body))
        })
      })
    })
  })

  describe('PUT /users', () => {
    it('PUT - Deve atualizar usuário', () => {

      usersService.updateUser(1, { name: "Atualizado" })
        .then((response) => {
        
          cy.log(JSON.stringify(response.body))
          expect(response.status).to.eq(200)
          expect(response.body.name).to.eq("Atualizado")
          expect(response.body.id).to.eq(1)
        })
    })
  })

  describe('PUT /users', () => {
    it('DELETE - Deve remover usuário', () => {

      usersService.deleteUser(1)
        .then((response) => {
          expect(response.status).to.eq(200)  
        })
    })
  })