# Consulta Fácil CEP — Aula 3

Projeto educacional em HTML, CSS e JavaScript, sem bibliotecas ou instalação de dependências.

## Executar no Windows
1. Extraia o ZIP em uma pasta diferente do seu exercício para preservar o código anterior.
2. Abra a pasta consulta-facil-cep no VS Code.
3. Clique com o botão direito no index.html e selecione Open with Live Server.
4. Consulte 01001-000. A API precisa de internet.
5. Teste 12345, ABC12345, 99999999 e o botão Limpar.

## Aprenda por partes
- index.html: formulário, identificação de elementos e área de resultados.
- style.css: seletores, modelo de caixa, grid e responsividade.
- script.js: DOM, eventos, expressão regular, fetch, async/await, JSON e try/catch/finally.

A consulta usa https://viacep.com.br/ws/01001000/json/ (substituindo o CEP).
Documentação: https://viacep.com.br/
O app não armazena dados nem consulta automaticamente em lote. Apenas envia o CEP ao fornecedor.
Dados não retornados são exibidos como "Não informado"; o serviço não confirma número de imóvel.
O botão copiar requer permissão do navegador e contexto seguro (localhost ou HTTPS).
Não foi publicado. Os testes automatizados usam respostas controladas, não representam consultas reais.
