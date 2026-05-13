// const{describe}=require("mocha");

describe('Invalid User Registration', ()=>{ //
    // it block
  it('Invalid registraton', ()=>{  
   cy.visit('https://petstore.octoperf.com/actions/Catalog.action');
    cy.xpath("/html/body/div[1]/div[2]/div/a[2]").click()
    cy.xpath("/html/body/div[2]/div/a").click()
   // test for invalid registration
   cy.xpath('/html/body/div[2]/div/form/table[1]/tbody/tr[1]/td[2]/input').type('username')
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[2]/td[2]/input').clear().type('shrestha')
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[3]/td[2]/input').clear().type('mail".com@')
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[4]/td[2]/input').clear().type('9945854747')
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[5]/td[2]/input').clear().type ('234#$$$')
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[7]/td[2]/input').clear().type('4545435')
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[8]/td[2]/input').clear().type ('bagmati')
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[9]/td[2]/input').clear().type('44600')
     cy.xpath('/html/body/div[2]/div/form/table[2]/tbody/tr[10]/td[2]/input').clear().type('uio')
     cy.get('[name="account.languagePreference"]').select('english')

cy.get('[name="account.favouriteCategoryId"]').select('FISH')
cy.xpath('/html/body/div[2]/div/form/table[3]/tbody/tr[3]/td[2]/input').check()
cy.xpath('/html/body/div[2]/div/form/table[3]/tbody/tr[4]/td[2]/input').check()
     //submit the form
     
     cy.xpath('/html/body/div[2]/div/form/input').click()
   

   })
//    it('My first Test Case', ()=>{  
//     // cy.visit('https://petstore.octoperf.com/actions/Catalog.action');
//     // cy.get('#SearchContent > form > input[type=submit]:nth-child(2)').should ('have.value','Search')//search
//     // cy.log("the automation has successfully gone to jpetstore")
//     // cy.get('#MenuContent > a:nth-child(3)').should ('have.text','Search')//sign-in


 })
 