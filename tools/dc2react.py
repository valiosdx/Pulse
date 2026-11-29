#!/usr/bin/env python3
"""Convert the Mashraf design canvas (.dc.html artboards) into React screens.

Usage:
    python3 tools/dc2react.py <design-project-dir> [--out src]

<design-project-dir> is the `project/` folder of the design canvas
(it holds canvas.json and one <Name>.dc.html per artboard).

For each phone artboard the script writes:
    src/screens/<Name>.jsx   React class component (logic kept as designed)
    src/screens/<Name>.css   screen-only CSS rules, scoped to .s-<Name>
and it rewrites src/routes.generated.js (route path, title, lazy import).

Shared building blocks live in src/components and src/lib and are NOT
generated: Screen (phone frame), DcLink (artboard links -> router links)
and DCLogic (the designer's logic base class on React.Component).

CSS rules that every artboard repeats stay in src/styles/global.css.
"""
import html
import json
import re
import sys
from pathlib import Path

# Artboards that are design documentation, not app screens.
DOC_BOARDS = {"PetaFitur", "ArahDesain"}

# Artboards removed from the app by owner decision (November 2026).
REMOVED = {"ModeTidur", "LupaPassword"}

# Hand-written screens that have no artboard: (name, title, board label).
EXTRA = [("KodeMasuk", "Kode masuk", "Kode masuk dari email")]

# A screen file whose first line does not start with this marker was
# edited by hand. The converter never overwrites it.
GENERATED_MARK = "// Generated from the design artboard"

# The launch screen of the canvas is the app's home route.
HOME = "BerandaTamu"

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
        "meta", "source", "track", "wbr"}

ATTR_RENAME = {
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex",
    "readonly": "readOnly", "maxlength": "maxLength", "minlength": "minLength",
    "autocomplete": "autoComplete", "autofocus": "autoFocus",
    "inputmode": "inputMode", "enterkeyhint": "enterKeyHint",
    "spellcheck": "spellCheck", "colspan": "colSpan", "rowspan": "rowSpan",
    "datetime": "dateTime", "srcset": "srcSet", "crossorigin": "crossOrigin",
    "contenteditable": "contentEditable", "viewbox": "viewBox",
}

# Rules found on (almost) every artboard; they live in global.css.
COMMON_CSS = {
    "body{margin:0}",
    "::selection{background:#A4D3AB;color:#0A2418}",
    "button{cursor:pointer}",
    "@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}}",
    "a{color:#0B6E49;text-underline-offset:3px}a:hover{color:#13261E}",
    ":focus-visible{outline:3px solid #0B6E49;outline-offset:2px;border-radius:8px}",
    "@keyframes napas{0%,100%{transform:scale(.6);opacity:.55}50%{transform:scale(1);opacity:1}}",
    "button,input,textarea,select{font-family:inherit;font-size:inherit}",
    "button,input,textarea{font-family:inherit;font-size:inherit}",
    "input::placeholder,textarea::placeholder{color:#6B7C73;opacity:1}",
    "input,textarea{caret-color:#0B6E49}",
    "@keyframes kedip{0%,100%{opacity:.35}50%{opacity:1}}",
}


def kebab(name):
    s = re.sub(r"(?<=[a-z])(?=[A-Z0-9])|(?<=[0-9])(?=[A-Za-z])", "-", name)
    return s.lower()


def route_for(name):
    if name == HOME:
        return "/"
    if name == "Main":
        return "/beranda"
    return "/" + kebab(name)


# ---------------------------------------------------------------- parsing

TOKEN = re.compile(
    r"<!--.*?-->"
    r"|<(?P<close>/)?(?P<tag>[A-Za-z][A-Za-z0-9-]*)(?P<attrs>(?:\s+[^\s=/>]+(?:\s*=\s*(?:\"[^\"]*\"|'[^']*'|[^\s>]+))?)*)\s*(?P<self>/)?>",
    re.S,
)
ATTR = re.compile(r"([^\s=/>]+)(?:\s*=\s*(\"[^\"]*\"|'[^']*'|[^\s>]+))?")


class Node:
    def __init__(self, tag, attrs=None, text=None):
        self.tag, self.attrs, self.text, self.children = tag, attrs or [], text, []


def parse(markup):
    root = Node("#root")
    stack = [root]
    pos = 0
    for m in TOKEN.finditer(markup):
        if m.start() > pos:
            stack[-1].children.append(Node("#text", text=markup[pos:m.start()]))
        pos = m.end()
        if m.group(0).startswith("<!--"):
            continue
        tag = m.group("tag")
        if m.group("close"):
            while len(stack) > 1:
                n = stack.pop()
                if n.tag == tag:
                    break
            continue
        attrs = []
        for a in ATTR.finditer(m.group("attrs") or ""):
            val = a.group(2)
            if val is not None and val[:1] in "\"'":
                val = val[1:-1]
            attrs.append((a.group(1), None if val is None else html.unescape(val)))
        n = Node(tag, attrs)
        stack[-1].children.append(n)
        if not m.group("self") and tag.lower() not in VOID:
            stack.append(n)
    if pos < len(markup):
        stack[-1].children.append(Node("#text", text=markup[pos:]))
    return root


# ---------------------------------------------------------------- emitting

HOLE = re.compile(r"\{\{\s*(.*?)\s*\}\}")
LITERAL = re.compile(r"^(true|false|null|-?\d+(\.\d+)?|'[^']*'|\"[^\"]*\")$")


def hole_expr(path, scope):
    path = path.strip()
    if LITERAL.match(path):
        return path
    head, *rest = path.split(".")
    if head in scope or head == "$index":
        base = head
    else:
        base = "__v." + head
    return base + "".join("?." + r for r in rest)


def only_hole(value):
    m = HOLE.fullmatch(value.strip())
    return m.group(1) if m else None


def interp(value, scope):
    parts, pos = [], 0
    for m in HOLE.finditer(value):
        parts.append(value[pos:m.start()].replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${"))
        parts.append("${" + hole_expr(m.group(1), scope) + " ?? ''}")
        pos = m.end()
    parts.append(value[pos:].replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${"))
    return "`" + "".join(parts) + "`"


def split_css(decls):
    out, depth, cur = [], 0, ""
    for ch in decls:
        if ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
        if ch == ";" and depth == 0:
            out.append(cur)
            cur = ""
        else:
            cur += ch
    out.append(cur)
    return [d.strip() for d in out if d.strip()]


def css_prop(prop):
    prop = prop.strip()
    if prop.startswith("--"):
        return json.dumps(prop)
    if prop.startswith("-"):
        prop = prop[1:]
        prop = prop[0].upper() + prop[1:]
    return re.sub(r"-([a-z])", lambda m: m.group(1).upper(), prop)


def style_obj(css, strip=(), scope=frozenset()):
    items = []
    for d in split_css(css):
        if ":" not in d:
            continue
        p, val = d.split(":", 1)
        val = val.strip()
        if p.strip() in strip:
            continue
        h = only_hole(val)
        if h is not None:
            items.append(f"{css_prop(p)}: {hole_expr(h, scope)}")
        elif HOLE.search(val):
            items.append(f"{css_prop(p)}: {interp(val, scope)}")
        else:
            items.append(f"{css_prop(p)}: {json.dumps(val, ensure_ascii=False)}")
    return "{ " + ", ".join(items) + " }"


def attr_name(name):
    low = name.lower()
    if low in ATTR_RENAME:
        return ATTR_RENAME[low]
    if low.startswith(("aria-", "data-")) or name.startswith("on"):
        return name
    if ":" in name:
        a, b = name.split(":", 1)
        return a + b[0].upper() + b[1:]
    return re.sub(r"-([a-z])", lambda m: m.group(1).upper(), name)


def emit_attrs(node, scope, strip_style=()):
    out = []
    tag = node.tag.lower()
    for name, val in node.attrs:
        if name.startswith("hint-"):
            continue
        rn = attr_name(name)
        if tag in ("input", "textarea", "select") and rn in ("value", "checked"):
            rn = "defaultValue" if rn == "value" else "defaultChecked"
        if val is None:
            out.append(rn)
            continue
        h = only_hole(val)
        if rn == "style":
            if h is not None:
                out.append(f"style={{{hole_expr(h, scope)}}}")
            else:
                out.append(f"style={{{style_obj(val, strip_style, scope)}}}")
        elif h is not None:
            out.append(f"{rn}={{{hole_expr(h, scope)}}}")
        elif HOLE.search(val):
            out.append(f"{rn}={{{interp(val, scope)}}}")
        else:
            out.append(f"{rn}={json.dumps(val, ensure_ascii=False)}")
    return out


def emit_text(text, scope):
    text = re.sub(r"\s+", " ", text)
    if not text:
        return ""
    out, pos = [], 0
    for m in HOLE.finditer(text):
        if m.start() > pos:
            out.append("{" + json.dumps(html.unescape(text[pos:m.start()]), ensure_ascii=False) + "}")
        out.append("{" + hole_expr(m.group(1), scope) + "}")
        pos = m.end()
    if pos < len(text):
        out.append("{" + json.dumps(html.unescape(text[pos:]), ensure_ascii=False) + "}")
    return "".join(out)


def is_artboard_link(node, scope):
    href = dict(node.attrs).get("href")
    if href is None:
        return False
    return href.endswith(".dc.html") or only_hole(href) is not None


def emit(node, scope, ind):
    pad = "  " * ind
    if node.tag == "#text":
        t = emit_text(node.text, scope)
        return pad + t if t else ""
    tag = node.tag
    attrs = dict(node.attrs)
    if tag == "sc-if":
        cond = hole_expr(only_hole(attrs["value"]), scope)
        body = emit_children(node, scope, ind + 2)
        return f"{pad}{{{cond} ? (\n{pad}  <>\n{body}\n{pad}  </>\n{pad}) : null}}"
    if tag == "sc-for":
        lst = hole_expr(only_hole(attrs["list"]), scope)
        var = attrs.get("as", "item")
        body = emit_children(node, scope | {var}, ind + 2)
        return (f"{pad}{{({lst} || []).map(({var}, $index) => (\n"
                f"{pad}  <React.Fragment key={{$index}}>\n{body}\n"
                f"{pad}  </React.Fragment>\n{pad}))}}")
    jtag = tag
    if tag.lower() == "a" and is_artboard_link(node, scope):
        jtag = "DcLink"
    a = emit_attrs(node, scope)
    open_ = f"<{jtag}" + ("" if not a else " " + " ".join(a))
    if tag.lower() in VOID or not node.children:
        return f"{pad}{open_} />"
    body = emit_children(node, scope, ind + 1)
    if not body.strip():
        return f"{pad}{open_} />"
    return f"{pad}{open_}>\n{body}\n{pad}</{jtag}>"


def emit_children(node, scope, ind):
    parts = [emit(c, scope, ind) for c in node.children]
    return "\n".join(p for p in parts if p.strip())


# ---------------------------------------------------------------- CSS

def scope_css(css, cls):
    """Prefix selectors of non-common rules with .<cls>."""
    keep = []
    for line in css.strip().split("\n"):
        line = line.strip()
        if line and line not in COMMON_CSS:
            keep.append(line)
    css = "\n".join(keep)
    out, i = [], 0
    while i < len(css):
        j = css.find("{", i)
        if j < 0:
            break
        sel = css[i:j].strip()
        depth, k = 1, j + 1
        while depth and k < len(css):
            depth += {"{": 1, "}": -1}.get(css[k], 0)
            k += 1
        block = css[j + 1:k - 1]
        if sel.startswith("@keyframes") or sel.startswith("@font-face"):
            out.append(f"{sel}{{{block}}}")
        elif sel.startswith("@"):
            out.append(f"{sel}{{{scope_css_raw(block, cls)}}}")
        elif sel == "body":
            pass
        else:
            out.append(f"{prefix(sel, cls)}{{{block}}}")
        i = k
    return "\n".join(out) + "\n"


def scope_css_raw(css, cls):
    out, i = [], 0
    while i < len(css):
        j = css.find("{", i)
        if j < 0:
            break
        sel = css[i:j].strip()
        k = css.find("}", j)
        out.append(f"{prefix(sel, cls)}{{{css[j + 1:k]}}}")
        i = k + 1
    return "".join(out)


def prefix(sel, cls):
    parts = []
    for s in sel.split(","):
        s = s.strip()
        if s in ("*", "html", "body"):
            parts.append(f".{cls}, .{cls} *" if s == "*" else f".{cls}")
        else:
            parts.append(f".{cls} {s}")
    return ",".join(parts)


# ---------------------------------------------------------------- per file

def convert(path, out_dir):
    name = path.name[: -len(".dc.html")]
    src = path.read_text()
    title = html.unescape(re.search(r"<title>(.*?)</title>", src, re.S).group(1).strip())
    css_m = re.search(r"<style>(.*?)</style>", src, re.S)
    css = css_m.group(1) if css_m else ""
    body = re.search(r"<x-dc>(.*)</x-dc>", src, re.S).group(1)
    body = re.sub(r"<helmet>.*?</helmet>", "", body, flags=re.S)
    script = re.search(r"data-dc-script[^>]*>(.*?)</script>", src, re.S).group(1).strip()

    tree = parse(body)
    roots = [c for c in tree.children if c.tag != "#text"]
    assert len(roots) == 1, f"{name}: expected one root element"
    root = roots[0]
    rstyle = dict(root.attrs).get("style", "")
    inner = emit_children(root, frozenset(), 4)
    screen_style = style_obj(rstyle, strip=("width", "height"))
    cls = "s-" + name

    head = "class Component extends DCLogic {"
    assert script.startswith(head) and script.endswith("}"), name
    logic = script[len(head):-1].rstrip()

    target = out_dir / "screens" / f"{name}.jsx"
    if target.exists() and not target.read_text().startswith(GENERATED_MARK):
        print(f"kept hand-edited screen {name}")
        return name, title

    jsx = f"""// Generated from the design artboard {path.name} by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './{name}.css';

export default class {name} extends DCLogic {{{logic}

  render() {{
    const __v = this.renderVals() || {{}};
    return (
      <Screen name="{name}" title={json.dumps(title, ensure_ascii=False)} style={{{screen_style}}}>
{inner}
      </Screen>
    );
  }}
}}
"""
    (out_dir / "screens" / f"{name}.jsx").write_text(jsx)
    (out_dir / "screens" / f"{name}.css").write_text(
        f"/* Screen-only rules from {path.name}, scoped to .{cls}. */\n" + scope_css(css, cls))
    return name, title


def main():
    args = sys.argv[1:]
    if not args:
        print(__doc__)
        sys.exit(1)
    proj = Path(args[0])
    out = Path(args[args.index("--out") + 1]) if "--out" in args else Path("src")
    (out / "screens").mkdir(parents=True, exist_ok=True)
    canvas = json.loads((proj / "canvas.json").read_text())
    order = [k for k in canvas["order"] if k.endswith(".dc.html")]
    # Order routes by the design's screen numbers (board titles start with them).
    def num(k):
        m = re.match(r"(\d+)", canvas["boards"][k].get("title", ""))
        return int(m.group(1)) if m else 999
    entries = []
    for key in sorted(order, key=num):
        name = key[: -len(".dc.html")]
        if name in DOC_BOARDS or name in REMOVED:
            continue
        n, title = convert(proj / key, out)
        entries.append((n, title, canvas["boards"][key].get("title", title)))
    entries += EXTRA
    lines = [
        "// Generated by tools/dc2react.py. One route per design artboard.",
        "import { lazy } from 'react';",
        "",
        "export const screens = [",
    ]
    for n, title, board in entries:
        lines.append(
            f"  {{ name: {json.dumps(n)}, path: {json.dumps(route_for(n))}, "
            f"title: {json.dumps(title, ensure_ascii=False)}, board: {json.dumps(board, ensure_ascii=False)}, "
            f"Component: lazy(() => import('./screens/{n}.jsx')) }},")
    lines += ["];", "", "export const pathFor = Object.fromEntries(screens.map((s) => [s.name, s.path]));", ""]
    (out / "routes.generated.js").write_text("\n".join(lines))
    print(f"converted {len(entries)} screens")


if __name__ == "__main__":
    main()
