import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";

export const botao = (nome) => screen.getByRole("button", { name: nome });
export const esperarBotao = (nome) => screen.findByRole("button", { name: nome }, { timeout: 3000 });
export const textoDaTela = () => document.body.textContent;

export async function abrirPainel() {
  const user = userEvent.setup();
  render(<App />);
  await user.click(botao(/iniciar experiência/i));
  await user.click(botao(/continuar/i));
  await user.click(botao(/continuar/i));
  await user.click(botao(/começar/i));
  return user;
}

export function confereCanaisDeAjuda() {
  const links = [...document.querySelectorAll("main a")].map((a) => a.getAttribute("href"));
  return ["tel:180", "tel:190", "https://wa.me/556196100180"].filter((href) => !links.includes(href));
}
