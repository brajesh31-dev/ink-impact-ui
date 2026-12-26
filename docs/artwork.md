# Original vector artwork provenance

Ink Impact UI's typography consists of code-native letterforms and original authored polygon/SVG path geometry. The artwork is not traced from manga panels, anime footage, commercial typefaces, proprietary assets or reference repositories. Early controls use available browser system font fallbacks for visible onomatopoeia; subsequent controls use individual hand-authored paths. All textures, speed strokes, impact shapes and panel mechanisms are authored directly in original CSS and SVG.

The illustrated README cover, [cover.svg](cover.svg), is an original independent editorial diagram of the collection's visual direction: custom KRAK letter paths, ink-halftone textures, an illustrative pressure scale and the actual state → letter motion → form value architecture. The cover is a documentation asset and is not imported by any control. The gallery hero contains original inline SVG letter paths adapted from the cover. Neither requires a remote image or font.

## Runtime asset boundaries

Each component's original inline vector paths and styles are integral to its single runtime module. The optional README cover and documentation are separate from the runtime. No sound, external media, third-party artwork, brand logos or fan art are included. Code-only archives must be built from their explicit allowlist and exclude standalone artwork where required.

## Verification

The cover XML is valid and was independently rendered for visual inspection. Its colors, geometry, typography, letterforms and informational state diagram were checked before publication. Component artwork is verified as part of real state and interaction tests, not merely static image loading.

