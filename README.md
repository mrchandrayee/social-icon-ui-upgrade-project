# Social Icon UI Upgrade — Runnable Project

Recreation of the uploaded **“SOCIAL ICON UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Social Icon UI
- Four round social buttons: Facebook, Instagram, X and LinkedIn.
- White rounded container with a soft shadow.
- Platform-specific icon colors.
- Hover fills each icon circle with its brand color and lifts it slightly.

### Premium Social Icon UI
- Four circular social icons in a white rounded container.
- White sphere-style buttons with subtle borders.
- Brand-specific hover colors:
  - Facebook blue
  - Instagram pink/red
  - X black
  - LinkedIn blue
- 3D hover tilt/lift, layered inset shadows and active press animation.
- Keyboard focus styles and accessible labels.

## Readable source code transcribed from the video

### HTML (visible portion)

```html
<div class="premium-social-icons">
  <a href="#" class="premium-social facebook">
    <span class="social-sphere">
      <i class="fa-brands fa-facebook-f"></i>
    </span>
  </a>
  <a href="#" class="premium-social instagram">
    <span class="social-sphere">
      <i class="fa-brands fa-instagram"></i>
    </span>
  </a>
  <a href="#" class="premium-social twitter">
    <span class="social-sphere">
      <i class="fa-brands fa-x-twitter"></i>
    </span>
  </a>
  <a href="#" class="premium-social linkedin">
    <span class="social-sphere">
      <i class="fa-brands fa-linkedin-in"></i>
    </span>
  </a>
</div>
```

### CSS (readable portions)

```css
.premium-social { perspective: 600px; }

.social-sphere {
  border: 2px solid #dfe5f0;
  border-radius: 58%;
  background: #ffffff;
  color: #20283b;
  transform-style: preserve-3d;
}

.premium-social.facebook {
  --brand: #1877f2;
  --shade: #0752bd;
}

.premium-social:hover .social-sphere {
  background: var(--brand);
  box-shadow: inset -8px -9px 9px rgba(0, 0, 0, 0.25),
    inset 5px 6px 12px rgba(255, 255, 255, 0.45),
    0 2px 0 var(--shade),
    0 10px 16px rgba(25, 45, 90, 0.22);
}

.premium-social:active .social-sphere {
  transform: translateY(3px) rotateX(5deg) scale(0.94);
}
```

The visible source uses Font Awesome brand icon class names. This runnable project recreates the same four logos with inline SVG, so it does not require a third-party icon library. The remaining styles are reconstructed from the visible design.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
social-icon-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation based on the video and legible on-screen snippets, not a byte-for-byte extraction of the creator's complete original source project. Social links point to the public platform homepages; replace them with profile URLs when integrating into a real site.
