// Telas deste módulo; usam os componentes da parte 1.
s = shell("station", "15 · Conectar à Station", null, "home", {
  label: "Simular conexão",
  target: "stationcatalog",
});
heading(
  s.body,
  "Movra Station",
  "Seu estilo\nchegou à loja.",
  "Conecte seu perfil e descubra peças que combinam com o seu armário.",
);
photo(s.body, "station-conceito", 342, 260);
const qr = frame(
  s.body,
  "Conexão ilustrativa",
  342,
  90,
  "HORIZONTAL",
  "pale",
  16,
  16,
);
qr.cornerRadius = 16;
icon(qr, "station", "olive", 40);
const qc = frame(qr, "Descrição", 250, null, "VERTICAL", null, 4);
text(qc, "Aproxime-se da Station", 15, "ink", 250, "DM Sans", "Medium");
text(qc, "Na loja real, a conexão seria por QR.", 12, "muted", 250);
text(s.body, "Nesta apresentação, a conexão é demonstrativa.", 12, "muted");
s = shell("stationcatalog", "16 · Catálogo da loja", null, "station", {
  label: "Selecionar blazer de linho",
  target: "stationselected",
});
heading(
  s.body,
  "Perfil conectado",
  "Olá, Marina.",
  "Peças da loja que conversam com você.",
);
const stock = row(s.body, 8);
pill(stock, "Para você", true, "stationcatalog", 108);
pill(stock, "Camadas", false, "stationcatalog", 108);
pill(stock, "Vestidos", false, "stationcatalog", 110);
for (const pair of [
  [0, 6],
  [8, 11],
]) {
  const r = row(s.body);
  pair.forEach((i) => card(r, i, "stationselected"));
}
text(
  s.body,
  "Catálogo e valores ilustrativos. Nenhuma compra será realizada.",
  12,
  "muted",
);
s = shell("stationselected", "17 · Sua seleção", null, "stationcatalog", {
  label: "Solicitar para experimentar",
  target: "stationdone",
});
heading(
  s.body,
  "Falta pouco",
  "Uma boa escolha\npara você.",
  "1 peça selecionada · Tamanho M",
);
garment(s.body, 0, 342, 280);
text(s.body, "Blazer de linho", 30, "ink", 342, "Italiana");
text(s.body, "Oliva · M · R$ 329,00", 15, "muted");
button(s.body, "Continuar explorando", "stationcatalog", "secondary");
text(
  s.body,
  "Na experiência real, a equipe receberia sua seleção para separar as peças.",
  13,
  "muted",
);
s = shell("stationdone", "18 · Seleção confirmada", null, "stationselected", {
  label: "Voltar ao meu universo",
  target: "home",
});
const done = frame(s.body, "Confirmação", 342, null, "VERTICAL", null, 20, 0);
done.paddingTop = 70;
done.counterAxisAlignItems = "CENTER";
const circle = frame(done, "Sucesso", 88, 88, "HORIZONTAL", "pale", 0);
circle.cornerRadius = 44;
circle.primaryAxisAlignItems = "CENTER";
circle.counterAxisAlignItems = "CENTER";
icon(circle, "check", "olive", 40);
const tt = text(
  done,
  "Suas escolhas\nestão reunidas.",
  36,
  "ink",
  342,
  "Italiana",
);
tt.textAlignHorizontal = "CENTER";
const dt = text(
  done,
  "Blazer de linho · M\nSua seleção acompanha seu estilo.",
  15,
  "muted",
  310,
);
dt.textAlignHorizontal = "CENTER";
photo(done, "station-conceito", 220, 230);
const nt = text(
  done,
  "Jornada demonstrativa concluída.\nNenhum pedido foi enviado.",
  12,
  "muted",
  310,
);
nt.textAlignHorizontal = "CENTER";

// Mantém a ordem da jornada no canvas, mesmo com os módulos separados.
const ordem = [
  "welcome",
  "style",
  "signup",
  "home",
  "wardrobe",
  "garment",
  "addgarment",
  "looks",
  "lookdetail",
  "fitting",
  "result",
  "saved",
  "profile",
  "measures",
  "station",
  "stationcatalog",
  "stationselected",
  "stationdone",
];
for (const [i, key] of ordem.entries()) {
  const node = await figma.getNodeByIdAsync(screens[key].id);
  node.x = 100 + (i % 6) * 470;
  node.y = 180 + Math.floor(i / 6) * 960;
}
for (const l of links) {
  const n = await figma.getNodeByIdAsync(l.node);
  const dest = screens[l.target];
  if (!dest) throw new Error("Destino ausente " + l.target);
  let owner = n;
  while (owner.parent && owner.parent.type !== "PAGE") owner = owner.parent;
  if (owner.id === dest.id) continue;
  await n.setReactionsAsync([
    {
      trigger: { type: "ON_CLICK" },
      actions: [
        {
          type: "NODE",
          destinationId: dest.id,
          navigation: "NAVIGATE",
          transition: {
            type: "DISSOLVE",
            easing: { type: "EASE_OUT" },
            duration: 0.18,
          },
          resetScrollPosition: true,
        },
      ],
    },
  ]);
}
page.flowStartingPoints = [
  { nodeId: screens.welcome.id, name: "MOVRA · Jornada completa" },
  { nodeId: screens.home.id, name: "MOVRA · Explorar o app" },
];
figma.currentPage.selection = [
  await figma.getNodeByIdAsync(screens.welcome.id),
];

figma.viewport.scrollAndZoomIntoView(figma.currentPage.selection);
figma.closePlugin("MOVRA: 18 telas e navegação criadas.");
