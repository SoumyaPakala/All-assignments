import {test} from "@playwright/test"

test ('launch Telerik application' , async ({page}) => {


await page.goto("https://www.telerik.com/contact")

await page.locator('//select[@id="Dropdown-1"]').selectOption({value:"General Inquiries"})
await page.waitForTimeout(2000)
await page.locator('//select[@id="Dropdown-2"]').selectOption({label:"DevCraft"})
await page.waitForTimeout(2000)
await page.locator('//select[@id="Country-1"]').selectOption({index:2})

})
