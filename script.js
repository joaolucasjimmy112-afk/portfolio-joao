// Captura o formulário pelo ID
document.getElementById("form").addEventListener("submit", function(e) {
  
  // Impede o envio padrão (recarregar a página)
  e.preventDefault();

  // Captura os valores dos campos
  let nome = document.getElementById("nome").value;
  let email = document.getElementById("email").value;
  let mensagem = document.getElementById("mensagem").value;

  // Validação: campos vazios
  if(nome === "" || email === "" || mensagem === "") {
    alert("Preencha todos os campos!");
    return;
  }

  // Validação simples de email
  if(!email.includes("@")) {
    alert("Email inválido!");
    return;
  }

  // Mensagem de sucesso
  document.getElementById("msg").innerText = "Mensagem enviada com sucesso!";

  // Limpa o formulário
  this.reset();
});