// destacar campo em vermelho
Cypress.Commands.add('destacar', (seletor) => {
  cy.get(seletor).invoke('css', 'border', '3px solid red');
  cy.wait(200); // para aplicar o estilo
});

// criar pasta com data atual, printar e inserir na pasta.
// ex de uso: cy.screenshotComData('fillInLoginFields', ['login']);
Cypress.Commands.add('screenshotComData', (nomeArquivo, subpastas = []) => {
  const pastaData = getDataFormatada();

  // Junta pasta da data com as subpastas passadas, separadas por '/'
  const caminhoPasta = [pastaData, ...subpastas].join('/');
  const caminhoCompleto = `${caminhoPasta}/${nomeArquivo}`;

  cy.screenshot(caminhoCompleto, { overwrite: true });
});

function getDataFormatada() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

// Este comando realiza o login no sistema, verificando a presença de modais e interagindo com eles conforme necessário.
// Ele deve ser usado em testes onde o login é um pré-requisito para acessar outras funcionalidades do sistema.
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/login');
  cy.get('#username', { timeout: 10000 })
  cy.get('#username').type(username);
  cy.get('#pv_id_2').type(password);
  cy.get('.p-button-label').click();
});