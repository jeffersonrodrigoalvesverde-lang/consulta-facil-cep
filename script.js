// 1. Selecionamos os elementos da página.
const formulario = document.querySelector("#form-cep");
const campoCep = document.querySelector("#cep");
const botao = document.querySelector("#consultar");
const mensagem = document.querySelector("#mensagem");
const resultado = document.querySelector("#resultado");
const avisoCopia = document.querySelector("#aviso-copia");
const campos = ["cep", "logradouro", "bairro", "localidade", "uf", "ibge", "ddd"];
let endereco = null;

function informar(texto, erro = false) {
  mensagem.textContent = texto;
  mensagem.classList.toggle("erro", erro);
}

function ocultarResultado() {
  endereco = null;
  resultado.hidden = true;
  avisoCopia.textContent = "";
}

function ocupaTela(ocupado) {
  botao.disabled = ocupado;
  campoCep.disabled = ocupado;
  document.querySelector("#limpar").disabled = ocupado;
  botao.textContent = ocupado ? "Consultando..." : "Consultar endereço";
}

// 2. Interceptamos o envio do formulário.
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  if (botao.disabled) return;
  ocultarResultado();

  // 3. Validamos antes de retirar o hífen.
  const entrada = campoCep.value.trim();
  if (!/^\d{5}-?\d{3}$/.test(entrada)) {
    informar("Informe um CEP válido com oito dígitos.", true);
    campoCep.focus();
    return;
  }
  const cep = entrada.replace("-", "");
  ocupaTela(true);
  informar("Buscando endereço...");
  const controle = new AbortController();
  const prazo = setTimeout(() => controle.abort(), 10000);

  try {
    // 4. Consultamos a API e interpretamos o JSON.
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`, {
      signal: controle.signal
    });
    if (!resposta.ok) throw new Error("Falha HTTP");
    const dados = await resposta.json();

    if (dados.erro === true || dados.erro === "true") {
      informar("CEP não encontrado. Confira e tente novamente.", true);
      return;
    }
    if (!dados.cep || !dados.localidade || !dados.uf) {
      throw new Error("Resposta incompleta");
    }

    // 5. Mostramos os dados sem interpretar HTML recebido da API.
    for (const campo of campos) {
      document.querySelector(`#r-${campo}`).textContent =
        dados[campo] || "Não informado";
    }
    endereco = dados;
    resultado.hidden = false;
    informar("Consulta concluída.");
  } catch (erro) {
    informar("Não foi possível consultar o CEP. Tente novamente.", true);
  } finally {
    clearTimeout(prazo);
    ocupaTela(false);
  }
});

// 6. Limpamos a consulta e permitimos copiar o endereço.
formulario.addEventListener("reset", () => {
  ocultarResultado();
  informar("");
  campoCep.focus();
});

document.querySelector("#copiar").addEventListener("click", async () => {
  if (!endereco) return;
  const texto = [
    endereco.logradouro, endereco.bairro,
    `${endereco.localidade}/${endereco.uf}`, `CEP ${endereco.cep}`
  ].filter(Boolean).join(", ");
  try {
    await navigator.clipboard.writeText(texto);
    avisoCopia.textContent = "Endereço copiado!";
  } catch {
    avisoCopia.textContent = "Não foi possível copiar. Selecione o endereço manualmente.";
  }
});
