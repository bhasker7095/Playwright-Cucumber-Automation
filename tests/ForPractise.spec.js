const{test, expect} = require('@playwright/test')
test('Alerts in playwright', async ({page})=>{
    await page.goto('https://demo.automationtesting.in/Alerts.html')
    page.on('dialog', async( dialog)=>{
        dialog.accept()
    })
    await page.getByRole('button', {name : 'click the button to display an  alert box:'}).click()
})