Light/ink theme toggle for the header. Uncontrolled by default: it reads and writes `data-theme` on the document root, so it "just works".

```jsx
<ThemeToggle />
<ThemeToggle value={theme} onChange={setTheme} />   {/* controlled */}
```
