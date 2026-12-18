import {test} from "@playwright/test"

test ('launch leaftaps application' , async ({page}) => {

    await page.goto('https://leaftaps.com/')

    await page.locator('//input[@type=("text")]').fill('democsr')
    
    await page.locator('//input[contains(@name, "PASS")]').fill('crmsfa')
    
    await page.locator('//input[contains(@class, "Submit")]').click()
    

})
