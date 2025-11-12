document.getElementById("contato-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Mensagem enviada! A irmandade Filhos da Programação agradece seu contato 🤘");
  e.target.reset();
});
