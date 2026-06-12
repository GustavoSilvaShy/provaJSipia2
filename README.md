O Express.js é um framework minimalista e flexível para construir aplicações web e APIs em Node.js (Mardan, 2018). Desenvolvido com o intuito de simplificar o processo de criação de servidores e facilitar o desenvolvimento de aplicativos escaláveis, ele se tornou uma das ferramentas mais populares para desenvolvedores de JavaScript no lado do servidor (Freitas et al., 2021). 

express.urlencoded(): Processa dados codificados de formulários (tipo application/x-www-form-urlencoded).

A view engine EJS (Embedded JavaScript) serve para construir páginas HTML dinâmicas no servidor. Ela permite injetar dados do banco de dados ou da lógica do Node.js diretamente no código HTML antes de enviá-lo para o navegador do usuário.

CREATE DATABASE IF NOT EXISTS agenda_db; USE agenda_db; CREATE TABLE IF NOT EXISTS contatos ( id INT AUTO_INCREMENT PRIMARY KEY, nome VARCHAR(100) NOT NULL, empresa VARCHAR(100), telefone VARCHAR(20) );

Comando no terminal do node para instalar as dependências: npm install express mysql2 ejs

Comando para executar a aplicação: node index.js
