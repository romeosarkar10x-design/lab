Left explorer sidebar — grouped post/section links with active state.

```jsx
<SidebarNav sections={[
  { label: 'Field notes', count: 24, items: [
    { label: 'A rope from scratch', href: '/p/rope', icon: 'file-text', meta: 'May', active: true },
    { label: 'WebGPU particles', href: '/p/webgpu', icon: 'file-text', meta: 'Apr' },
  ]},
  { label: 'Builds', items: [{ label: 'pidgin (toy db)', href: '/b/pidgin', icon: 'folder' }] },
]} />
```
