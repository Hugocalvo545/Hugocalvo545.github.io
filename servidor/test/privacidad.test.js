// Comprobaciones de la política de privacidad (privacidad.html y docs/politica-privacidad.md):
// las anclas que enlaza marketing-ops existen, todos los enlaces internos llevan a algún sitio,
// no hay rayas y el Markdown dice exactamente lo mismo que el HTML.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../../privacidad.html", import.meta.url), "utf8");
const md = readFileSync(new URL("../../docs/politica-privacidad.md", import.meta.url), "utf8");

// Las que enlazan los correos, los formularios y la configuración de marketing-ops.
const ANCLAS = [
  "responsable", "contacto", "auditoria", "clientes", "prospeccion", "visitas", "busquedas",
  "cookies", "encargados", "transferencias", "ia", "conservacion", "derechos", "seguridad",
];

const main = html.slice(html.indexOf('<main id="contenido">'), html.indexOf("</main>"));
const idsHtml = [...main.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((id) => id !== "contenido" && id !== "titulo");
const idsMd = [...md.matchAll(/<a id="([^"]+)"><\/a>/g)].map((m) => m[1]);

test("cada ancla pedida existe una sola vez en el HTML y en el Markdown", () => {
  for (const ancla of ANCLAS) {
    assert.equal(idsHtml.filter((id) => id === ancla).length, 1, `HTML: #${ancla}`);
    assert.equal(idsMd.filter((id) => id === ancla).length, 1, `Markdown: #${ancla}`);
  }
  assert.deepEqual(idsHtml, idsMd, "las mismas anclas y en el mismo orden");
  assert.equal(new Set(idsHtml).size, idsHtml.length, "sin ids repetidos");
});

test("las anclas son las de los títulos de cada apartado", () => {
  for (const ancla of ANCLAS) {
    assert.match(main, new RegExp(`<h2 id="${ancla}">`), `#${ancla} va en su <h2>`);
  }
});

test("todos los enlaces internos llevan a un ancla que existe", () => {
  const todos = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, destino] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(todos.has(destino), `HTML: #${destino} no existe`);
  }
  for (const [, destino] of md.matchAll(/\]\(#([^)]+)\)/g)) {
    assert.ok(idsMd.includes(destino), `Markdown: #${destino} no existe`);
  }
});

test("sin rayas ni guiones largos", () => {
  for (const [nombre, texto] of [["HTML", html], ["Markdown", md]]) {
    // U+2014 (raya) y U+2013 (guion largo), por su código para que este fichero no los lleve.
    const rayas = new RegExp(`[${String.fromCharCode(0x2014, 0x2013)}]`);
    assert.doesNotMatch(texto, rayas, `${nombre} tiene una raya`);
  }
});

test("el Markdown dice lo mismo que el HTML", () => {
  assert.deepEqual(palabras(textoDeHtml(main)), palabras(textoDeMd(md)));
});

test("los mismos TODO(hugo) en los dos", () => {
  const cuenta = (t) => (t.match(/TODO\(hugo\)/g) ?? []).length;
  assert.ok(cuenta(html) > 0);
  assert.equal(cuenta(html), cuenta(md));
});

test("la fecha de última actualización es una fecha real, sin TODO", () => {
  const fecha = "Última actualización: 13 de diciembre de 2026";
  assert.ok(html.includes(`<p class="fecha">${fecha}</p>`), "HTML: fecha de publicación");
  assert.match(md, new RegExp(`^${fecha}\\r?$`, "m"), "Markdown: fecha de publicación");
});

function textoDeHtml(fragmento) {
  return fragmento
    .replace(/<p class="eyebrow">[\s\S]*?<\/p>/, "")
    // Las etiquetas de dentro de una frase se quitan sin dejar hueco («<a>x</a>,» es «x,»).
    .replace(/<\/?(a|strong)\b[^>]*>/g, "")
    .replace(/<[^>]+>/g, " ");
}

function textoDeMd(texto) {
  return texto
    .split(/\r?\n/)
    .filter((linea) => !/^<a id="[^"]+"><\/a>$/.test(linea) && !/^\|[-|\s]+\|$/.test(linea))
    .join("\n")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/^#+\s/gm, "")
    .replace(/^\s*-\s/gm, "")
    .replace(/\|/g, " ");
}

function palabras(texto) {
  return texto.split(/\s+/).filter(Boolean);
}
