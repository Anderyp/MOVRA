// Base visual compartilhada. As imagens são incluídas pelo gerador.
const icons = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  wardrobe:
    '<path d="M10 6a2 2 0 1 1 3 1.7c-.6.4-1 .8-1 1.8V11l8.6 5.2a1.5 1.5 0 0 1-.8 2.8H4.2a1.5 1.5 0 0 1-.8-2.8L12 11"/>',
  looks:
    '<path d="m12 3 1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9ZM20 3v4m-2-2h4M4 18v4m-2-2h4"/>',
  fitting:
    '<rect x="5" y="2" width="14" height="18" rx="7"/><path d="M9 22h6M12 20v2m-4-8 8-8"/>',
  profile:
    '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  heart:
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  refresh:
    '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6 7a7 7 0 0 1 12-1l2 6M4 12l2 6a7 7 0 0 0 12-1"/>',
  upload: '<path d="M4 16v4h16v-4M12 16V3m-5 5 5-5 5 5"/>',
  ruler: '<path d="m3 16 13-13 5 5L8 21ZM7 12l3 3m1-7 3 3m1-7 3 3"/>',
  settings:
    '<path d="M4 7h16M4 17h16"/><circle cx="8" cy="7" r="2" fill="var(--paper)"/><circle cx="16" cy="17" r="2" fill="var(--paper)"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',
  station:
    '<rect x="6" y="2" width="12" height="18" rx="3"/><path d="M9 22h6m-3-2v2M9 5h6v10H9Z"/>',
  camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4Z"/>',
  leaf: '<path d="M20 3C5 2 2 10 7 16s15 1 13-13ZM5 21l10-12"/>',
  bag: '<path d="M4 7h16l1 14H3ZM8 7V5a4 4 0 0 1 8 0v2"/>',
  logout: '<path d="M9 4H4v16h5m5-13 5 5-5 5M8 12h12"/>',
};
async function criarFundamentos() {
  /**
   * createVariableCollection
   *
   * Creates a new Figma variable collection with the specified name and modes.
   * If `modeNames` has more than one entry, the first mode is renamed from
   * Figma's default "Mode 1" to the first name, and additional modes are added.
   *
   * @param {string} name - The display name of the collection (e.g. "Color", "Spacing").
   * @param {string[]} modeNames - Ordered list of mode names (e.g. ["Light", "Dark"] or ["Value"]).
   * @returns {Promise<{
   *   collection: VariableCollection,
   *   modeIds: Record<string, string>
   * }>}
   *   `modeIds` maps each mode name to its modeId string.
   */
  async function createVariableCollection(name, modeNames) {
    if (!modeNames || modeNames.length === 0) {
      throw new Error(
        "createVariableCollection: modeNames must have at least one entry.",
      );
    }

    // Create the collection — Figma always creates it with one mode named "Mode 1".
    const collection = figma.variables.createVariableCollection(name);

    // modeIds accumulator
    const modeIds = {};

    // Rename the default first mode
    const defaultMode = collection.modes[0];
    collection.renameMode(defaultMode.modeId, modeNames[0]);
    modeIds[modeNames[0]] = defaultMode.modeId;

    // Add additional modes
    for (let i = 1; i < modeNames.length; i++) {
      const newModeId = collection.addMode(modeNames[i]);
      modeIds[modeNames[i]] = newModeId;
    }

    return { collection, modeIds };
  }
  const page = figma.createPage();
  page.name = "MOVRA · Componentes e imagens";
  await figma.setCurrentPageAsync(page);
  const ids = [];
  const variables = {};
  const assets = {};
  const styles = {};
  const { collection, modeIds } = await createVariableCollection(
    "MOVRA / App",
    ["Claro"],
  );
  function rgb(hex) {
    return {
      r: parseInt(hex.slice(1, 3), 16) / 255,
      g: parseInt(hex.slice(3, 5), 16) / 255,
      b: parseInt(hex.slice(5, 7), 16) / 255,
    };
  }
  const colors = {
    paper: "#F7F5F0",
    ink: "#20251E",
    olive: "#515F46",
    muted: "#6E756A",
    line: "#E0E3D9",
    pale: "#E9EDE2",
    white: "#FFFFFF",
    terra: "#B36A49",
  };
  for (const [key, value] of Object.entries(colors)) {
    const primitive = figma.variables.createVariable(
      "primitive/" + key,
      collection,
      "COLOR",
    );
    primitive.scopes = [];
    primitive.setValueForMode(modeIds.Claro, rgb(value));
    primitive.setVariableCodeSyntax("WEB", "var(--" + key + ")");
    const v = figma.variables.createVariable(
      "color/" + key,
      collection,
      "COLOR",
    );
    v.scopes = ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL", "STROKE_COLOR"];
    v.setValueForMode(modeIds.Claro, {
      type: "VARIABLE_ALIAS",
      id: primitive.id,
    });
    v.setVariableCodeSyntax("WEB", "var(--" + key + ")");
    variables[key] = v.id;
  }
  for (const [key, value, scope] of [
    ["gap", 12, "GAP"],
    ["pad", 24, "GAP"],
    ["radius", 16, "CORNER_RADIUS"],
    ["pill", 100, "CORNER_RADIUS"],
  ]) {
    const v = figma.variables.createVariable(
      "layout/" + key,
      collection,
      "FLOAT",
    );
    v.scopes = [scope];
    v.setValueForMode(modeIds.Claro, value);
    v.setVariableCodeSyntax("WEB", "var(--" + key + ")");
    variables[key] = v.id;
  }
  await Promise.all(
    [
      { family: "DM Sans", style: "Regular" },
      { family: "DM Sans", style: "Medium" },
      { family: "DM Sans", style: "SemiBold" },
      { family: "Italiana", style: "Regular" },
    ].map((f) => figma.loadFontAsync(f)),
  );
  for (const [key, size, font, style] of [
    ["body", 14, "DM Sans", "Regular"],
    ["small", 12, "DM Sans", "Regular"],
    ["label", 14, "DM Sans", "Medium"],
    ["title", 32, "Italiana", "Regular"],
    ["hero", 42, "Italiana", "Regular"],
  ]) {
    const s = figma.createTextStyle();
    s.name = "MOVRA/" + key;
    s.fontName = { family: font, style };
    s.fontSize = size;
    s.lineHeight = { unit: "PERCENT", value: 125 };
    styles[key] = s.id;
  }
  function txt(s, size = 14) {
    const n = figma.createText();
    ids.push(n.id);
    n.fontName = { family: "DM Sans", style: "Medium" };
    n.fontSize = size;
    n.characters = s;
    n.fills = [{ type: "SOLID", color: rgb(colors.ink) }];
    return n;
  }
  const components = {};
  for (const [key, bg, fg] of [
    ["primary", "olive", "white"],
    ["secondary", "pale", "olive"],
  ]) {
    const c = figma.createComponent();
    ids.push(c.id);
    c.name = "MOVRA/Button/" + key;
    c.description =
      "Botão de ação de app. Label editável; interação definida em cada instância.";
    c.layoutMode = "HORIZONTAL";
    c.resize(342, 52);
    c.primaryAxisSizingMode = "FIXED";
    c.counterAxisSizingMode = "FIXED";
    c.primaryAxisAlignItems = "CENTER";
    c.counterAxisAlignItems = "CENTER";
    c.setBoundVariable(
      "cornerRadius",
      await figma.variables.getVariableByIdAsync(variables.radius),
    );
    c.fills = [
      figma.variables.setBoundVariableForPaint(
        { type: "SOLID", color: rgb(colors[bg]) },
        "color",
        await figma.variables.getVariableByIdAsync(variables[bg]),
      ),
    ];
    const t = txt("Continuar");
    c.appendChild(t);
    t.textStyleId = styles.label;
    t.fills = [
      figma.variables.setBoundVariableForPaint(
        { type: "SOLID", color: rgb(colors[fg]) },
        "color",
        await figma.variables.getVariableByIdAsync(variables[fg]),
      ),
    ];
    const prop = c.addComponentProperty("Label", "TEXT", "Continuar");
    t.componentPropertyReferences = { characters: prop };
    page.appendChild(c);
    c.x = 100;
    c.y = 100 + (key === "secondary" ? 90 : 0);
    components[key] = { id: c.id, label: prop };
  }
  for (const [i, key] of [
    "campaign",
    "look-olive",
    "look-terra",
    "wardrobe",
    "station-conceito",
  ].entries()) {
    const f = figma.createFrame();
    ids.push(f.id);
    f.name = "MOVRA/Acervo/" + key;
    f.resize(key === "wardrobe" ? 520 : 260, 390);
    f.x = 100 + i * 580;
    f.y = 400;
    page.appendChild(f);
    f.fills = [
      {
        type: "IMAGE",
        imageHash: figma.createImage(figma.base64Decode(IMAGENS[key])).hash,
        scaleMode: "FILL",
      },
    ];
    assets[key] = f.id;
  }
  return {
    createdNodeIds: ids,
    collectionId: collection.id,
    variables,
    styles,
    components,
    assets,
    counts: { variables: 20, buttons: 2, images: 5 },
  };
}
async function criarComponentes(S) {
  const image = await figma.getNodeByIdAsync(S.assets.wardrobe);
  const page = image.parent;
  await figma.setCurrentPageAsync(page);
  await Promise.all(
    [
      { family: "DM Sans", style: "Regular" },
      { family: "DM Sans", style: "Medium" },
      { family: "Italiana", style: "Regular" },
    ].map((f) => figma.loadFontAsync(f)),
  );
  const vars = {};
  await Promise.all(
    Object.entries(S.variables).map(
      async ([k, id]) =>
        (vars[k] = await figma.variables.getVariableByIdAsync(id)),
    ),
  );
  const ids = [];
  const photos = {};
  const cards = {};
  const tabs = {};
  const rgb = (h) => ({
    r: parseInt(h.slice(1, 3), 16) / 255,
    g: parseInt(h.slice(3, 5), 16) / 255,
    b: parseInt(h.slice(5, 7), 16) / 255,
  });
  const paint = (k) =>
    figma.variables.setBoundVariableForPaint(
      { type: "SOLID", color: rgb("#20251E") },
      "color",
      vars[k],
    );
  function text(p, s, size = 14, key = "ink", family = "DM Sans") {
    const t = figma.createText();
    ids.push(t.id);
    t.fontName = { family, style: "Regular" };
    t.fontSize = size;
    t.lineHeight = { unit: "PERCENT", value: 130 };
    t.characters = s;
    t.fills = [paint(key)];
    p.appendChild(t);
    return t;
  }
  const sheet = await figma.getNodeByIdAsync(S.assets.wardrobe);
  const hash = sheet.fills.find((p) => p.type === "IMAGE").imageHash;
  const names = [
    "Blazer de linho",
    "Regata canelada",
    "Calça alfaiataria",
    "Mocassim de couro",
    "Camisa de algodão",
    "Jeans reto",
    "Vestido midi",
    "Bolsa de couro",
    "Tricô essencial",
    "Calça ampla",
    "Tênis minimalista",
    "Trench coat",
  ];
  const colors = [
    "Oliva · M",
    "Marfim · M",
    "Areia · M",
    "Café · 37",
    "Branco · M",
    "Azul · 38",
    "Terracota · M",
    "Caramelo",
    "Aveia · M",
    "Preto · 38",
    "Branco · 37",
    "Camel · M",
  ];
  for (let i = 0; i < 12; i++) {
    const c = figma.createComponent();
    ids.push(c.id);
    c.name = "MOVRA/Peça/" + names[i];
    c.description = "Foto ilustrativa recortada da prancha do acervo MOVRA.";
    c.resize(160, 160);
    c.setBoundVariable("cornerRadius", vars.radius);
    c.fills = [
      {
        type: "IMAGE",
        imageHash: hash,
        scaleMode: "CROP",
        imageTransform: [
          [0.25, 0, (i % 4) / 4],
          [0, 1 / 3, Math.floor(i / 4) / 3],
        ],
      },
    ];
    page.appendChild(c);
    c.x = 100 + (i % 6) * 210;
    c.y = 1000 + Math.floor(i / 6) * 240;
    photos[i] = c.id;
    const card = figma.createComponent();
    ids.push(card.id);
    card.name = "MOVRA/Card/" + names[i];
    card.description = "Card reutilizável do guarda-roupa e catálogo.";
    card.layoutMode = "VERTICAL";
    card.itemSpacing = 7;
    card.resize(165, 220);
    card.primaryAxisSizingMode = "AUTO";
    card.counterAxisSizingMode = "FIXED";
    card.fills = [];
    const inst = c.createInstance();
    ids.push(inst.id);
    card.appendChild(inst);
    inst.resize(165, 165);
    const t = text(card, names[i], 13);
    t.resize(165, 18);
    t.textAutoResize = "HEIGHT";
    text(card, colors[i], 12, "muted");
    page.appendChild(card);
    card.x = 100 + (i % 6) * 210;
    card.y = 1550 + Math.floor(i / 6) * 280;
    cards[i] = card.id;
  }
  for (let active = 0; active < 2; active++)
    for (const [i, key] of [
      "home",
      "wardrobe",
      "looks",
      "fitting",
      "profile",
    ].entries()) {
      const c = figma.createComponent();
      ids.push(c.id);
      c.name = "MOVRA/Tab/" + key + "/" + (active ? "active" : "default");
      c.description =
        "Aba inferior de aplicativo com alvo de toque de 64 × 60.";
      c.layoutMode = "VERTICAL";
      c.resize(64, 60);
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "FIXED";
      c.primaryAxisAlignItems = "CENTER";
      c.counterAxisAlignItems = "CENTER";
      c.itemSpacing = 5;
      c.fills = [];
      const hex = active ? "#515F46" : "#6E756A";
      const icon = figma.createNodeFromSvg(
        '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="' +
          hex +
          '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
          icons[key] +
          "</svg>",
      );
      ids.push(icon.id, ...icon.findAll(() => true).map((n) => n.id));
      c.appendChild(icon);
      const t = text(
        c,
        ["Início", "Armário", "Looks", "Provador", "Perfil"][i],
        10,
        active ? "olive" : "muted",
      );
      t.textStyleId = S.styles.small;
      t.fontSize = 10;
      page.appendChild(c);
      c.x = 100 + i * 90;
      c.y = 2200 + active * 100;
      tabs[key + "/" + active] = c.id;
    }
  return {
    createdNodeIds: ids,
    photos,
    cards,
    tabs,
    hashes: { wardrobe: hash },
    counts: { photoComponents: 12, cardComponents: 12, tabComponents: 10 },
  };
}
const S = await criarFundamentos();
const A = await criarComponentes(S);
const page = figma.createPage();
page.name = "MOVRA · App e protótipo";
await figma.setCurrentPageAsync(page);
await Promise.all(
  [
    { family: "DM Sans", style: "Regular" },
    { family: "DM Sans", style: "Medium" },
    { family: "DM Sans", style: "SemiBold" },
    { family: "Italiana", style: "Regular" },
  ].map((f) => figma.loadFontAsync(f)),
);
const v = {};
await Promise.all(
  Object.entries(S.variables).map(
    async ([k, id]) => (v[k] = await figma.variables.getVariableByIdAsync(id)),
  ),
);
const comps = {};
await Promise.all(
  [
    ...Object.entries(A.cards).map(([k, id]) => ["card" + k, id]),
    ...Object.entries(A.photos).map(([k, id]) => ["photo" + k, id]),
    ...Object.entries(A.tabs),
    ...Object.entries(S.components).map(([k, o]) => [k, o.id]),
  ].map(async ([k, id]) => (comps[k] = await figma.getNodeByIdAsync(id))),
);
const hashes = {};
await Promise.all(
  Object.entries(S.assets).map(async ([k, id]) => {
    const n = await figma.getNodeByIdAsync(id);
    hashes[k] = n.fills.find((f) => f.type === "IMAGE").imageHash;
  }),
);
const ids = [],
  links = [],
  screens = {},
  checks = [];
const paint = (k) =>
  figma.variables.setBoundVariableForPaint(
    { type: "SOLID", color: { r: 0, g: 0, b: 0 } },
    "color",
    v[k],
  );
function made(n) {
  ids.push(n.id);
  return n;
}
function frame(p, name, w, h, dir = "VERTICAL", bg = null, gap = 12, pad = 0) {
  const n = made(figma.createFrame());
  n.layoutMode = dir;
  n.name = name;
  n.fills = bg ? [paint(bg)] : [];
  n.itemSpacing = gap;
  n.resize(w, h || 10);
  n.counterAxisSizingMode = dir === "HORIZONTAL" && !h ? "AUTO" : "FIXED";
  n.primaryAxisSizingMode = dir === "HORIZONTAL" || h ? "FIXED" : "AUTO";
  n.paddingLeft = n.paddingRight = n.paddingTop = n.paddingBottom = pad;
  if (gap === 12) n.setBoundVariable("itemSpacing", v.gap);
  if (pad === 24) {
    for (const k of [
      "paddingLeft",
      "paddingRight",
      "paddingTop",
      "paddingBottom",
    ])
      n.setBoundVariable(k, v.pad);
  }
  if (p) p.appendChild(n);
  return n;
}
function text(
  p,
  s,
  size = 14,
  color = "ink",
  w = 342,
  font = "DM Sans",
  weight = "Regular",
) {
  const t = made(figma.createText());
  t.name = s.replace(/\n/g, " ").slice(0, 50);
  t.fontName = { family: font, style: weight };
  t.textStyleId = S.styles[size >= 32 ? "title" : size < 14 ? "small" : "body"];
  t.fontName = { family: font, style: weight };
  t.fontSize = size;
  t.lineHeight = { unit: "PERCENT", value: size >= 30 ? 112 : 140 };
  t.characters = s;
  t.fills = [paint(color)];
  t.resize(w, 20);
  t.textAutoResize = "HEIGHT";
  p.appendChild(t);
  return t;
}
function icon(p, key, color = "ink", size = 22) {
  const colors = {
    ink: "#20251E",
    olive: "#515F46",
    muted: "#6E756A",
    white: "#FFFFFF",
    terra: "#B36A49",
  };
  const s = (icons[key] || icons.arrow).replace(/var\(--paper\)/g, "#F7F5F0");
  const n = made(
    figma.createNodeFromSvg(
      '<svg xmlns="http://www.w3.org/2000/svg" width="' +
        size +
        '" height="' +
        size +
        '" viewBox="0 0 24 24" fill="none" stroke="' +
        colors[color] +
        '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' +
        s +
        "</svg>",
    ),
  );
  ids.push(...n.findAll(() => true).map((c) => c.id));
  p.appendChild(n);
  return n;
}
function hit(node, target) {
  links.push({ node: node.id, target });
  return node;
}
function button(p, label, target, style = "primary", width = 342) {
  const n = made(comps[style].createInstance());
  p.appendChild(n);
  n.resize(width, 52);
  n.setProperties({ [S.components[style].label]: label });
  if (target) hit(n, target);
  return n;
}
function pill(p, label, selected = false, target = null, width = 100) {
  const n = frame(
    p,
    "Filtro / " + label,
    width,
    38,
    "HORIZONTAL",
    selected ? "olive" : "pale",
    0,
    0,
  );
  n.primaryAxisAlignItems = "CENTER";
  n.counterAxisAlignItems = "CENTER";
  n.setBoundVariable("cornerRadius", v.pill);
  const t = text(n, label, 12, selected ? "white" : "olive", width - 16);
  t.textAlignHorizontal = "CENTER";
  if (target) hit(n, target);
  return n;
}
function photo(p, key, w, h) {
  const n = made(figma.createFrame());
  n.name = "Foto / " + key;
  n.resize(w, h);
  n.cornerRadius = 16;
  n.setBoundVariable("cornerRadius", v.radius);
  const cropH = Math.min(1, (h / w) * (2 / 3));
  const offset = key.startsWith("look-") ? 0 : Math.min(0.06, 1 - cropH);
  n.fills = [
    {
      type: "IMAGE",
      imageHash: hashes[key],
      scaleMode: "CROP",
      imageTransform: [
        [1, 0, 0],
        [0, cropH, offset],
      ],
    },
  ];
  p.appendChild(n);
  return n;
}
function garment(p, index, w = 342, h = 280) {
  const n = made(comps["photo" + index].createInstance());
  p.appendChild(n);
  n.resize(w, h);
  return n;
}
function card(p, index, target = "garment") {
  const n = made(comps["card" + index].createInstance());
  p.appendChild(n);
  if (target) hit(n, target);
  return n;
}
function row(p, gap = 12, w = 342, h = null, bg = null, pad = 0) {
  return frame(p, "Linha", w, h, "HORIZONTAL", bg, gap, pad);
}
function heading(p, kicker, title, desc) {
  text(p, kicker.toUpperCase(), 11, "olive");
  text(p, title, 32, "ink", 342, "Italiana");
  if (desc) text(p, desc, 14, "muted");
}
function field(p, label, value, small = false) {
  const w = small ? 165 : 342;
  const n = frame(p, "Campo / " + label, w, null, "VERTICAL", null, 7);
  text(n, label, 12, "muted", w);
  const box = frame(n, "Valor", w, 50, "HORIZONTAL", "white", 0, 14);
  box.counterAxisAlignItems = "CENTER";
  box.cornerRadius = 12;
  box.strokes = [paint("line")];
  text(box, value, 15, "ink", w - 28);
  return n;
}
function menu(p, title, subtitle, target, ico) {
  const n = frame(p, "Menu / " + title, 342, 78, "HORIZONTAL", "white", 12, 14);
  n.cornerRadius = 14;
  n.counterAxisAlignItems = "CENTER";
  if (ico) icon(n, ico, "olive");
  const col = frame(n, "Texto", 252, null, "VERTICAL", null, 3);
  text(col, title, 14, "ink", 252, "DM Sans", "Medium");
  if (subtitle) text(col, subtitle, 12, "muted", 252);
  icon(n, "chevron", "muted", 16);
  if (target) hit(n, target);
  return n;
}
function shell(key, name, active = null, back = null, footer = null) {
  const idx = Object.keys(screens).length;
  const f = frame(null, name, 390, 844, "VERTICAL", "paper", 0);
  page.appendChild(f);
  f.x = 100 + (idx % 6) * 470;
  f.y = 180 + Math.floor(idx / 6) * 960;
  f.clipsContent = true;
  f.cornerRadius = 28;
  screens[key] = { id: f.id, name };
  const status = frame(f, "Barra de status", 390, 44, "HORIZONTAL", null, 0, 0);
  status.paddingLeft = status.paddingRight = 24;
  status.primaryAxisAlignItems = "SPACE_BETWEEN";
  status.counterAxisAlignItems = "CENTER";
  text(status, "9:41", 13, "ink", 80, "DM Sans", "Medium");
  const sr = row(status, 6, 68, 20);
  sr.counterAxisAlignItems = "CENTER";
  text(sr, "•••  ▰", 13, "ink", 68);
  const top = frame(f, "Cabeçalho do app", 390, 56, "HORIZONTAL", null, 0, 0);
  top.paddingLeft = top.paddingRight = 24;
  top.primaryAxisAlignItems = "SPACE_BETWEEN";
  top.counterAxisAlignItems = "CENTER";
  if (back) {
    const b = frame(top, "Voltar", 44, 44, "HORIZONTAL", null, 0);
    b.primaryAxisAlignItems = "CENTER";
    b.counterAxisAlignItems = "CENTER";
    const i = icon(b, "arrow");
    i.rotation = 180;
    hit(b, back);
    text(
      top,
      name.split(" · ").slice(1).join(" · ") || "MOVRA",
      15,
      "ink",
      230,
      "DM Sans",
      "Medium",
    );
  } else {
    text(top, "MOVRA", 25, "ink", 230, "Italiana");
    const b = frame(top, "Notificações", 40, 40, "HORIZONTAL", "pale", 0);
    b.cornerRadius = 20;
    b.primaryAxisAlignItems = "CENTER";
    b.counterAxisAlignItems = "CENTER";
    icon(b, "bell", "olive", 20);
    hit(b, "profile");
  }
  const bottomH = active ? 82 : footer ? 96 : 0;
  const viewport = frame(
    f,
    "Conteúdo rolável",
    390,
    844 - 100 - bottomH,
    "VERTICAL",
    null,
    0,
  );
  viewport.clipsContent = true;
  viewport.overflowDirection = "VERTICAL";
  const body = frame(viewport, "Conteúdo", 390, null, "VERTICAL", null, 16, 24);
  body.paddingTop = 16;
  body.paddingBottom = 28;
  if (active) {
    const nav = frame(
      f,
      "Navegação inferior",
      390,
      82,
      "HORIZONTAL",
      "white",
      0,
    );
    nav.paddingLeft = nav.paddingRight = 22;
    nav.paddingTop = 6;
    nav.paddingBottom = 16;
    nav.primaryAxisAlignItems = "SPACE_BETWEEN";
    nav.strokes = [paint("line")];
    nav.strokeWeight = 1;
    for (const key of ["home", "wardrobe", "looks", "fitting", "profile"]) {
      const n = made(
        comps[key + "/" + (active === key ? 1 : 0)].createInstance(),
      );
      nav.appendChild(n);
      hit(
        n,
        key === "wardrobe"
          ? "wardrobe"
          : key === "looks"
            ? "looks"
            : key === "fitting"
              ? "fitting"
              : key === "profile"
                ? "profile"
                : "home",
      );
    }
  }
  if (footer) {
    const foot = frame(
      f,
      "Ação principal",
      390,
      96,
      "VERTICAL",
      "paper",
      0,
      24,
    );
    foot.paddingTop = 12;
    button(foot, footer.label, footer.target, footer.style || "primary");
  }
  return { f, body, viewport };
}
const cover = frame(
  null,
  "MOVRA / Guia do protótipo",
  2740,
  88,
  "HORIZONTAL",
  null,
  30,
);
page.appendChild(cover);
cover.x = 100;
cover.y = 40;
cover.counterAxisAlignItems = "CENTER";
text(cover, "MOVRA / App mobile", 40, "ink", 700, "Italiana");
text(
  cover,
  "18 telas editáveis · 390 × 844\nInicie em “01 · Boas-vindas” e toque em Começar.",
  15,
  "muted",
  1000,
);

let s;
