/* Tira a página da tela na hora e abre o Google no lugar.
   Limite que nenhum site consegue contornar: o endereço do DECODE continua
   no histórico do navegador. Os textos da interface precisam dizer isso. */
export function executePanicExit() {
  try {
    window.localStorage.clear();
    window.sessionStorage.clear();
  } catch {
    // Armazenamento bloqueado ou indisponível: não há o que limpar.
  }
  document.title = "Google";
  document.body.style.backgroundColor = "#ffffff";
  document.body.style.display = "none";
  window.location.replace("https://www.google.com.br");
}
