const API = "http://localhost:3000/api";

/* ================== CADASTRAR PESSOA ================== */
const formPessoa = document.getElementById("formPessoa");
if (formPessoa) {
  const mensagem = document.getElementById("mensagem");

  formPessoa.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      nome: formPessoa.querySelector("input[name='nome']").value,
      email: formPessoa.querySelector("input[name='email']").value,
    };

    try {
      const res = await fetch(`${API}/pessoas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        mensagem.style.color = "green";
        mensagem.innerText = "Pessoa cadastrada com sucesso!";
        formPessoa.reset();
      } else {
        const err = await res.json();
        mensagem.style.color = "red";
        mensagem.innerText = err.erro;
      }
    } catch (error) {
      mensagem.style.color = "red";
      mensagem.innerText = "Erro na conexão com a API.";
    }
  });
}

/* ================== CADASTRAR CARRO ================== */
const formCarro = document.getElementById("formCarro");
if (formCarro) {
  const mensagem = document.getElementById("mensagem");

  formCarro.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      modelo: formCarro.querySelector("input[name='modelo']").value,
      marca: formCarro.querySelector("input[name='marca']").value,
      ano: Number(formCarro.querySelector("input[name='ano']").value),
    };

    try {
      const res = await fetch(`${API}/carros`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        mensagem.style.color = "green";
        mensagem.innerText = "Carro cadastrado com sucesso!";
        formCarro.reset();
      } else {
        const err = await res.json();
        mensagem.style.color = "red";
        mensagem.innerText = err.erro;
      }
    } catch (error) {
      mensagem.style.color = "red";
      mensagem.innerText = "Erro na conexão com a API.";
    }
  });
}

/* ================== VINCULAR PESSOA ↔ CARRO ================== */
const formVinculo = document.getElementById("formVinculo");
const selectPessoa = document.getElementById("selectPessoa");
const selectCarro = document.getElementById("selectCarro");
const lista = document.getElementById("lista");

if (formVinculo && selectPessoa && selectCarro && lista) {
  const mensagem = document.getElementById("mensagem");

  // Carrega selects
  async function carregarSelects() {
    try {
      const pessoas = await (await fetch(`${API}/pessoas`)).json();
      selectPessoa.innerHTML = pessoas
        .map((p) => `<option value="${p.id}">${p.nome}</option>`)
        .join("");

      const carros = await (await fetch(`${API}/carros`)).json();
      selectCarro.innerHTML = carros
        .map((c) => `<option value="${c.id}">${c.modelo} (${c.ano})</option>`)
        .join("");
    } catch (error) {
      mensagem.style.color = "red";
      mensagem.innerText = "Erro ao carregar pessoas ou carros.";
    }
  }

  // Carrega lista de carros por pessoa
  async function carregarLista() {
    try {
      const pessoas = await (await fetch(`${API}/pessoas`)).json();
      lista.innerHTML = "";

      for (const p of pessoas) {
        const carros = await (
          await fetch(`${API}/pessoa-por-carro/${p.id}/carros`)
        ).json();

        const carrosTexto = carros
          .map(
            (c) =>
              `${c.modelo} (${c.ano}) <button onclick="removerVinculo(${p.id}, ${c.id})">Remover</button>`
          )
          .join("<br>");

        lista.innerHTML += `<p><strong>${p.nome}:</strong><br>${
          carrosTexto || "Nenhum carro vinculado"
        }</p>`;
      }
    } catch (error) {
      mensagem.style.color = "red";
      mensagem.innerText = "Erro ao carregar lista de associações.";
    }
  }

  // Função global para remover vínculo
  window.removerVinculo = async (pessoaId, carroId) => {
    try {
      await fetch(`${API}/pessoa-por-carro/${pessoaId}/${carroId}`, {
        method: "DELETE",
      });
      carregarLista();
    } catch (error) {
      mensagem.style.color = "red";
      mensagem.innerText = "Erro ao remover vínculo.";
    }
  };

  // Submit para vincular pessoa ↔ carro
  formVinculo.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      pessoaId: Number(selectPessoa.value),
      carroId: Number(selectCarro.value),
    };

    try {
      const res = await fetch(`${API}/pessoa-por-carro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        mensagem.style.color = "green";
        mensagem.innerText = "Vínculo criado com sucesso!";
        carregarLista();
      } else {
        const err = await res.json();
        mensagem.style.color = "red";
        mensagem.innerText = err.erro;
      }
    } catch (error) {
      mensagem.style.color = "red";
      mensagem.innerText = "Erro na conexão com a API.";
    }
  });

  // Inicializa selects e lista
  carregarSelects();
  carregarLista();
}