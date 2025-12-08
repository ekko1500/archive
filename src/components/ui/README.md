# UI Components

This folder is for shadcn/ui components. 

## Adding Components

### Using CLI (Recommended)
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
```

### Manual Installation
1. Visit [shadcn/ui components](https://ui.shadcn.com/docs/components)
2. Copy the component code
3. Place it in this folder
4. Components will automatically use the `@/lib/utils` and path aliases

## Example: Adding a Button Component

```bash
npx shadcn-ui@latest add button
```

This will create `src/components/ui/button.jsx` that you can use like:

```jsx
import { Button } from "@/components/ui/button";

<Button>Click me</Button>
```

