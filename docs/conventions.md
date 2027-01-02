# Engineering conventions

## Fundamentals

These come first, in code and docs.

- Documented rules take precedence over existing patterns.
- Every character must earn its place.
- **DRY** — State each fact once and link to it. Similarity alone isn't duplication.
- **Single source of truth** — Derive dependent definitions from their authoritative source, e.g. types from a schema.

## Units

A unit consists of an entry file and its supporting files. Units can nest. Tests sit beside what they test.

| Role   | Example path             | Purpose                                            |
| ------ | ------------------------ | -------------------------------------------------- |
| Entry  | `render.ts`              | Gives the unit its name                            |
| Step   | `placeText.ts`           | Performs a distinct stage of the unit's workflow   |
| Helper | `helpers/measureText.ts` | Performs a stateless operation for a step          |
| Model  | `models/TextBox.ts`      | Defines an exported type                           |
| Barrel | `index.ts`               | Defines a folder's public surface                  |
| Readme | `README.md`              | Describes the unit and links to its parts' readmes |

## Readmes

Readmes nest like units. When parts exchange data, diagram that flow in the readme, showing only immediate parts.

## Folders

At three or more files, put the unit in a folder named after the entry, e.g. `render/`. Count tests, count each subfolder once and exclude barrels. For example, `render.ts` and `render.test.ts` can stand alone. Adding `helpers/` brings the count to three.

## Files and names

A non-barrel file may export at most one symbol, named after the file. Match the stem exactly, including case. Types used only inside it stay in it. Where a tool dictates a file's name or exports, follow the tool, e.g. a default export in `vitest.config.ts`.

Create only the config, labels, constants and data files the unit needs. Place them beside the entry. Each exports one object named after the file stem, with CONSTANT_CASE keys. Choose by meaning, even when every value is a string.

| File           | What determines the value                                       | Example                                        |
| -------------- | --------------------------------------------------------------- | ---------------------------------------------- |
| `CONFIG.ts`    | A setting intended for tuning                                   | `DEFAULT_LOCALE: 'en'`                         |
| `LABELS.ts`    | Text a person reads                                             | `SAVE: 'Save'`                                 |
| `CONSTANTS.ts` | A fixed value dictated by the implementation or a specification | `LANGUAGE_HEADER: 'Accept-Language'`           |
| `DATA.ts`      | Static domain data                                              | `LANGUAGES: [{ code: 'en', name: 'English' }]` |

A retry limit chosen for tuning belongs in `CONFIG`. The same limit imposed by a protocol belongs in `CONSTANTS`. A display name embedded in a language record stays in `DATA`. The standalone caption above the language picker belongs in `LABELS`.

## Imports and barrels

Give every unit folder and every `helpers/` and `models/` folder an `index.ts`. Use named exports. Re-export a public file with `export *`. From a folder, name each public export so additions stay internal by default.

Import through a folder's barrel when importing from outside that folder. This applies at every boundary, including type-only imports and re-exports. From outside `render/`, target `render/index.ts`, even for a nested model. Inside `render/`, reference siblings directly and reach models through `models/index.ts`, including from the unit barrel. Use the spelling required by the resolver, e.g. `./render` with a bundler or `./render/index.js` for compiled Node ESM. Never import your own barrel. Where no barrel exists, use the file path, respecting any intervening barrels.

TypeScript drops imports used only as types, so omit the `type` keyword from imports unless a tool needs it, e.g. Node.js running the file without a build.

Group imports by source, including type imports. Separate side effects, Node built-ins as configured (`node:` plus bare `child_process`, `crypto`, `fs`, `path`, `url`, `util` and their subpaths), packages, parent paths and local paths with blank lines, in that order. Sort within groups and sort re-exports where execution order permits. Preserve side-effect order.

## Declaration order

Apply [hoisting](#hoisting) to immutable values and [fixture lifetime](testing.md#fixture-lifetime) to test declarations.

Sort object keys, interfaces, object types, unions and intersections in ascending natural order, ignoring case. Apply the same order to enum members where allowed. The [compiler defaults](consumption.md#typescript) reject runtime enums. Sort destructured keys alphabetically. Group class members by kind, then alphabetically within each group:

1. Static fields, then instance fields, each private to protected to public.
2. Constructor.
3. Instance methods, then static methods, each public to protected to private.

## Object types

Define object types with `type` so that declarations can't merge by accident. Use `interface` to extend another type, because `extends` reports conflicting properties, or to add to a library's type or a global one. Add to global types with `declare global` in a module.

## Functions

Name functions with a `function` declaration. Arrows stay inline. Start a function's name with a verb so calls read as actions, e.g. `getLatest` instead of `latest`. Put the main flow first and nested helper functions below it.

## Parameters

A function with parameters takes one destructured object, unless a library or a fixed contract dictates its signature. Declare the object's type directly above the function, with only comments between them, to keep the signature short. Name it `Props` for an exported function and after the function otherwise, e.g. `FormatProps` for `format`. Overloaded functions and types that are imported, exported or used elsewhere are exempt.

```ts
type Props = { boxes: TextBox[] };
/** Joins the boxes in reading order. */
export function getText({ boxes }: Props): string {
    return boxes.map(({ text }) => text).join(' ');
}
```

## Destructuring

Prefer destructuring over `object.property` reads.

## Hoisting

Hoist immutable values to the highest scope where they remain valid. A `const` binding alone does not make its contents immutable.

## Comments

Comment only what the code can't say. Explain why. Names and types document the rest.

## Libraries

Prefer existing library functions to writing our own.
