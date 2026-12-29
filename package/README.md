# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `src/components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```

## Project structure

```
public/images/            Static images
src/app/                  Routes, layout and global styles
src/components/Home/      Home page sections (data.tsx holds each section's content)
src/components/Layout/    Header and Footer
src/components/CommonComponents/  Pieces shared between sections
src/components/ui/        shadcn/ui components
src/lib/                  Utilities
```
