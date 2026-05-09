import assert from 'node:assert';
import { accessSync } from 'node:fs';
import { Builder, Browser, By, Key, until } from 'selenium-webdriver'


describe('Testes do Modulo de Login', function () {

    it('Deve permitir login quando usar credencias validas', async () => {

        //Arrange(Criar constantes com credencias e mensagem esperada) 
        const driver = await new Builder().forBrowser(Browser.CHROME).build();
        await driver.get('https://quick-notes.club/');


        // ACT (intergair com a aplicação fazendo o login) 
        await driver.findElement(By.id('login-email')).sendKeys('ju@test.com');
        await driver.findElement(By.id('login-password')).sendKeys('12345678', Key.RETURN);


        // Assert (verificar se o resultado do login é o esperado)
        await driver.wait(until.elementIsVisible(driver.findElement(By.id('user-name'))), 5000)
        const saudacao = await driver.findElement(By.id('user-name')).getText();
        assert.equal(saudacao, 'Hi, ju');


    });


});