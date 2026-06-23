# 🤖 Gerador de QR Code e Senhas para E-commerce

Kit de utilidades para e-commerces, desenvolvido como projeto de estudo em Node.js. A proposta é construir ferramentas de linha de comando (CLI) escaláveis, permitindo a adição de novas features no futuro.

---

## 💻 Sobre o Projeto

Este projeto é um **kit de utilidades para e-commerce**, criado como exercício prático para fixar conceitos de Node.js puro (sem frameworks). Atualmente, o kit conta com duas funcionalidades principais:

- 🔳 **Geração de QR Code** via terminal
- 🔐 **Geração de senhas**

O projeto foi pensado para ser **modular e escalável**, facilitando a adição de novas utilidades conforme o aprendizado avança.

---

## 🛠️ Funcionalidades

- [x] Gerar QR Code diretamente no terminal
- [x] Gerar senhas
- [ ] *(adicione aqui as próximas features que você for implementando)*

---

## 📦 Tecnologias Utilizadas

| Tecnologia | Descrição |
|---|---|
| [Node.js](https://nodejs.org/) | Ambiente de execução JavaScript |
| [chalk](https://www.npmjs.com/package/chalk) | Estilização de textos no terminal |
| [prompt](https://www.npmjs.com/package/prompt) | Coleta de inputs interativos via CLI |
| [qrcode-terminal](https://www.npmjs.com/package/qrcode-terminal) | Geração de QR Codes no terminal |

---

## ✅ Pré-requisitos

Antes de rodar o projeto, você vai precisar ter instalado:

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- NPM (instalado junto com o Node)

Conhecimentos recomendados:

- Lógica de programação
- JavaScript | Básico
- Node.js | Básico
- Node Modules
- NPM, Packages e Dependencies
- Variáveis de ambiente (`.env`)

---

## 🚀 Como Executar

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/3---gerador_de_qrcode_para_e-commerce.git
```

2. Acesse a pasta do projeto:
```bash
cd 3---gerador_de_qrcode_para_e-commerce
```

3. Instale as dependências:
```bash
npm install
```

4. Crie um arquivo `.env` na raiz do projeto *(caso o projeto utilize variáveis de ambiente)*:
```env
# exemplo
# CHAVE=valor
```

5. Execute o projeto:
```bash
npm run start
```

---

## 📋 Exemplo de Uso

Ao executar `npm run start`, o terminal solicitará as informações necessárias (via `prompt`) para gerar o QR Code ou a senha desejada, exibindo o resultado formatado com `chalk` diretamente no terminal.

---

## 🎯 Objetivos de Aprendizado

Com este projeto, pratiquei:

- Como gerar QR Code com Node.js
- Como lidar com múltiplas dependências em um projeto
- Como pensar a estrutura de um projeto em camadas
- Como coletar inputs interativos via terminal

---

## 📄 Licença

Este projeto está sob a licença ISC.

---

## ✍️ Autor

Desenvolvido por **Márcio Jr** como projeto de estudo em Node.js.