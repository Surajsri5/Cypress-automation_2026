import{selector} from "../../../support/selector"
describe('add to cart test',()=>{
    beforeEach(() => {
        cy.session('user-session',()=>{
            cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
             const username= Cypress.env("username")
        const password= Cypress.env("password")
        cy.login(username,password)
        })
         cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
        //cy.login('Suraj_7467','admin123')
  })
  afterEach(() => {
    cy.log('add to cart Test completed')
  })
  //individualtestcase-it
    it.skip('product,fish,add to cart',()=>{

//cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()

cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()//selectfish
//select productID
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()
// cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[3]/td[1]/a').click()
// cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[4]/td[1]/a').click()
// cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[5]/td[1]/a').click()

//clickitemfish

cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()
// cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[3]/td[1]/a').click()

//selectangelfish
cy.xpath('selector.fish').click()

//addtocartfishlargeangellfish
cy.xpath('selector.largeanglefish').click()

//addtocartsmallangelfish
cy.xpath('selector.smallanglefish').click()

//addtocarttoothlesstiger shark
cy.xpath('selector.toothlesstiger').click()

//productname visible
cy.contains('Large Angelfish',).should('be.visible')

//verifycart
cy.contains('Shopping Cart').should('be.visible')
//entryqty
cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[2]/td[5]/input').clear().type('5')
//proceed to checkout
cy.xpath('/html/body/div[2]/div[2]/div[1]/a').click()

    })

    it.skip('product dog',()=>{
         cy.wait(5000)

        //selectdog
        cy.xpath('/html/body/div[1]/div[4]/a[2]/img').click()
        //listeddogitemsonpage
        cy.get('body').within(() => {
  cy.contains('Bulldog').should('be.visible');
  cy.contains('Poodle').should('be.visible');
  cy.contains('Dalmation').should('be.visible');
  cy.contains('Golden Retriever ').should('be.visible');
  cy.contains('Labrador Retriever ').should('be.visible');
  cy.contains('Chihuahua').should('be.visible');
   });
   //clickonproductidbulldog
   cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()
   //displaybulldogitemonpage
   cy.get('body').within(()=>{
    cy.contains('Male Adult Bulldog').should('be.visible')
    cy.contains('Female Puppy Bulldog').should('be.visible')
    //clickitemidforaddtocart
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()
    //productidvisible
    cy.xpath('/html/body/div[2]/div[2]')
    //addtocart
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[7]/td/a').click()
    //displayitems added to cart
    // cy.get('body').within(()=>{
        // cy.contains('Large Angelfish').should('be.visible')
        // cy.contains('Small Angelfish').should('be.visible')
        // cy.contains('Male Adult Bulldog').should('be.visible')
    })
})


//reptilesblock
it.skip('Reptiles',()=>{
     cy.wait(5000)

    cy.xpath('/html/body/div[1]/div[4]/a[3]/img').click()// click on reptiles
    //display reptiles items
    cy.get('body').within(()=>{
cy.contains('Rattlesnake').should('be.visible');
  cy.contains('Iguana').should('be.visible');
  
    })
    //click on product id
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()
   //
        //displayreptiles item
cy.get('body').within(()=>{
cy.contains('Venomless Rattlesnake').should('be.visible');
  cy.contains(' Rattleless Rattlesnake').should('be.visible');
})

    
    //click on product to buy
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[7]/td/a').click()
    //add 5 item in cart
    //cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[3]/td[5]/input').clear().type('5')
    //updatecart
    //cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[4]/td[1]/input').click()
    //checkoutfromcart
    cy.xpath('/html/body/div[2]/div[2]/div[1]/a').click()

})

it('cats',()=>{
//cickoncat-item
cy.xpath('/html/body/div[1]/div[4]/a[4]/img').click()
cy.get('body').within(()=>{
cy.contains('Manx').should('be.visible');
  cy.contains('Persian').should('be.visible');
  
    })//closebodyget

    //clickonpriductid
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()
    //clickonaddtocart
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[5]/a').click()
    //qtyadd
    cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[2]/td[5]/input').clear().type('6')//shownerror
    //updatecartclick
   // cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[5]/td[1]/input').click()errorshown
    //checkout
    cy.xpath('/html/body/div[2]/div[2]/div[1]/a').click()


})
it('Birds',()=>{
     cy.wait(2000)

//cickoncat-item
cy.xpath('/html/body/div[1]/div[4]/a[5]/img').click()
cy.get('body').within(()=>{
cy.contains('Amazon Parrot').should('be.visible');
  cy.contains('Finch').should('be.visible');
  
    })//closebodyget

    //clickonpriductid
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()
    //bird-amazonparrot -add
     cy.wait(2000)
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[5]/a').click()
    //finch-bird-add
    cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[3]/td[1]/a').click()
    //qtyadd
    cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[2]/td[5]/input').clear().type('6')
    //updatecartclick
   // cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[5]/td[1]/input').click()errorshown
    //checkout
     cy.wait(5000)
    //cy.xpath('/html/body/div[2]/div[2]/div[1]/a').click()


})
//removefromcart
// it('removefromcart',()=>{
//     cy.xpath('/html/body/div[1]/div[2]/div/a[1]/img').click()
//     cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[2]/td[8]/a').click()
// })

   })//describe-end
    

//note--





