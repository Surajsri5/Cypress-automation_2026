// const{describe}=require("mocha");
import{selectors} from "../../support/selector"
describe('my first test suite', ()=>{ //
    
    // it block
//    it('My first Test Case', ()=>{  
//     cy.visit('https://petstore.octoperf.com/actions/Catalog.action');
//    })
//    it('My first Test Case', ()=>{  
//     // cy.visit('https://petstore.octoperf.com/actions/Catalog.action');
//     // cy.get('#SearchContent > form > input[type=submit]:nth-child(2)').should ('have.value','Search')//search
//     // cy.log("the automation has successfully gone to jpetstore")
//     // cy.get('#MenuContent > a:nth-child(3)').should ('have.text','Search')//sign-in


//    })
    // cy.get('#loginBtn').should('exist')//check element exist
    // cy.get('#loginBtn').should('be.visible')// check visibility
    // it('My first Test Case', ()=>{  
    // cy.visit('https://petstore.octoperf.com/actions/Catalog.action');
    // cy.xpath("/html/body/div[1]/div[2]/div/a[2]").click()
    // cy.xpath("/html/body/div[2]/div/a").click()
   
//const username = `Suraj_${Date.now()}`// it display with random number unlimited

const username = `Suraj_${Math.floor(1000 + Math.random() * 9000)}`// it display random number only 4 digit in username
const email=`suraj_${Date.now()}@gmail.com`
 beforeEach(() => {
         //cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
         const baseurl=Cypress.env("baseurl")
         cy.log(baseurl);
  
         cy.visit(baseurl)
  })
  afterEach(() => {
    cy.log('Test successful')
  })
it('user registration', ()=>{  
   
    cy.xpath(selectors.login).click
     cy.xpath("selector.signin").click();
     //fill user info
     cy.xpath('selector.username').type(username)
    //  cy.xpath('/html/body/div[2]/div/form/table[1]/tbody/tr[1]/td[2]/input').clear()//clear
     cy.xpath('/html/body/div[2]/div/form/table[1]/tbody/tr[2]/td[2]/input').type("password").clear();
     
     //User Account information
    
     cy.xpath('selector.username').clear().type(username)
     cy.xpath('selector.lastname').clear().type('shrestha')
     cy.xpath('selector.email').clear().type(email)
     cy.xpath('selector.phoneno').clear().type('9841627345')
     cy.xpath('selector.city').clear().type ('Kathmandu')
   cy.xpath('selector.address').type('kathmandu')
     cy.xpath('selector.state').clear().type ('bagmati')
     cy.xpath('selector.zip').clear().type('44600')
     cy.xpath('selector.country').clear().type('Nepal')
     //profile info
    //  cy.get('[name="account.languagePreference"]').select('japanese')
    //  cy.get('[name="account.favouriteCategoryId"]').select('reptiles')
    //  cy.xpath('/html/body/div[2]/div/form/table[3]/tbody/tr[1]/td[2]/select').click()

     cy.get('[name="account.languagePreference"]').select('english')

cy.get('[name="account.favouriteCategoryId"]').select('FISH')
cy.xpath('/html/body/div[2]/div/form/table[3]/tbody/tr[3]/td[2]/input').check()
cy.xpath('/html/body/div[2]/div/form/table[3]/tbody/tr[4]/td[2]/input').check()
     //submit the form
     
     cy.xpath('/html/body/div[2]/div/form/input').click()
    //  cy.xpath('/html/body/div[2]/div/form/table[1]/tbody/tr[1]/td[2]/input').type(username)
   
   })
   
})
 
   
