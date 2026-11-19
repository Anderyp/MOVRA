// Telas deste módulo; usam os componentes da parte 1.
s = shell("home", "04 · Início", "home");
heading(
  s.body,
  "Seu universo",
  "Bom dia, Marina.",
  "Um novo olhar para o que já é seu.",
);
const hero = photo(s.body, "campaign", 342, 240);
hit(hero, "looks");
const daily = row(s.body, 14, 342, 114, "pale", 14);
daily.cornerRadius = 16;
garment(daily, 0, 82, 86);
const dc = frame(daily, "Look de hoje", 214, null, "VERTICAL", null, 6);
text(dc, "SEU LOOK DE HOJE", 10, "olive", 214);
text(dc, "Naturalmente você.", 25, "ink", 214, "Italiana");
text(dc, "Explorar combinação →", 12, "olive", 214);
hit(daily, "lookdetail");
const hr = row(s.body, 0);
text(hr, "Dentro do seu armário", 23, "ink", 240, "Italiana");
hit(text(hr, "Ver tudo →", 12, "olive", 102), "wardrobe");
const preview = row(s.body);
card(preview, 0);
card(preview, 6);
button(s.body, "Conectar à Movra Station", "station", "secondary");
s = shell("wardrobe", "05 · Meu armário", "wardrobe");
heading(
  s.body,
  "O que já é seu",
  "Meu armário",
  "12 peças. Infinitas possibilidades.",
);
const search = frame(
  s.body,
  "Buscar peça",
  342,
  48,
  "HORIZONTAL",
  "white",
  10,
  14,
);
search.cornerRadius = 14;
search.counterAxisAlignItems = "CENTER";
icon(search, "search", "muted", 20);
text(search, "Buscar no meu armário", 14, "muted", 270);
hit(search, "garment");
const filters = row(s.body, 8);
pill(filters, "Todas", true, "wardrobe", 80);
pill(filters, "Tops", false, "wardrobe", 80);
pill(filters, "Favoritas", false, "saved", 110);
button(s.body, "+ Adicionar peça", "addgarment", "secondary");
for (const pair of [
  [0, 1],
  [2, 6],
  [4, 5],
]) {
  const r = row(s.body);
  pair.forEach((i) => card(r, i));
}
s = shell("garment", "06 · Detalhe da peça", null, "wardrobe", {
  label: "Experimentar esta peça",
  target: "fitting",
});
garment(s.body, 0, 342, 292);
heading(s.body, "Camadas", "Blazer de linho", "Oliva · Tamanho M");
const specs = frame(
  s.body,
  "Informações",
  342,
  null,
  "VERTICAL",
  "white",
  10,
  16,
);
specs.cornerRadius = 16;
text(
  specs,
  "Origem     Meu armário\nUso          8 vezes neste mês",
  14,
  "muted",
  310,
);
button(s.body, "Criar look com esta peça", "lookdetail", "secondary");
s = shell("addgarment", "07 · Adicionar peça", null, "wardrobe", {
  label: "Salvar no meu armário",
  target: "wardrobe",
});
heading(s.body, "Um novo essencial", "Uma peça,\nmuitas histórias.");
const up = frame(
  s.body,
  "Adicionar foto",
  342,
  152,
  "VERTICAL",
  "pale",
  12,
  24,
);
up.primaryAxisAlignItems = "CENTER";
up.counterAxisAlignItems = "CENTER";
icon(up, "camera", "olive", 32);
const ut = text(up, "Toque para adicionar uma foto", 14, "olive", 294);
ut.textAlignHorizontal = "CENTER";
hit(up, "garment");
field(s.body, "Nome da peça", "Camisa de linho");
const fields = row(s.body);
field(fields, "Categoria", "Tops", true);
field(fields, "Tamanho", "M", true);
field(s.body, "Cor", "Areia");
