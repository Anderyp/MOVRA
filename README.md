# MOVRA

Guarda-roupa digital, combinações e experiência de loja conectados pela Movra Station.

Frontend em HTML, CSS e JavaScript sem dependências. Reaproveita a demonstração do projeto de outubro de 2026, agora separada em áreas. A base foi preparada com assistência do Codex; as próximas contribuições devem ser implementadas, compreendidas e revisadas por seus autores reais.

## Executar

```bash
python3 -m http.server 8787 --directory frontend
```

Abra http://localhost:8787. Não exige instalação nem build.

## Jornadas

Boas-vindas, início, armário com busca/filtros/cadastro/favoritos, combinações com salvos, provador ilustrativo, perfil e conexão/seleção simuladas na Station. Dados persistem no navegador. Sem backend, autenticação real, IA de provador, estoque ou pedidos reais. Fotos locais têm limite de 3 MB.

## Arquivos

`frontend/src/app.js` concentra dados, navegação, eventos e interface compartilhada. Os arquivos `armario.js`, `looks.js`, `provador.js`, `perfil.js` e `station.js` concentram as respectivas telas e funções. Scripts clássicos carregam com defer na ordem de index.html e compartilham estado. CSS e fontes mantêm a identidade original.

[Pesquisa](docs/PESQUISA.md) · [Cinco contribuições](docs/CONTRIBUICOES.md) · [Validação](docs/VALIDACAO.md)

Figma: https://www.figma.com/design/rYn8ZFYI4NKv8DlSy70lGH

## App mobile e banco visual

A entrada `frontend/index.html` apresenta o app numa moldura mobile em telas grandes; `frontend/app.html` abre diretamente a interface responsiva. O banco de imagens fica em `frontend/banco-imagens/`, com filtros, download dos originais e metadados JSON (16 entradas, sendo 12 peças em uma única prancha).
