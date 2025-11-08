# NFork

**Fork food like code.** A playful, open standard + toolkit for versioning, remixing, and shipping recipes, menus, and meal plans.

---

## 🔥 Elevator Pitch
Food evolves through remixing. NFork makes that explicit: clone a recipe, tweak it, open a pull‑request for taste, and ship a new release of dinner. It’s Git workflows for kitchens.

---

## ✨ Core Ideas
- **Recipes as code**: human‑readable YAML with semantic fields and units.
- **Fork/PR taste loop**: propose changes (spice levels, macros, allergens) and review with Comments/Taste Notes.
- **Kitchen CI**: optional checkers for units, allergens, nutrition, budget, and prep time.
- **Menu builds**: compose recipes into weekly plans, export to PDF/Markdown/Shopping list.
- **Provenance**: every recipe tracks lineage: who forked what, when, and why.

---

## 📦 Repo Structure
```
NFork/
├─ README.md
├─ LICENSE
├─ nfork.schema.yaml
├─ examples/
│  ├─ carbonara.recipe.yaml
│  └─ vegan-ramen.recipe.yaml
├─ menus/
│  └─ week-01.menu.yaml
├─ tools/
│  ├─ node-cli/
│  │  ├─ package.json
│  │  └─ index.js
│  └─ python-lib/
│     ├─ pyproject.toml
│     └─ nfork/__init__.py
└─ .github/
   ├─ ISSUE_TEMPLATE.md
   ├─ PULL_REQUEST_TEMPLATE.md
   └─ workflows/ci.yml
```

---

## 🧠 Recipe Spec (v0.1)
```yaml
# *.recipe.yaml
id: pasta-carbonara
name: Pasta Carbonara
version: 1.1.0
origin:
  source_repo: https://github.com/you/NFork
  fork_of: pasta-carbonara@1.0.0
metadata:
  cuisine: Italian
  tags: [quick, comfort]
  servings: 2
  time:
    prep_min: 10
    cook_min: 15
  allergens: [egg, dairy, gluten]
  nutrition_per_serving:
    calories: 650
    protein_g: 30
    fat_g: 28
    carbs_g: 65
ingredients:
  - item: spaghetti
    qty: 200
    unit: g
  - item: guanciale
    qty: 100
    unit: g
  - item: egg yolks
    qty: 3
    unit: pcs
  - item: pecorino romano, grated
    qty: 60
    unit: g
  - item: black pepper, freshly ground
    qty: 2
    unit: tsp
steps:
  - Boil pasta in salted water until al dente.
  - Render guanciale until crisp; reserve fat.
  - Temper yolks with pecorino + pepper; loosen with pasta water.
  - Toss pasta off heat with yolk mixture + guanciale fat; finish with guanciale.
notes:
  - No cream. Adjust pepper to taste.
  - Save extra pasta water for texture.
changelog:
  - version: 1.1.0
    changes: Increased pepper, clarified tempering step.
```

### Menu Spec (v0.1)
```yaml
# *.menu.yaml
id: week-01
name: Week 01 Menu
recipes:
  - id: pasta-carbonara@1.1.0
  - id: vegan-ramen@0.9.0
shopping_list:
  merge_duplicates: true
exports:
  formats: [pdf, md]
```

---

## 🚀 Quickstart (Node CLI)
1) **Install** (local dev):
```bash
cd tools/node-cli
npm i
npm link   # so you can run `nfork`
```
2) **Init a kitchen**:
```bash
nfork init  # creates recipes/, menus/ and example files
```
3) **Validate a recipe**:
```bash
nfork validate examples/carbonara.recipe.yaml
```
4) **Fork & bump version**:
```bash
nfork fork examples/carbonara.recipe.yaml --to recipes/my-carbonara.recipe.yaml --minor
```
5) **Build a shopping list from a menu**:
```bash
nfork build menus/week-01.menu.yaml --out dist/
```

> Alternative: use the **Python lib** in `tools/python-lib` to parse, validate, and export.

---

## ✅ Schema (abridged JSON Schema)
```yaml
$schema: "https://json-schema.org/draft/2020-12/schema"
title: NFork Recipe
type: object
required: [id, name, version, ingredients, steps]
properties:
  id: { type: string, pattern: "^[a-z0-9-]+$" }
  name: { type: string }
  version: { type: string, pattern: "^\d+\.\d+\.\d+$" }
  origin:
    type: object
    properties:
      source_repo: { type: string }
      fork_of: { type: string }
  metadata:
    type: object
    properties:
      cuisine: { type: string }
      tags: { type: array, items: { type: string } }
      servings: { type: integer, minimum: 1 }
      time:
        type: object
        properties:
          prep_min: { type: integer, minimum: 0 }
          cook_min: { type: integer, minimum: 0 }
      allergens: { type: array, items: { type: string } }
      nutrition_per_serving:
        type: object
        properties:
          calories: { type: number }
          protein_g: { type: number }
          fat_g: { type: number }
          carbs_g: { type: number }
  ingredients:
    type: array
    items:
      type: object
      required: [item, qty, unit]
      properties:
        item: { type: string }
        qty: { type: number }
        unit: { type: string }
  steps: { type: array, items: { type: string }, minItems: 1 }
  notes: { type: array, items: { type: string } }
  changelog:
    type: array
    items:
      type: object
      properties:
        version: { type: string }
        changes: { type: string }
```

---

## 🧪 Kitchen CI (optional)
- **Validate units** (no bare numbers),
- **Allergen diff** on PRs (surface newly introduced allergens),
- **Macro budget** checker (stay within calories/protein targets),
- **Prep‑time SLA** (e.g., fail if >30 min for "quick" tag).

> Add a `.github/workflows/ci.yml` to run `nfork validate` on PRs.

---

## 🤝 Contributing
1. Fork the repo, create a feature branch.
2. Add/modify recipes or tooling.
3. Run validation and format YAML.
4. Open a PR with **Taste Notes**: what changed and why.

---

## 🗺️ Roadmap
- v0.1: schema + minimal CLI + examples ✔️
- v0.2: PDF/MD exporters for menus
- v0.3: Nutrition auto‑calc via ingredient DB
- v0.4: Web UI for visual diffing of steps/ingredients
- v0.5: "Kitchen Cloud" – shareable recipe registry

---

## 📣 Branding
- **Name**: NFork
- **Tagline**: Fork food like code.
- **Emoji**: 🍴
- **Colors**: Black/White + Accent (#FF6A3D)
- **Mark**: Monospace **N** merged with a fork tine (SVG TBD).

---

## 📝 License
MIT (or CC BY‑SA for recipes—your call). Add dual‑license notes if needed.

---

## 📄 ISSUE & PR Templates
```md
<!-- .github/ISSUE_TEMPLATE.md -->
**What changed?**
- 

**Why? Taste Notes**
- 

**Checks**
- [ ] Valid schema
- [ ] Allergen review
- [ ] Time fits tags
```
```md
<!-- .github/PULL_REQUEST_TEMPLATE.md -->
### Summary

### Taste Notes

### Screenshots / Outputs

### Checks
- [ ] `nfork validate` passes
```
