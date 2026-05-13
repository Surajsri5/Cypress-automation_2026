describe('valid/invalid credential  ',()=>{
//const username = `Suraj_${Math.floor(1000 + Math.random() * 9000)}`// it display random number only 4 digit in username
//const email=`suraj_${Date.now()}@gmail.com`
beforeEach(() => {
         //cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
         const baseurl=Cypress.env("baseurl")
         cy.log(baseurl);
  
         cy.visit(baseurl)
  })
  afterEach(() => {
    cy.log('test completed')
  })

  //Login_page
  it('valid login',()=>{
    cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
    cy.xpath('/html/body/div[1]/div[2]/div/a[2]').click()
    cy.xpath('/html/body/div[2]/div/form/p[2]/input[1]').clear().type('Legion')
    cy.xpath('/html/body/div[2]/div/form/p[2]/input[2]').clear().type('leo@123')
    cy.xpath('/html/body/div[2]/div/form/input').click()
    //cy.contains('Welcome').should('be.visible')


  })
  //verify user with empty value
  it('verify user with empty value',()=>{
    cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
    cy.xpath('/html/body/div[1]/div[2]/div/a[2]').click()//signon
    cy.xpath('/html/body/div[2]/div/form/input').click()//loginbtn
    // cy.contains('Invalid username or password. Signon failed.').should('be.visible');
    
})
//Verify user logins with empty username
it('Verify user logins with empty username', () => {
 cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
 cy.xpath('/html/body/div[1]/div[2]/div/a[2]').click()
 cy.xpath('/html/body/div[2]/div/form/p[2]/input[2]').clear().type('leo@123')
 cy.xpath('/html/body/div[2]/div/form/input').click() //loginbtn
})

//verify user with empty password
it('verify user with empty password',()=>{
    cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
 cy.xpath('/html/body/div[1]/div[2]/div/a[2]').click()
 cy.xpath('/html/body/div[2]/div/form/p[2]/input[1]').clear().type('Legion')
//  cy.contains('Invalid username or password.Signon failed.').should('be.visible');//shown error
})

//verify user with unregistered credentials
it('verify user with unregistered credentials',()=>{
    cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
    cy.xpath('/html/body/div[1]/div[2]/div/a[2]').click()//signon
     cy.xpath('/html/body/div[2]/div/form/p[2]/input[1]').clear().type('water')
    cy.xpath('/html/body/div[2]/div/form/p[2]/input[2]').clear().type('5432')
    cy.xpath('/html/body/div[2]/div/form/input').click()//loginbtn
    //cy.contains('Invalid username or password. Signon failed.').should('be.visible');

})
//validregistration

it('registration_success',()=>{
    cy.xpath('/html/body/div[1]/div[2]/div/a[2]').click()//click on sign in
   // cy.xpath("/html/body/div[2]/div/a").click()//cick on regiter to registration
     

})

})

