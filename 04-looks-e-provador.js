// Telas deste módulo; usam os componentes da parte 1.
s = shell("looks", "08 · Meus looks", "looks");
heading(
  s.body,
  "Curadoria para você",
  "Novas formas\nde ser você.",
  "Comece com as peças que você ama.",
);
const occ = row(s.body, 8);
pill(occ, "Dia a dia", true, "lookdetail", 106);
pill(occ, "Trabalho", false, "lookdetail", 106);
pill(occ, "Fim de semana", false, "lookdetail", 114);
const li = photo(s.body, "look-olive", 342, 270);
hit(li, "lookdetail");
text(s.body, "Alfaiataria sem esforço", 28, "ink", 342, "Italiana");
text(s.body, "4 peças do seu armário · Oliva e areia", 13, "muted");
button(s.body, "Ver a combinação", "lookdetail");
button(s.body, "Meus looks salvos", "saved", "secondary");
s = shell("lookdetail", "09 · Detalhe do look", null, "looks", {
  label: "Experimentar look",
  target: "fitting",
});
photo(s.body, "look-olive", 342, 300);
heading(s.body, "Seu estilo, combinado", "Alfaiataria\nsem esforço.");
const pieces = row(s.body, 8);
for (const i of [0, 1, 2, 3]) hit(garment(pieces, i, 79, 79), "garment");
button(s.body, "♡ Salvar combinação", "saved", "secondary");
s = shell("fitting", "10 · Provador", "fitting");
heading(s.body, "Experimente possibilidades", "Seu próximo look,\nem cena.");
photo(s.body, "campaign", 342, 268);
text(
  s.body,
  "Escolha uma peça para explorar",
  14,
  "ink",
  342,
  "DM Sans",
  "Medium",
);
const fits = row(s.body, 12);
for (const i of [0, 6, 8]) hit(garment(fits, i, 106, 106), "result");
button(s.body, "Visualizar combinação", "result");
text(
  s.body,
  "Referência editorial ilustrativa. Sem simulação real de medidas ou caimento.",
  12,
  "muted",
);
s = shell("result", "11 · Resultado do provador", null, "fitting", {
  label: "Salvar este look",
  target: "saved",
});
heading(s.body, "Uma nova possibilidade", "O seu estilo,\nredescoberto.");
photo(s.body, "look-olive", 342, 362);
const rtags = row(s.body, 8);
pill(rtags, "Original", false, "fitting", 165);
pill(rtags, "Resultado", true, "result", 165);
text(s.body, "Visual ilustrativo produzido com fotos editoriais.", 12, "muted");
s = shell("saved", "12 · Looks salvos", "looks");
heading(
  s.body,
  "Para voltar sempre",
  "Suas melhores\ncombinações.",
  "2 looks guardados no seu universo.",
);
for (const [key, title] of [
  ["look-olive", "Alfaiataria sem esforço"],
  ["look-terra", "Entre o sol e a cidade"],
]) {
  const box = frame(
    s.body,
    "Look salvo / " + title,
    342,
    null,
    "VERTICAL",
    "white",
    12,
    12,
  );
  box.cornerRadius = 18;
  hit(photo(box, key, 318, 240), "lookdetail");
  text(box, title, 25, "ink", 318, "Italiana");
  hit(text(box, "Experimentar novamente →", 13, "olive", 318), "fitting");
}
