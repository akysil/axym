---
'axym': major
---

Put the main flow first and nested helper functions below it. Move helpers that come first:

```ts
// Before
export function renderAll({ boxes }: { boxes: TextBox[] }): string[] {
    function render({ text }: TextBox): string {
        return text.trim();
    }

    return boxes.map(render);
}
```

```ts
// After
export function renderAll({ boxes }: { boxes: TextBox[] }): string[] {
    return boxes.map(render);

    function render({ text }: TextBox): string {
        return text.trim();
    }
}
```
