describe('logintest',()=>{
const username = `suraj_${Math.floor(1000 + Math.random() * 9000)}`// it display random number only 4 digit in username
const email=`suraj_${Date.now()}@gmail.com`
beforeEach(() => {
         //cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
         const baseurl=Cypress.env("baseurl")
         cy.log(baseurl);
  
         cy.visit(baseurl)
         
  })
  afterEach(() => {
    cy.log('login test successful')
  })
// valid login 
it('validlogin',()=>{

    //cy.visit('https://petstore.octoperf.com/actions/Catalog.action')//pagevisit 


    //sign in
    cy.xpath('/html/body/div[1]/div[2]/div/a[2]').click()
    cy.xpath('/html/body/div[2]/div/form/p[2]/input[1]').clear().type('suraj')
    cy.xpath('/html/body/div[2]/div/form/p[2]/input[2]').clear().type('admin123')
    cy.xpath('/html/body/div[2]/div/form/input').click()
})
//registration
it.skip('registration_success',()=>{
    cy.xpath("/html/body/div[2]/div/a").click()
     cy.xpath('selector.username').clear().type(username)
     cy.xpath('selector.lastname').clear().type('shrestha')
     cy.xpath('selector.email').clear().type(email)
     cy.xpath('selector.phoneno').clear().type('9841627345')
     cy.xpath('selector.city').clear().type ('Kathmandu')
     cy.xpath('selector.address').type('kathmandu')
      cy.xpath('selector.state').clear().type ('bagmati')
     cy.xpath('selector.zip').clear().type('44600')
     cy.xpath('selector.country').clear().type('Nepal')

})
//invalid login cases
// it('invalidlogin',()=>{
//     cy.wait(3000)
// // invalid login
// cy.visit('https://petstore.octoperf.com/actions/Catalog.action')//pagevisit
//     //sign in
//     cy.xpath('/html/body/div[1]/div[2]/div/a[2]').click()
//     cy.xpath('/html/body/div[2]/div/form/p[2]/input[1]').type('abce')
//     cy.xpath('/html/body/div[2]/div/form/p[2]/input[2]').type('ppppp')
//     cy.xpath('/html/body/div[2]/div/form/input').click()


// })


})