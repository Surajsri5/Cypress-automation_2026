import{selector} from "../../../support/selector"
describe('remove from cart',()=>{
    beforeEach(() => {//
        // cy.session('user-session',()=>{
        //     cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
        //      cy.login('Suraj_7467','admin123')
        // })
         //cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
         //---------------------------------
         //why.env 
         //# Put all environment/config values here.
            //Helps avoid hardcoding values directly in test scripts.
            //Easy to update later when project values change.
         const baseurl=Cypress.env("baseurl")//
         cy.log(baseurl);
  
         cy.visit(baseurl)

        const username= Cypress.env("username")
        const password= Cypress.env("password")
        cy.login(username,password)
        //
  })
  afterEach(() => {
    cy.log('remove from cart Test completed')
    

  })

  it('remove from Cart fishitem',()=>{
    //clickto fish
cy.xpath(selector.fish).click()

//selectangelfish
cy.xpath(selector.angelfish).click()


 //addtocart-largeangellfish
cy.xpath(selector.largeanglefish).click()

//addtocart-largeangelfish
cy.xpath(selector.addcartlargeanglefish).click()
//enteritem-largeangelfish
cy.xpath(selector.addqtylargeanglefish).clear().type(5)

   //click to cart
  cy.xpath(selector.clicktocart).click()
  
  //remove item from cart-adult female goldfish
  cy.xpath(selector.addqtylargeanglefish).click()

  //clickonremove
  cy.xpath(selector.removelargeanglefish).click()

   //click to cart
  cy.xpath(selector.clicktocart).click()

//   //remove item from cart - adult male goldfish
//   cy.xpath(selector.adultmalegoldfish).click()

//   //spotless koi remove from cart
//   cy.xpath(selector.spotlesskoi).click()

//   //spotted koi remove from cart
//   cy.xpath(selector.spottedkoi).click()

  //cy.contains('cart is empty').should('be.visible')

  
 })


})//Close-describe