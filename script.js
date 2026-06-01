// Lista 02 - .map() e Destructuring

// 11. Renomeando Variáveis
const curso = { id: 1, title: "JavaScript" };
const { title: tituloCurso } = curso;
console.log("11. Alias:", tituloCurso);

// 12. Formatação de Preços
const produtos = [
  { nome: "Pão", preco: 5 },
  { nome: "Leite", preco: 10 }
];
const etiquetas = produtos.map(p => `O produto ${p.nome} custa R$ ${p.preco}`);
console.log("12. Etiquetas:", etiquetas);

// 13. Desestruturação em Parâmetros
const msgUser = ({ nome, email }) => `User: ${nome} (${email})`;
const usuarioFormatado = msgUser({ nome: "Vini", email: "v@v.com" });
console.log("13. Função:", usuarioFormatado);

// 14. Map e Objetos
const statusNums = [10, 15].map(n => ({ valor: n, par: n % 2 === 0 }));
console.log("14. Números com Status:", statusNums);

// 15. Aninhamento
const carro = { motor: { cavalos: 300 } };
const { motor: { cavalos: hp } } = carro;
console.log("15. Aninhado:", hp);

// 16. Filtragem Manual no Map
const statusIdade = [15, 20, 18].map(i => i < 18 ? "Menor" : "Maior");
console.log("16. Idades:", statusIdade);

// 17. Desestruturação de Arrays Aninhados
const [, [n2, n3]] = [1, [2, 3], 4];
console.log("17. Extraídos do meio:", n2, n3);

// 18. Cálculo de Desconto
const produtosDesc = produtos.map(p => ({ ...p, preco: p.preco * 0.9 }));
console.log("18. Com Desconto:", produtosDesc);

// 19. Extração de API Simulada
const rawData = [
  { id: 1, nome: "Alice", segredo: "123", log: "abc" },
  { id: 2, nome: "Bob", segredo: "456", log: "def" }
];
const cleanData = rawData.map(({ id, nome }) => ({ id, nome }));
console.log("19. Dados Limpos:", cleanData);

// 20. Map com Array Original
const notas = [10, 20, 30];
const percent = notas.map((v, _, arr) => (v / arr.length).toFixed(1) + "%");
console.log("20. Percentual:", percent);

const formatarArray = array => `[${array.join(", ")}]`;

const formatarObjeto = obj => {
  return `{ ${Object.entries(obj).map(([chave, valor]) => {
    return typeof valor === "string" ? `${chave}: "${valor}"` : `${chave}: ${valor}`;
  }).join(", ")} }`;
};

const formatarArrayObjetos = array => {
  return `[${array.map(obj => formatarObjeto(obj)).join(", ")}]`;
};

const exercicios = [
  {
    titulo: "11. Renomeando Variáveis",
    descricao: "Ao desestruturar um objeto {id: 1, title: 'JS'}, armazene o valor de title em uma variável chamada tituloCurso.",
    resposta: `Variável renomeada: ${tituloCurso}`
  },
  {
    titulo: "12. Formatação de Preços",
    descricao: 'Dado um array de objetos Produtos com nome e preco, retorne um novo array de strings: "O produto X custa R$ Y".',
    resposta: `Etiquetas: ${formatarArray(etiquetas)}`
  },
  {
    titulo: "13. Desestruturação em Parâmetros",
    descricao: "Crie uma função que receba um objeto Usuario e, nos próprios parênteses da função, já desestruture o nome e a email.",
    resposta: `Função: ${usuarioFormatado}`
  },
  {
    titulo: "14. Map e Objetos",
    descricao: "Dado um array de números, use .map() para retornar um array de objetos no formato { valor: n, par: true/false }.",
    resposta: `Números com Status: ${formatarArrayObjetos(statusNums)}`
  },
  {
    titulo: "15. Aninhamento",
    descricao: "Dado o objeto carro: { motor: { cavalos: 150 } }, use desestruturação em uma linha para extrair o valor de cavalos.",
    resposta: `Cavalos extraídos: ${hp}`
  },
  {
    titulo: "16. Filtragem Manual no Map",
    descricao: 'Use .map() para transformar um array de idades. Se a idade for menor que 18, retorne "Menor", caso contrário, "Maior".',
    resposta: `Idades: ${formatarArray(statusIdade)}`
  },
  {
    titulo: "17. Desestruturação de Arrays Aninhados",
    descricao: "Dado [1, [2, 3], 4], extraia os números 2 e 3 em variáveis separadas.",
    resposta: `Extraídos do meio: ${n2} e ${n3}`
  },
  {
    titulo: "18. Cálculo de Desconto",
    descricao: "Use .map() para aplicar 10% de desconto em uma lista de objetos Produtos e retorne o objeto completo atualizado.",
    resposta: `Produtos com Desconto: ${formatarArrayObjetos(produtosDesc)}`
  },
  {
    titulo: "19. Extração de API Simulada",
    descricao: 'Dado um array de objetos vindo de uma "API" com muitas propriedades, use .map() e desestruturação para retornar um novo array contendo apenas {id, nome} de cada item.',
    resposta: `Dados Limpos: ${formatarArrayObjetos(cleanData)}`
  },
  {
    titulo: "20. Map com Array Original",
    descricao: "Use o terceiro parâmetro do .map() (o array completo) para retornar a porcentagem que cada número representa em relação ao total de itens do array.",
    resposta: `Percentual: ${formatarArray(percent)}`
  }
];

const areaRespostas = document.getElementById("respostas");

function carregarRespostas() {
  areaRespostas.innerHTML = "";

  exercicios.forEach(exercicio => {
    const card = document.createElement("article");
    card.classList.add("card");

    card.innerHTML = `
      <h2>${exercicio.titulo}</h2>
      <p>${exercicio.descricao}</p>
      <hr>
      <p><strong>Resposta:</strong> ${exercicio.resposta}</p>
    `;

    areaRespostas.appendChild(card);
  });
}

carregarRespostas();
