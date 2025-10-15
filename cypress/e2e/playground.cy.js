describe('Cypress Playground', () => {
  beforeEach(() => {
  const now = new Date ('1992-01-02')
  cy.clock(now)
  cy.visit('https://cypress-playground.s3.eu-central-1.amazonaws.com/index.html')
  })

it('Mostrar o banner promocional', () => {
  cy.get('#promotional-banner').should('be.visible')
  })

it('Clicar no botao subscribe e mostrar mensagem de confirmacao', () => {
  cy.contains('button', 'Subscribe').click()

  cy.contains('#success',"You've been successfully subscribed to our newsletter.").should('be.visible')
})

it('Digitar nome completo no campo de texto e confirmar a visualizacao', () => {
  cy.get('#signature-textarea').type('Nuria Naranjo')

  cy.contains('#signature', 'Nuria Naranjo').should('be.visible')
  })

it('Assinar, marcar o checkbox e confirmar', () => {
  cy.get('#signature-textarea-with-checkbox').type('Rafael Coelho')
  cy.get('#signature-checkbox').check()

  cy.contains('#signature-triggered-by-check', 'Rafael Coelho').should('be.visible')

  cy.get('#signature-checkbox').uncheck()

  cy.contains('#signature-triggered-by-check','Rafael Coelho').should('not.exist')
  })

it('Marcar ON/OFF e confirmar o texto', () => {
  cy.get('#on').check()
  cy.contains('#on-off', 'ON').should('be.visible')

  cy.get('#off').check()
  cy.contains('#on-off', 'OFF').should('be.visible')
  })

it('Selecionar campo e confirmar visualizacao', () => { 
  cy.contains('p', "You haven't selected a type yet.").should('be.visible')

  cy.get('#selection-type').select('basic')
  cy.contains('#select-selection', 'BASIC').should('be.visible')

  cy.get('#selection-type').select(3)
  cy.contains('#select-selection', 'VIP').should('be.visible')

  cy.get('#selection-type').select('basic')
  cy.contains('#select-selection', 'BASIC').should('be.visible')

  cy.get('#selection-type').select('standard')
  cy.contains('#select-selection', 'STANDARD').should('be.visible')
  })

it('Selecionar algumas frutas e confirmar a visualizacao', () => {
  cy.contains('p', "You haven't selected any fruit yet.").should('be.visible')
  cy.get('#fruit').select(['Apple', 'Cherry', 'Elderberry'])
  cy.contains('#fruits-paragraph', 'apple, cherry, elderberry').should('be.visible')
  })

it('Anexar um arquivo', () => {
  cy.get('#file').should('not.be.visible')
  cy.get('#file-upload').selectFile('./cypress/fixtures/example.json')
  cy.contains('#file', "The following file has been selected for upload: example.json").should('be.visible')
  })
  
it('Realizar uma requisicao e confirmar o seu status', () => {
  cy.intercept('GET', 'https://jsonplaceholder.typicode.com/todos/1').as('geTODO')
  cy.contains('button', 'Get TODO').click()
  cy.wait('@geTODO')
    .its('response.statusCode')
    .should('be.equal', 200)

  cy.contains('li', 'TODO ID: 1').should('be.visible')
  cy.contains('li', 'Title: delectus aut autem').should('be.visible')
  cy.contains('li', 'Completed: false').should('be.visible')
  cy.contains('li', 'User ID: 1').should('be.visible')
  })
  
it('Realizar uma requisicao, utilizar a fixture e confirmar o status', () => {
  const todo = require('../fixtures/todo')
  cy.intercept('GET', 'https://jsonplaceholder.typicode.com/todos/1', {fixture: 'todo'}).as('geTODO')
  cy.contains('button', 'Get TODO').click()
  cy.wait('@geTODO')
    .its('response.statusCode')
    .should('be.equal', 200)

  cy.contains('li', `TODO ID: ${todo.id}`).should('be.visible')
  cy.contains('li', `Title: ${todo.title}`).should('be.visible')
  cy.contains('li', `Completed: ${todo.completed}`).should('be.visible')
  cy.contains('li', `User ID: ${todo.userId}`).should('be.visible')
  })

it('Simulando uma falha na API', () => {
  cy.intercept('GET', 'https://jsonplaceholder.typicode.com/todos/1', {statusCode: 500}).as('Erro')
  cy.contains('button', 'Get TODO').click()
  cy.wait('@Erro')
    .its('response.statusCode')
    .should('be.equal', 500)

  cy.contains('span', "Oops, something went wrong. Refresh the page and try again.").should('be.visible')
})

it('Simulando uma queda de rede', () => {
cy.intercept('GET', 'https://jsonplaceholder.typicode.com/todos/1',{forceNetworkError: true}).as('networkError')
cy.contains('button', 'Get TODO').click()
cy.wait('@networkError')

cy.contains('span', "Oops, something went wrong.").should('be.visible')

})

it('Realizar uma requisicao do tipo GET', () => {
  cy.request('GET', 'https://jsonplaceholder.typicode.com/todos/1')
    .its('status')
    .should('be.equal', 200)
})

it('Alterando um input do tipo range', () => {
 cy.get('#level').invoke('val', 8).trigger('change')

 cy.contains('#level-paragraph', "You're on level: 8").should('be.visible')
})

it('Testando um campo de data', () => {
  cy.get('#date').type("2024-02-14").blur()
  cy.contains('#date-paragraph', "The date you've selected is: 2024-02-14").should('be.visible')
})

it('Contar o numero de animais na lista', () => {
  cy.get('ul#animals li').should('have.length', 5)
  })

it('Congelando o relogio do navegar com cypress', () => {
cy.contains('#date-section-paragraph', '1992-01-02').should('be.visible')
})

it('Utilizando dados gerados pela app como entrada para os testes', () => {
cy.get('#timestamp')
.then(element => {
  const code = element[0].innerText
cy.get('#code').type(code)
cy.contains('button', 'Submit').click()
cy.contains('#copy-paste > .success', "Congrats! You've entered the correct code.").should('be.visible')
  })
})

it('Utilizando dados errados gerados pela app como entrada para os testes', () =>{
cy.get('#code').type('1234567')
cy.contains('button', 'Submit').click()
cy.contains("The provided code isn't correct. Please, try again.").should('be.visible')
})

it('Fazer download do arquivo e realizar a sua leitura', () => {
  cy.contains('a', 'Download a text file').click(
  cy.readFile('cypress/downloads/example.txt').should('include', 'Hello, World!')
  )
})
})
