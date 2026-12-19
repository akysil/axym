# Engineering conventions

Follow the written rule when existing code differs. State each fact once and derive dependent definitions from it, for example types from a schema. Similarity alone does not justify a shared abstraction. Prefer an existing library operation when it fits.

## Units

A unit consists of an entry file and its supporting files. Units can nest. Keep each responsibility in the smallest unit that owns it.

| Role | Location relative to the unit | Purpose |
| --- | --- | --- |
| Entry | `render.ts` | Gives the unit its name and coordinates its work |
| Step | `layout.ts` | Performs a distinct stage of that work |
| Helper | `helpers/measureText.ts` | Performs a stateless operation for a step |
| Model | `models/TextBox.ts` | Exposes a type used across files |
| Test | `layout.test.ts` | Exercises the adjacent source file |
| Barrel | `index.ts` | Defines a folder's public surface |
| Readme | `README.md` | Describes the unit and links to its parts' readmes |

When parts exchange data, diagram that flow in the readme, showing only immediate parts.

At three or more files, put the unit in a folder named after the entry, e.g. `render/`. Count tests, count each subfolder once and exclude barrels. For example, `render.ts` and `render.test.ts` can stand alone. Adding `helpers/` brings the count to three.

## Files and names

A non-barrel source file exports at most one symbol. Match the file stem to its name, including case. Use camelCase for functions and ordinary values, PascalCase for types and classes. Keep private types in the file that uses them. Tests export nothing. Preserve filenames and export forms mandated by a tool or framework.

Create these files at the unit root only as needed. Each exports one object named after the file stem, with CONSTANT_CASE keys. Choose by meaning, even when every value is a string.

| File | What determines the value | Example |
| --- | --- | --- |
| `CONFIG.ts` | A setting intended for tuning | `DEFAULT_LOCALE: 'en'` |
| `LABELS.ts` | Text a person reads | `SAVE: 'Save'` |
| `CONSTANTS.ts` | A fixed implementation or protocol requirement | `LANGUAGE_HEADER: 'Accept-Language'` |
| `DATA.ts` | Static domain records | `LANGUAGES: [{ code: 'en', name: 'English' }]` |

## Imports and barrels

Give every unit folder and every `helpers/` and `models/` folder an `index.ts`. Re-export only public files using `export *`. Use named exports so they cross these boundaries.

For imports, type-only imports and re-exports, enter through the outermost barrel you cross. From outside `render/`, import from `./render`, even for a nested model. Its barrel can re-export `./models`. Inside `render/`, reference siblings directly and use `./models` for its models. Never import your own barrel. Where no barrel exists, use the file path, respecting any intervening barrels.

Group imports in order, separated by blank lines: side effects, Node built-ins, packages, parent paths, then local paths. Sort within groups and sort re-exports where execution order permits. Preserve side-effect order.

## Declaration order

After imports, put shared values and private types before the public declaration, then supporting function declarations in reading order. Keep initialization dependencies first. Sort independent object keys and type members alphabetically. Preserve meaningful order, including overload priority.

## Hoisting

Hoist immutable values to the highest scope where they remain valid. A `const` binding alone does not make its contents immutable.

## Functions

Use named function declarations and reserve arrows for inline callbacks. When a function needs arguments, take one destructured object unless a library or fixed signature dictates otherwise. Prefer destructuring over property reads. Comment only to explain reasoning names and types cannot express.
