---
name: SparkClean Pro
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0dbed'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#45464d'
  inverse-surface: '#27313f'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#0058be'
  on-secondary: '#ffffff'
  secondary-container: '#2170e4'
  on-secondary-container: '#fefcff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#271901'
  on-tertiary-container: '#98805d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#d8e2ff'
  secondary-fixed-dim: '#adc6ff'
  on-secondary-fixed: '#001a42'
  on-secondary-fixed-variant: '#004395'
  tertiary-fixed: '#fcdeb5'
  tertiary-fixed-dim: '#dec29a'
  on-tertiary-fixed: '#271901'
  on-tertiary-fixed-variant: '#574425'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is engineered to project an image of precision, reliability, and modern efficiency. It targets high-end residential clients and corporate facility managers who value meticulousness and technological integration. 

The visual style is a **Modern SaaS-inspired** aesthetic characterized by an expansive use of white space to evoke the psychological feeling of "cleanliness." To differentiate from standard corporate designs, it incorporates **Glassmorphism** for structural overlays, creating a sense of depth and transparency. The emotional response should be one of immediate trust, clarity, and the relief of a perfectly ordered environment.

## Colors

The palette utilizes **Deep Blue (#0F172A)** as the primary anchor to establish authority and permanence. **Professional Sky Blue (#3B82F6)** serves as the functional color for primary actions and highlights, while **Clean Cyan (#06B6D4)** provides an energetic accent that reinforces the "sparkle" of a clean space.

- **Primary:** Used for high-level branding, heavy headings, and footers.
- **Secondary:** Used for primary buttons, active states, and focus indicators.
- **Accent:** Reserved for success states, icons, and small visual embellishments.
- **Surface Tiers:** White (#FFFFFF) is the base; Soft Gray (#F8FAFC) is used to differentiate dashboard sections or background containers.

## Typography

This design system exclusively employs **Inter** to maintain a systematic, highly legible, and modern feel. Headings use tight letter-spacing and heavy weights (700) to project authority. 

Body text is optimized for readability with a generous line height (1.5 - 1.6). For data-heavy views or interface labels, use the uppercase `label-md` style to provide clear hierarchy without increasing font size. All headlines above 32px must scale down using the `-mobile` variants to ensure screen fit on handheld devices.

## Layout & Spacing

The system uses a **12-column fluid grid** for desktop and a **4-column grid** for mobile. A strict 4px baseline shift is used to ensure all components align vertically.

- **Margins:** Desktop views should maintain a 40px outer margin to emphasize the premium "airy" feel.
- **Gutters:** 24px fixed gutters provide enough breathing room for Glassmorphic cards to be distinct.
- **Stacking:** Use `stack-lg` (32px) for spacing between major sections and `stack-sm` (8px) for internal component spacing (e.g., label to input field).

## Elevation & Depth

Hierarchy is achieved through a combination of **Glassmorphism** and soft ambient shadows.

- **Navigation & Overlays:** Use a `backdrop-filter: blur(12px)` with a white background at 70% opacity. A thin 1px border (#FFFFFF, 20% opacity) should be added to simulate light reflecting off a glass edge.
- **Standard Cards:** Use a soft, diffused shadow: `0 10px 15px -3px rgba(15, 23, 42, 0.05)`.
- **Active Elements:** When an element is raised or hovered, increase the shadow spread and slightly shift the Y-axis to simulate physical lift.
- **Borders:** Use low-contrast 1px borders (#E2E8F0) for static containers to maintain structure without clutter.

## Shapes

The shape language is consistently **Rounded**, using a base radius of 0.5rem (8px). 

- **Standard Components:** Buttons, inputs, and small widgets use the base radius.
- **Large Components:** Content cards and Glassmorphic sections use `rounded-lg` (1rem / 16px) or `rounded-xl` (1.5rem / 24px) to create a soft, inviting interface that offsets the "coldness" of professional blue tones.

## Components

- **Buttons:** Primary buttons use a solid Professional Sky Blue (#3B82F6) background with white text. Hover states should transition to a slightly darker shade with a subtle 4px lift. 
- **Input Fields:** Use a 0.5rem radius, Soft Gray (#F8FAFC) background, and a 1px border. On focus, the border transitions to Professional Sky Blue with a 2px glow.
- **Chips:** Used for "Service Categories" or "Status"; these should have a 100px (pill) radius and use low-saturation versions of the primary and accent colors.
- **Cards:** The signature component. Feature cards should utilize the Glassmorphism effect when overlaying images or vibrant backgrounds, or a solid white background with a `rounded-lg` radius when on a Soft Gray background.
- **Checkboxes/Radios:** Custom styled using Professional Sky Blue for checked states to ensure high visibility.
- **Booking Progress Bar:** A custom thin-line component using the Clean Cyan (#06B6D4) accent to indicate forward momentum and "cleanliness" in the user journey.