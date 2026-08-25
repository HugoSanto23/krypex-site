# Krypex — Website

Site institucional one-page da **Krypex**, bilingue (PT/EN).

Site estático — apenas HTML, CSS e JavaScript. Sem build, sem dependências, sem npm install.

## Estrutura

```
krypex-site/
├── index.html      Estrutura e todo o conteúdo (PT e EN)
├── styles.css      Estilos, cores e responsividade
├── script.js       Troca de idioma, menu mobile, scrollspy
├── .gitignore
└── README.md
```

## Como abrir localmente

Basta abrir o `index.html` no browser (duplo clique).

Para uma experiência melhor durante o desenvolvimento, no VS Code instala a extensão **Live Server**, clica com o botão direito no `index.html` e escolhe *Open with Live Server* — a página recarrega sozinha sempre que gravas.

## O que editar primeiro

| O quê | Onde | Procura por |
|---|---|---|
| Nomes e funções da equipa | `index.html` | `[Nome]` / secção `#equipa` |
| Email de contacto | `index.html` | `hugosanto2306@gmail.com` |
| Cor de destaque | `styles.css` | `--accent` |
| Textos PT | `index.html` | `class="lang-pt"` |
| Textos EN | `index.html` | `class="lang-en"` |

As secções que ainda precisam de decisão estão marcadas com comentários `<!-- TODO: ... -->` no HTML.

### Como funciona o bilingue

Cada texto existe duas vezes no HTML:

```html
<span class="lang-pt">Falar connosco</span>
<span class="lang-en">Get in touch</span>
```

O botão PT/EN muda o atributo `data-lang` no `<html>`, e o CSS esconde a versão que não está ativa. Ao adicionares texto novo, lembra-te de escrever sempre as duas versões.

### Como mudar as cores

Todas as cores são variáveis CSS no topo do `styles.css`. Muda o `--accent` no bloco `:root` (tema claro) e no bloco do tema escuro — o resto do site acompanha automaticamente.

O site tem tema claro e escuro e segue a preferência do sistema do visitante.

## Publicar online

Sendo um site estático, tens opções gratuitas:

**GitHub Pages** — no repositório: *Settings → Pages → Source: Deploy from a branch → main / (root)*. Fica em `https://<utilizador>.github.io/<repositorio>/`.

**Netlify** ou **Vercel** — liga a conta ao GitHub, escolhe o repositório e faz deploy. Não é preciso configurar build; é só apontar para a raiz do projeto.

Qualquer uma destas faz deploy automático a cada push.

## Git — primeiros comandos

```bash
git init
git add .
git commit -m "Primeira versão do site da Krypex"
git branch -M main
git remote add origin https://github.com/<utilizador>/<repositorio>.git
git push -u origin main
```

---

**Estado atual:** v0.1 — foco da empresa ainda em definição. As três áreas em avaliação (aplicações web, produtos com IA, projetos futuros) estão assinaladas no site com o respetivo estado.
