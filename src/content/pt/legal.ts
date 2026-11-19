export const privacyForm = {
  off: "O formulário da página de marcação valida o nome, o email e a mensagem. Enquanto não existir um destino de entrega configurado, o website não guarda nem envia essa mensagem e indica o email como alternativa. Não tratamos dados de um envio que não chega a sair do formulário.",
  on: "Quando o formulário entrega a mensagem, utilizamos o nome, o email, o conteúdo e os campos opcionais que indicar para responder ao pedido. O email é necessário para a resposta. Não há subscrição comercial associada a este formulário.",
};

export const cookieInventory = [
  {
    name: "fs_locale",
    party: "forscale.ai",
    purpose: "Guarda a escolha entre português e inglês.",
    category: "Necessário",
    duration: "1 ano",
    when: "Quando a pessoa escolhe o idioma no website.",
  },
] as const;
