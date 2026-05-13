// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

import { selectors } from "./selector";
Cypress.Commands.add('login', (username,password) => {
cy.xpath('/html/body/div[1]/div[2]/div/a[2]').click()
    cy.xpath('/html/body/div[2]/div/form/p[2]/input[1]').clear().type(username)
    cy.wait(2000)
    cy.xpath('/html/body/div[2]/div/form/p[2]/input[2]').clear().type(password)
    cy.wait(2000)
    cy.xpath('/html/body/div[2]/div/form/input').click()
    cy.wait(2000)
  

})