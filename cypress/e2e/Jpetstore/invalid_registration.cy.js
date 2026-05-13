// const{describe}=require("mocha");

describe('valid User Registration', ()=>{ 
    const username = `Suraj_${Math.floor(1000 + Math.random() * 9000)}`// it display random number only 4 digit in username
const email=`suraj_${Date.now()}@gmail.com`
beforeEach(() => {//beforeEach() is used to make sure every test starts fresh from the landing page.
         //cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
         const baseurl=Cypress.env("baseurl")//calling landing page from .env
         cy.log(baseurl);
         cy.visit(baseurl)
  })
  afterEach(() => {
    cy.log('invalid registration test completed')
  })
    // it block
  it('valid registraton', ()=>{  
   //cy.visit('https://petstore.octoperf.com/actions/Catalog.action');//pagevisit
    cy.xpath("/html/body/div[1]/div[2]/div/a[2]").click()//signinbtn
    cy.xpath("/html/body/div[2]/div/a").click()//registerbtn

   // test for invalid registration
   cy.xpath('/html/body/div[2]/div/form/table[1]/tbody/tr[1]/td[2]/input').type(username)//userid
   cy.xpath('/html/body/div[2]/div/form/table[1]/tbody/tr[2]/td[2]/input').clear().type('qq')//password
   cy.xpath('/html/body/div[2]/div/form/table[1]/tbody/tr[3]/td[2]/input').clear().type('3333')//repeatpassword
   cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[1]/td[2]/input').clear().type('qwer')//firstname
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[2]/td[2]/input').clear().type('rtyhh')//lastname
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[3]/td[2]/input').clear().type('rt@gmailcom')//email
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[4]/td[2]/input').clear().type('48755')//phone
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[5]/td[2]/input').clear().type ('000')//address1
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[6]/td[2]/input').clear().type('000')//address2
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[7]/td[2]/input').clear().type('hhhhh')//cityname
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[8]/td[2]/input').clear().type ('hhhh')//statename
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[9]/td[2]/input').clear().type('555')//zipcode
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[10]/td[2]/input').clear().type('uuu')//countryname

     //profileinformation
    cy.get('[name="account.languagePreference"]').select('english')

cy.get('[name="account.favouriteCategoryId"]').select('FISH')
cy.xpath('/html/body/div[2]/div/form/table[3]/tbody/tr[3]/td[2]/input').check()
cy.xpath('/html/body/div[2]/div/form/table[3]/tbody/tr[4]/td[2]/input').check()
     //submit the form
     
     cy.xpath('/html/body/div[2]/div/form/input').click()//saveinformation
   
// verify failure message
  cy.contains('Registration error').should('be.visible')
   })
//    it('My first Test Case', ()=>{  
//     // cy.visit('https://petstore.octoperf.com/actions/Catalog.action');
//     // cy.get('#SearchContent > form > input[type=submit]:nth-child(2)').should ('have.value','Search')//search
//     // cy.log("the automation has successfully gone to jpetstore")
//     // cy.get('#MenuContent > a:nth-child(3)').should ('have.text','Search')//sign-in


//invalidregistration

 })
 