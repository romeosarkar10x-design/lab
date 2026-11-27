Styled data table. Pass `columns` + `rows` (mark a column `{label, numeric:true}` to right-align numbers), or drop in your own `<thead>/<tbody>` as children.

```jsx
<ContentTable
  zebra
  columns={['Approach', {label:'p50 (ms)', numeric:true}, {label:'Alloc', numeric:true}]}
  rows={[['naive', '14.2', '1.2MB'], ['rope', '0.9', '64KB']]}
/>
```
