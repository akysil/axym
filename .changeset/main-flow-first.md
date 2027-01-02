---
'axym': major
---

Put the main flow first and nested helper functions below it. Move helpers that come first:

```ts
// Before
type Props = { boxes: TextBox[] };
export function renderAll({ boxes }: Props): string[] {
    function render({ text }: TextBox): string {
        return text.trim();
    }

    return boxes.map(render);
}
```

```ts
// After
type Props = { boxes: TextBox[] };
export function renderAll({ boxes }: Props): string[] {
    return boxes.map(render);

    function render({ text }: TextBox): string {
        return text.trim();
    }
}
```
