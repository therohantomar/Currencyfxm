# LemonCapitals

## Design system palette

The shared color tokens live in `src/styles/global.css` and are exposed as Tailwind colors in `tailwind.config.mjs`.

| Token                   | Color     | Use                                        |
| ----------------------- | --------- | ------------------------------------------ |
| `--color-primary`       | `#FFF44F` | LemonCapitals lemon surfaces and accents   |
| `--color-primary-hover` | `#E6CC00` | Hover and active states                    |
| `--color-background`    | `#FFFDE7` | Main page background                       |
| `--color-text`          | `#0F172A` | Text, including all text on lemon surfaces |
| `--color-rate-up`       | `#15803D` | Positive market movement                   |
| `--color-rate-down`     | `#B91C1C` | Negative market movement                   |

Use dark text on lemon surfaces. Do not use lemon text on light backgrounds; reserve lemon-colored text for dark surfaces.
