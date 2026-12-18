import { useCopy } from "../lib/i18n.js";
import { H2, Text } from "../lib/prose.js";
import { Guide } from "./guide.js";

const en = {
  intro:
    "Accessibility here is tested, not claimed. Every component is exercised in a real Chromium as an interaction test and audited with axe, and a violation fails the build rather than printing a warning.",
  audited: "What is audited",
  auditedList: `- axe runs pinned to \`wcag2a\`, \`wcag2aa\`, \`wcag21a\`, \`wcag21aa\`, \`wcag22aa\` and \`best-practice\`, so the standard cannot drift with an axe upgrade.
- \`target-size\` (WCAG 2.5.8, 24 by 24 CSS pixels) is switched on by hand: axe ships it off by default.
- Every component renders in all three brands and both schemes, so a contrast regression in \`green\` or in \`dark\` fails for that component.
- Every documented colour pair is measured for its ratio: [Tokens and contrast](/guides/tokens) shows the measurement live.`,
  given: "What the components do for you",
  givenList: `- Keyboard behaviour, focus trapping and return, roving focus and the ARIA wiring of every popup come from Base UI. A component's page lists the keys its own tests press.
- A visible focus ring on everything focusable, drawn with \`--ui-ring\` at 3:1 against the page.
- A \`Field\` names its control, describes it and marks it invalid, and the control shows that state on its own boundary, not only in the message under it.
- Motion is short and switched off under \`prefers-reduced-motion\`.`,
  yours: "What stays yours",
  yoursList: `- A name for every control: a \`FieldLabel\`, a \`<label>\` or an \`aria-label\` on an icon-only button. The reference of each component says which part needs one, such as the \`DialogTitle\` every dialog must have.
- Contrast, once the colours are your own: the measured guarantees describe the kit's palette.
- The content. A heading order that makes sense and link text that says where it goes are not something a component can supply.`,
  verified:
    "Verified in Chromium. Safari and Firefox are not part of the automated run.",
};

const es: typeof en = {
  intro:
    "Aquí la accesibilidad se prueba, no se promete. Cada componente se ejercita en un Chromium real como test de interacción y se audita con axe, y una infracción hace fallar la compilación en vez de imprimir una advertencia.",
  audited: "Qué se audita",
  auditedList: `- axe corre fijado a \`wcag2a\`, \`wcag2aa\`, \`wcag21a\`, \`wcag21aa\`, \`wcag22aa\` y \`best-practice\`, así el estándar no se mueve con una actualización de axe.
- \`target-size\` (WCAG 2.5.8, 24 por 24 píxeles CSS) se activa a mano: axe lo trae apagado por defecto.
- Cada componente se dibuja en las tres marcas y los dos esquemas, así que una regresión de contraste en \`green\` o en \`dark\` falla para ese componente.
- A cada par de colores documentado se le mide la razón de contraste: [Tokens y contraste](/guides/tokens) muestra la medición en vivo.`,
  given: "Qué hacen los componentes por ti",
  givenList: `- El comportamiento de teclado, la captura y devolución del foco, el foco itinerante y las conexiones ARIA de cada popup vienen de Base UI. La página de cada componente lista las teclas que pulsan sus propios tests.
- Un anillo de foco visible en todo lo enfocable, dibujado con \`--ui-ring\` a 3:1 contra la página.
- Un \`Field\` nombra su control, lo describe y lo marca como inválido, y el control muestra ese estado en su propio borde, no solo en el mensaje de abajo.
- El movimiento es breve y se apaga con \`prefers-reduced-motion\`.`,
  yours: "Qué sigue siendo tuyo",
  yoursList: `- Un nombre para cada control: un \`FieldLabel\`, un \`<label>\` o un \`aria-label\` en un botón de solo icono. La referencia de cada componente dice qué parte lo necesita, como el \`DialogTitle\` que todo diálogo debe tener.
- El contraste, una vez que los colores son tuyos: las garantías medidas describen la paleta del kit.
- El contenido. Un orden de encabezados que tenga sentido y un texto de enlace que diga adónde lleva no son algo que un componente pueda aportar.`,
  verified:
    "Verificado en Chromium. Safari y Firefox no forman parte de la corrida automática.",
};

const COPY = { en, es };

export function AccessibilityGuide() {
  const t = useCopy(COPY);
  return (
    <Guide slug="accessibility">
      <Text>{t.intro}</Text>

      <H2 id="what-is-audited">{t.audited}</H2>
      <Text>{t.auditedList}</Text>

      <H2 id="what-the-components-do-for-you">{t.given}</H2>
      <Text>{t.givenList}</Text>

      <H2 id="what-stays-yours">{t.yours}</H2>
      <Text>{t.yoursList}</Text>
      <Text>{t.verified}</Text>
    </Guide>
  );
}
