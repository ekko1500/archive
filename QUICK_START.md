# shadcn/ui Quick Start Guide

## ✅ Setup Complete!

Your project is now fully configured for shadcn/ui. Here's how to use it:

## 🚀 Adding Components

### Method 1: Using npx (Recommended)
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add form
```

### Method 2: Using the CLI (if installed globally)
```bash
npm install -g shadcn-ui
shadcn-ui add button
```

## 📦 What's Already Set Up

✅ **Path Aliases** - `@/` points to `src/`
✅ **Tailwind Config** - shadcn/ui theme configured
✅ **CSS Variables** - Theming system ready
✅ **Utils Function** - `cn()` utility in `@/lib/utils`
✅ **Dialog Component** - Already created and working

## 🎯 Using Your Existing Dialog

Your Dialog component is already set up and uses shadcn/ui patterns:

```jsx
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/Dialog";

function MyComponent() {
  const [open, setOpen] = useState(false);
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>My Dialog</DialogTitle>
        </DialogHeader>
        <p>Content here</p>
      </DialogContent>
    </Dialog>
  );
}
```

## 🎨 Using the DialogForm Component

```jsx
import DialogForm from "@/components/DialogForm";

<DialogForm
  open={open}
  onOpenChange={setOpen}
  title="Create Item"
  onSubmit={handleSubmit}
>
  <input type="text" name="name" />
</DialogForm>
```

## 📝 Example: Adding a Button Component

1. Run: `npx shadcn-ui@latest add button`
2. Use it:
```jsx
import { Button } from "@/components/ui/button";

<Button>Click me</Button>
<Button variant="outline">Outline</Button>
<Button variant="destructive">Delete</Button>
```

## 🌈 Theming

Colors are controlled via CSS variables in `src/index.css`. To enable dark mode, add `dark` class to your root element.

## 📚 Available Components

Visit [ui.shadcn.com](https://ui.shadcn.com/docs/components) to see all available components:
- Button
- Card
- Input
- Form
- Select
- Dialog (you already have this!)
- And many more...

## 🔧 Configuration

- **Config file**: `components.json`
- **Utils**: `src/lib/utils.js`
- **UI folder**: `src/components/ui/`

Happy building! 🚀

