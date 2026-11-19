// Telas deste módulo; usam os componentes da parte 1.
s = shell("welcome", "01 · Boas-vindas", null, null, {
  label: "Começar meu estilo",
  target: "style",
});
photo(s.body, "campaign", 342, 350);
text(s.body, "Seu estilo.\nEm movimento.", 42, "ink", 342, "Italiana");
text(
  s.body,
  "Redescubra o que já é seu. Crie looks e leve seu estilo para a loja.",
  15,
  "muted",
);
hit(text(s.body, "Já tenho meu perfil →", 14, "olive"), "home");
s = shell("style", "02 · Seu estilo", null, "welcome", {
  label: "Continuar",
  target: "signup",
});
heading(
  s.body,
  "Passo 1 de 2",
  "Qual é a sua\nversão de hoje?",
  "Escolha um ponto de partida. Seu estilo pode mudar com você.",
);
for (const [i, title, desc] of [
  [0, "Essencial", "Peças atemporais, combinações leves."],
  [1, "Alfaiataria", "Cortes marcantes, presença natural."],
  [2, "Casual", "Conforto para acompanhar o seu dia."],
]) {
  const r = frame(
    s.body,
    "Estilo / " + title,
    342,
    106,
    "HORIZONTAL",
    i === 0 ? "pale" : "white",
    12,
    16,
  );
  r.cornerRadius = 16;
  const c = frame(r, "Descrição", 264, null, "VERTICAL", null, 6);
  text(c, title, 27, "ink", 264, "Italiana");
  text(c, desc, 13, "muted", 264);
  icon(r, i === 0 ? "check" : "plus", "olive");
  hit(r, "signup");
}
s = shell("signup", "03 · Seu perfil inicial", null, "style", {
  label: "Entrar no meu universo",
  target: "home",
});
heading(
  s.body,
  "Passo 2 de 2",
  "Muito prazer,\nseu estilo.",
  "Um nome e suas referências para começar.",
);
field(s.body, "Como podemos chamar você?", "Marina");
field(s.body, "E-mail", "marina@exemplo.com");
text(s.body, "Tamanho de referência", 12, "muted");
const sizes = row(s.body, 8);
for (const t of ["PP", "P", "M", "G", "GG"])
  pill(sizes, t, t === "M", "home", 62);
const note = frame(
  s.body,
  "Dados do protótipo",
  342,
  null,
  "VERTICAL",
  "pale",
  8,
  18,
);
note.cornerRadius = 16;
text(
  note,
  "Você está explorando um protótipo.",
  14,
  "olive",
  306,
  "DM Sans",
  "Medium",
);
text(
  note,
  "Os campos representam um perfil demonstrativo e não criam uma conta real.",
  13,
  "muted",
  306,
);
s = shell("profile", "13 · Meu perfil", "profile");
heading(s.body, "Seu universo", "Muito prazer,\nseu estilo.");
const identity = frame(
  s.body,
  "Identidade",
  342,
  null,
  "VERTICAL",
  "pale",
  12,
  20,
);
identity.cornerRadius = 18;
const ir = row(identity, 14, 302);
const av = frame(ir, "Avatar", 52, 52, "HORIZONTAL", "white", 0);
av.cornerRadius = 26;
av.counterAxisAlignItems = "CENTER";
av.primaryAxisAlignItems = "CENTER";
text(av, "M", 28, "olive", 24, "Italiana");
const it = frame(ir, "Nome", 230, null, "VERTICAL", null, 4);
text(it, "Marina", 28, "ink", 230, "Italiana");
text(it, "Estilo essencial", 13, "muted", 230);
text(
  identity,
  "12 peças      2 looks salvos      2 favoritas",
  12,
  "olive",
  302,
);
menu(
  s.body,
  "Dados pessoais",
  "Marina · marina@exemplo.com",
  "signup",
  "profile",
);
menu(
  s.body,
  "Medidas e tamanhos",
  "168 cm · M · Calçado 37",
  "measures",
  "ruler",
);
menu(
  s.body,
  "Meus looks salvos",
  "Suas combinações favoritas",
  "saved",
  "heart",
);
menu(
  s.body,
  "Movra Station",
  "Seu estilo encontra a loja",
  "station",
  "station",
);
button(s.body, "Redescobrir meu estilo", "style", "secondary");
s = shell("measures", "14 · Medidas e tamanhos", null, "profile", {
  label: "Salvar minhas referências",
  target: "profile",
});
heading(
  s.body,
  "Feito para você",
  "O estilo está\nnos detalhes.",
  "Suas medidas de referência ajudam a personalizar a experiência.",
);
for (const pair of [
  [
    ["Altura (cm)", "168"],
    ["Busto (cm)", "88"],
  ],
  [
    ["Cintura (cm)", "70"],
    ["Quadril (cm)", "96"],
  ],
  [
    ["Calçado", "37"],
    ["Tamanho", "M"],
  ],
]) {
  const r = row(s.body);
  pair.forEach(([l, value]) => field(r, l, value, true));
}
text(
  s.body,
  "Você pode atualizar suas referências quando quiser.",
  13,
  "muted",
);
