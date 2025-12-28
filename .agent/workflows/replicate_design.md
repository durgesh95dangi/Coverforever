---
description: Replicate UI design from a provided URL
---

1. **Analyze Request**: Identify the target URL and the specific component/page to replicate.
2. **Inspect Target w/ Browser**:
   - Use `browser_subagent` to visit the URL.
   - Extract **Colors**: Backgrounds (solid/gradient), Text colors (headings, body, muted), Border colors.
   - Extract **Typography**: Font family, weights (regular, medium, bold), sizes (headings vs body), line heights.
   - Extract **Spacing/Layout**: Padding, margins, gap, visual hierarchy (split screen, centered card, sidebar).
   - Extract **Component Styles**: Border radius (`rounded-lg`, `rounded-2xl`), Shadows (`shadow-sm`, `shadow-xl`), Input styling, Button styling (hover states).
3. **Map to Design System**:
   - Map extracted values to Tailwind CSS utility classes (e.g., `#F1F5F9` -> `bg-slate-100`).
   - Identify visual assets (icons, images) and plan replacements (e.g., using `Lucide` icons instead of SVGs/Images where appropriate to avoid external deps).
4. **Implementation**:
   - **Target File**: Identify the component file to modify.
   - **Logic Preservation**: **CRITICAL**: Do NOT change form handling, state management, or existing logic/functionality. Only update the JSX specific to layout and `className` props.
   - **Apply Styles**: Rewrite the JSX structure to match the target layout, applying the mapped Tailwind classes.
5. **Verification**:
   - Compare the new implementation against the target URL screenshot/memory.
   - Ensure responsiveness (Mobile vs Desktop).
   - Verify functionality implies no regression (inputs work, buttons click).
