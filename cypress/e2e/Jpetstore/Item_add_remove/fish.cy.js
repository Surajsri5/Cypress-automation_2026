describe('add to cart test',()=>{
    beforeEach(() => {//beforeEach() is used to make sure every test starts fresh from the landing page.
        // cy.session('user-session',()=>{
        //     cy.visit('https://petstore.octoperf.com/actions/Catalog.action')
        //      cy.login('Suraj_7467','admin123')
        // })
         //cy.visit('https://petstore.octoperf.com/actions/Catalog.action')

         const baseurl=Cypress.env("baseurl")//.envfile
         cy.log(baseurl);
  
         cy.visit(baseurl)
        const username= Cypress.env("username")
        const password= Cypress.env("password")
        cy.login(username,password)
  })
  afterEach(() => {
    cy.log('add to cart Test completed')
    
  })
  //individualtestcase-it
    it('product,fish,add to cart',()=>{
        

//cy.visit('https://petstore.octoperf.com/actions/Catalog.action')

cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()

cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()//selectfish

//select productID Angelfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()

//clickitemfish-largeangelfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()

//Add_to_Cart
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[7]/td/a').click()

//enterfishqty
cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[2]/td[5]/input').clear().type(5)

//gotoFishpage
cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()

//select angel fish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()

//selectsmallangelfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[3]/td[1]/a').click()

//addtocart
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[7]/td/a').click()

//add fish qty
cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[3]/td[5]/input').clear().type(4)

//gotoFishpage
cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()

//tigersharkfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[3]/td[1]/a').click()

//select product under tigersharkfish-ttothless
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()

//addto cart toothless tigershark
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[7]/td/a').click()

//entery tigershark qty
cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[2]/td[5]/input').clear().type(6)

//gotoFishpage
cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()

//selectfish-KOI
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[4]/td[1]/a').click()

//select - KOI Fish type-spotted-koi
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()

//add to cart to spotted-koi
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[7]/td/a').click()

//entery spotted koi fish in qty
cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[3]/td[5]/input').clear().type(2)

//gotoFishpage
cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()

//selectfish-KOI
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[4]/td[1]/a').click()

//select- spotteless koi fish type
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[3]/td[1]/a').click()

//add to cart spotless koi fish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[7]/td/a').click()

//entry spotless fish qty
cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[4]/td[5]/input').clear().type(4)

//gotoFishpage
cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()

//select goldfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[5]/td[1]/a').click()

//select adult male goldfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[2]/td[1]/a').click()

//add to cart to adult male godlfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[7]/td/a').click()

//entry adult male glodfish qty
cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[5]/td[5]/input').clear().type(5)

//gotoFishpage
cy.xpath('/html/body/div[1]/div[4]/a[1]/img').click()

//select goldfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[5]/td[1]/a').click()

//select adult female goldfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[3]/td[1]/a').click()

//add to cart to adult female goldfish
cy.xpath('/html/body/div[2]/div[2]/table/tbody/tr[7]/td/a').click()

//add adult female goldfish qty
cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[6]/td[5]/input').clear().type(9)
//test file



//removefromcart
// it('removefromcart',()=>{
//     cy.xpath('/html/body/div[1]/div[2]/div/a[1]/img').click()
//     cy.xpath('/html/body/div[2]/div[2]/div[1]/form/table/tbody/tr[2]/td[8]/a').click()
// })




//productname visible
//cy.contains('Large Angelfish',).should('be.visible')

//verifycart
//cy.contains('Shopping Cart').should('be.visible')
//entryqty
//

    })
    
})