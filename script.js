let alunos = [];

function mostrarFormulario() {
  document.getElementById("formulario").classList.toggle("oculto");
}

function cadastrarAluno() {
  const nome = document.getElementById("nome").value.trim();
  const ra = document.getElementById("ra").value.trim();
  const idade = parseInt(document.getElementById("idade").value);
  const sexo = document.getElementById("sexo").value;
  const media = parseFloat(document.getElementById("media").value);

  if (!nome || !ra || isNaN(idade) || isNaN(media)) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  let resultado = media >= 6 ? "Aprovado" : "Reprovado";

  alunos.push({ nome, ra, idade, sexo, media, resultado });

  alert("Aluno cadastrado com sucesso!");

  document.getElementById("formulario").classList.add("oculto");
  document.getElementById("nome").value = "";
  document.getElementById("ra").value = "";
  document.getElementById("idade").value = "";
  document.getElementById("sexo").value = "M";
  document.getElementById("media").value = "";
}

// Exibir relatórios
function exibirRelatorio(lista) {
  let html = `
    <table>
      <tr>
        <th>Nome</th>
        <th>RA</th>
        <th>Idade</th>
        <th>Sexo</th>
        <th>Média</th>
        <th>Resultado</th>
      </tr>
  `;
  for (let aluno of lista) {
    html += `
      <tr>
        <td>${aluno.nome}</td>
        <td>${aluno.ra}</td>
        <td>${aluno.idade}</td>
        <td>${aluno.sexo}</td>
        <td>${aluno.media.toFixed(1)}</td>
        <td>${aluno.resultado}</td>
      </tr>
    `;
  }
  html += "</table>";
  document.getElementById("relatorio").innerHTML = html;
}

// Ordenar por nome (crescente)
function ordenarNomeCrescente(lista) {
  for (let i = 0; i < lista.length - 1; i++) {
    for (let j = 0; j < lista.length - i - 1; j++) {
      if (lista[j].nome.toLowerCase() > lista[j + 1].nome.toLowerCase()) {
        let temp = lista[j];
        lista[j] = lista[j + 1];
        lista[j + 1] = temp;
      }
    }
  }
  return lista;
}

// Ordenar por RA (decrescente)
function ordenarRaDecrescente(lista) {
  for (let i = 0; i < lista.length - 1; i++) {
    for (let j = 0; j < lista.length - i - 1; j++) {
      if (lista[j].ra < lista[j + 1].ra) {
        let temp = lista[j];
        lista[j] = lista[j + 1];
        lista[j + 1] = temp;
      }
    }
  }
  return lista;
}

function relatorioNomeCrescente() {
  let copia = [...alunos];
  exibirRelatorio(ordenarNomeCrescente(copia));
}

function relatorioRaDecrescente() {
  let copia = [...alunos];
  exibirRelatorio(ordenarRaDecrescente(copia));
}

function relatorioAprovados() {
  let aprovados = alunos.filter(a => a.resultado === "Aprovado");
  exibirRelatorio(ordenarNomeCrescente(aprovados));
}
