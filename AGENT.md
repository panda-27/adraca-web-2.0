1. Color Palette

Aesthetic: Ultra-clean white base with high-gloss accents and deep, cool gradients.

Base Layer (The Canvas)

| Token | Hex Code | Usage |
| Background-Base | #F9FAFB | Main page background (very slight gray to pop the white glass). |
| Glass-Surface | #FFFFFF | Used with opacity (see Tokens) for cards and nav. |
| Text-Primary | #111827 | High contrast headings. |
| Text-Secondary | #6B7280 | Body text and subheaders. |

Accent Gradient (The "Gloss")

Gradient Name: Aurora Cool

Start: Deep Azure #0055FF

End: Electric Violet #8F00FF

CSS Implementation: bg-gradient-to-r from-[#0055FF] to-[#8F00FF]

2. Material & Glass Tokens (Tailwind CSS)

Philosophy: Deep depth, soft edges, and frosted transparency.

Shape & Radius

Cards/Containers: rounded-3xl (24px) - Creates a friendly, premium, organic feel.

Buttons: rounded-full - Maximum smoothness.

The "Adraca Glass" Recipe

To achieve the signature look, combine these utility classes:

Background: bg-white/60 (60% opacity white)

Blur: backdrop-blur-xl (Heavy frosting)

Border: border border-white/40 (Simulates the light catching the glass edge)

Inner Highlight: inset ring-1 ring-white/50

Elevation (Shadows)

Resting State: shadow-xl shadow-indigo-500/10 - A subtle, colored glow rather than a harsh black shadow.

Hover State: shadow-2xl shadow-indigo-500/20 - Deepens the depth on interaction.

3. Animation Specifications (Framer Motion)

Vibe: Fluid, viscous, and responsive.

A. The "Liquid Load" (Hero Section)

Description: Elements don't just fade in; they slide up with a heavy damping effect, feeling like they have weight.

Settings:

initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Custom bezier for "snap" feel



B. Glass Parallax (Cards)

Description: As the user scrolls, glass cards move slightly slower than the background, creating a 3D layering effect.

Implementation: Use useScroll and useTransform to map Y-axis scroll to specific parallax values (e.g., y: -50 to y: 50).

C. The "Gloss Sweep" (Buttons)

Description: On hover, a white alpha gradient sweeps across the gradient button at a 45-degree angle.

Trigger: Hover.

Effect: A mask-image or pseudo-element translating from -100% to 100%.

4. Generative UI Prompt

Copy and paste the text below into Gemini Canvas to generate the live code:

Subject: Create a high-fidelity Hero Section and Navigation Bar for a brand called "Adraca".

Tech Stack: React, Tailwind CSS, Lucide React icons.

Design Language:

Theme: "White Glassmorphism". The background should be a very subtle off-white (#F9FAFB).

Navigation: A floating, pill-shaped navbar centered at the top. It must be bg-white/70, backdrop-blur-xl, with a subtle white border. Links should be black text.

Hero Content: Large, bold typography (Sans-serif). Headline: "The Future is Transparent." Subheadline in gray.

Call to Action: A primary button using a gradient from Deep Azure (#0055FF) to Electric Violet (#8F00FF). Rounded full. Add a soft colored shadow behind it (shadow-indigo-500/20).

Visuals: Place 2-3 "Glass Cards" floating behind or around the text in a 3D composition. These cards should look like frosted glass (bg-white/40, backdrop-blur-xl) and contain abstract icons or data points.

Animation: Use simple CSS transitions for hover effects on the button (scale up slightly) and the glass cards (float gently up and down).

Constraints:

Ensure high contrast for text.

Make it fully responsive (mobile-friendly).

Do not use external images; use CSS shapes or Lucide icons for visuals.