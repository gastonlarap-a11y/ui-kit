/**
 * The Spanish of the API reference: what each component, part, prop and exported
 * function does. Keyed by the description as the package's JSDoc — or Base UI's, for a
 * prop the kit passes through — writes it in English, with its whitespace collapsed
 * (`apiKey` in `lib/i18n.ts`), so re-wrapping a comment does not orphan its entry.
 *
 * The JSDoc stays English because it ships in the package's `.d.ts` files; this is what
 * the site prints in its place when it is read in Spanish, and it is downloaded only
 * then. Code stays as it is: `Site/Consistency` fails on a description with no entry
 * here, on an entry no description uses any more, and on an entry whose code spans or
 * link targets are not the ones of its English.
 *
 * Blocks are separated by a blank line and a list item starts with `- `, as in the
 * JSDoc (`Markdown` in `lib/prose.tsx` draws both).
 */
export const API_ES: Readonly<Record<string, string>> = {
  "Collapsible sections. Several can be open at once by default; pass `multiple={false}` to keep it to one. Do not use it to hide content people need in order to decide something — a reader cannot search or scan what is collapsed.":
    "Secciones plegables. Por defecto pueden estar abiertas varias a la vez; pasa `multiple={false}` para dejar solo una.\n\nNo lo uses para esconder contenido que la gente necesita para decidir algo: quien lee no puede buscar ni recorrer con la vista lo que está plegado.",
  "The controlled value of the item(s) that should be expanded. To render an uncontrolled accordion, use the `defaultValue` prop instead.":
    "El valor controlado del elemento o los elementos que deben estar desplegados.\n\nPara un acordeón no controlado, usa la prop `defaultValue`.",
  "The uncontrolled value of the item(s) that should be initially expanded. To render a controlled accordion, use the `value` prop instead.":
    "El valor no controlado del elemento o los elementos que deben estar desplegados al inicio.\n\nPara un acordeón controlado, usa la prop `value`.",
  "Whether the component should ignore user interaction.":
    "Si el componente debe ignorar la interacción del usuario.",
  'Allows the browser\'s built-in page search to find and expand the panel contents. Overrides the `keepMounted` prop and uses `hidden="until-found"` to hide the element without removing it from the DOM.':
    'Permite que la búsqueda en la página del navegador encuentre y despliegue el contenido del panel.\n\nTiene prioridad sobre la prop `keepMounted` y usa `hidden="until-found"` para ocultar el elemento sin sacarlo del DOM.',
  "Whether to keep the element in the DOM while the panel is closed. This prop is ignored when `hiddenUntilFound` is used.":
    "Si el elemento se mantiene en el DOM mientras el panel está cerrado. Esta prop se ignora cuando se usa `hiddenUntilFound`.",
  "Deprecated following the [APG guidance update](https://github.com/w3c/aria-practices/pull/3434) to remove roving focus. This prop no longer affects keyboard focus behavior.":
    "Obsoleta desde la [actualización de la guía APG](https://github.com/w3c/aria-practices/pull/3434), que eliminó el foco itinerante.\n\nEsta prop ya no afecta el comportamiento del foco con el teclado.",
  "Event handler called when an accordion item is expanded or collapsed. Provides the new value as an argument.":
    "Manejador que se llama cuando un elemento del acordeón se despliega o se pliega. Recibe el nuevo valor como argumento.",
  "Whether multiple items can be open at the same time.":
    "Si pueden estar abiertos varios elementos a la vez.",
  "CSS class applied to the element, or a function that returns a class based on the component's state.":
    "Clase CSS que se aplica al elemento, o una función que devuelve una clase según el estado del componente.",
  "Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a `ReactElement` or a function that returns the element to render.":
    "Permite reemplazar el elemento HTML del componente por otra etiqueta, o componerlo con otro componente.\n\nAcepta un `ReactElement` o una función que devuelve el elemento a renderizar.",
  "Style applied to the element, or a function that returns a style object based on the component's state.":
    "Estilo que se aplica al elemento, o una función que devuelve un objeto de estilo según el estado del componente.",
  "A unique value that identifies this accordion item. If no value is provided, a unique ID will be generated automatically. Use when controlling the accordion programmatically, or to set an initial open state.":
    "Un valor único que identifica este elemento del acordeón. Si no se da ninguno, se genera un ID único automáticamente. Úsalo para controlar el acordeón desde el código o para fijar un estado abierto inicial.",
  "Event handler called when the panel is opened or closed.":
    "Manejador que se llama cuando el panel se abre o se cierra.",
  "Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`).":
    "Si el componente renderiza un elemento `<button>` nativo cuando se lo reemplaza con la prop `render`. Ponlo en `false` si el elemento renderizado no es un botón (por ejemplo, un `<div>`).",
  'A persistent message about the state of the page or a form. Renders `role="alert"` only for the `warning` and `danger` variants, which interrupts a screen reader; informational messages stay silent so they do not talk over the user. Colour alone never carries the meaning — write it in the text. For something transient, use a `Toast` instead.':
    'Un mensaje persistente sobre el estado de la página o de un formulario.\n\nRenderiza `role="alert"` solo en las variantes `warning` y `danger`, lo que interrumpe al lector de pantalla; los mensajes informativos se quedan en silencio para no hablar por encima del usuario. El color solo nunca lleva el significado: escríbelo en el texto.\n\nPara algo pasajero, usa un `Toast`.',
  'Severity. `warning` and `danger` also switch the element to `role="alert"`, which interrupts a screen reader; `info` and `success` stay polite.':
    'Gravedad. `warning` y `danger` además cambian el elemento a `role="alert"`, que interrumpe al lector de pantalla; `info` y `success` siguen siendo discretos.',
  "Shows a close button and calls this when it is pressed. The Alert does not remove itself: whoever rendered it decides whether it goes away, gets replaced, or is remembered as dismissed. A component that unmounts itself is impossible to keep dismissed across a re-render.":
    "Muestra un botón de cerrar y llama a esta función cuando se presiona.\n\nEl Alert no se quita solo: quien lo renderizó decide si desaparece, se reemplaza o se recuerda como descartado. Un componente que se desmonta a sí mismo es imposible de mantener descartado tras otro render.",
  'Accessible name of the close button. Defaults to `"Dismiss"`.':
    'Nombre accesible del botón de cerrar. Por defecto, `"Dismiss"`.',
  "Extra classes, merged with `tailwind-merge`: a conflicting utility replaces the component's own.":
    "Clases adicionales, combinadas con `tailwind-merge`: una utilidad en conflicto reemplaza a la del propio componente.",
  'A dialog that requires an answer before anything else can happen. Use it for the decisions you cannot undo: deleting, discarding, revoking. The difference from `Dialog` is deliberate, not cosmetic: this one cannot be dismissed by clicking the backdrop or pressing Escape into nothing — the user has to pick. Reach for `Dialog` for anything the user may simply want to close. Always give it an `AlertDialogTitle`; it becomes the accessible name. Put the destructive action in a `danger` button and name it after what it does ("Delete project"), not "OK". For the common ask-then-await case, `useConfirm` wraps all of this in one call.':
    'Un diálogo que exige una respuesta antes de que pueda pasar cualquier otra cosa. Úsalo para las decisiones que no se pueden deshacer: eliminar, descartar, revocar.\n\nLa diferencia con `Dialog` es deliberada, no cosmética: este no se puede descartar haciendo clic en el fondo ni pulsando Escape sin más; el usuario tiene que elegir. Usa `Dialog` para todo lo que el usuario quizá solo quiera cerrar.\n\nDale siempre un `AlertDialogTitle`; pasa a ser el nombre accesible. Pon la acción destructiva en un botón `danger` y nómbrala por lo que hace ("Delete project"), no "OK".\n\nPara el caso habitual de preguntar y esperar la respuesta, `useConfirm` envuelve todo esto en una sola llamada.',
  "Event handler called when the alert dialog is opened or closed.":
    "Manejador que se llama cuando el diálogo de alerta se abre o se cierra.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the alert dialog after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the alert dialog completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the alert dialog imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del diálogo de alerta cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, el diálogo de alerta termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el diálogo de alerta de forma imperativa al llamarla.",
  "A handle to associate the alert dialog with a trigger. If specified, allows external triggers to control the alert dialog's open state. Can be created with the AlertDialog.createHandle() method.":
    "Un handle para asociar el diálogo de alerta con un disparador. Si se indica, permite que disparadores externos controlen si el diálogo de alerta está abierto. Se crea con el método AlertDialog.createHandle().",
  "The content of the dialog. This can be a regular React node or a render function that receives the `payload` of the active trigger.":
    "El contenido del diálogo. Puede ser un nodo de React normal o una función de render que recibe el `payload` del disparador activo.",
  "Whether the dialog is currently open.":
    "Si el diálogo está abierto en este momento.",
  "Whether the dialog is initially open. To render a controlled dialog, use the `open` prop instead.":
    "Si el diálogo está abierto al inicio.\n\nPara un diálogo controlado, usa la prop `open`.",
  "Event handler called after any animations complete when the dialog is opened or closed.":
    "Manejador que se llama cuando terminan las animaciones al abrir o cerrar el diálogo.",
  "ID of the trigger that the dialog is associated with. This is useful in conjunction with the `open` prop to create a controlled dialog. There's no need to specify this prop when the dialog is uncontrolled (that is, when the `open` prop is not set).":
    "ID del disparador con el que está asociado el diálogo. Es útil junto con la prop `open` para crear un diálogo controlado. No hace falta indicarla cuando el diálogo no es controlado (es decir, cuando la prop `open` no está definida).",
  "ID of the trigger that the dialog is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open dialog.":
    "ID del disparador con el que está asociado el diálogo. Es útil junto con la prop `defaultOpen` para crear un diálogo abierto al inicio.",
  "Bundles the portal, backdrop and viewport so consumers compose only the contents.":
    "Agrupa el portal, el fondo y el viewport para que quien lo usa componga solo el contenido.",
  "Determines the element to focus when the dialog is opened. By default, focus moves to the first tabbable element inside the popup, except when the dialog is opened by touch — then the popup itself is focused to avoid opening the virtual keyboard. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (first tabbable element or popup). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, `null` to fall back to the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se abre el diálogo. Por defecto, el foco pasa al primer elemento tabulable dentro del popup, salvo cuando el diálogo se abre con el dedo: entonces recibe el foco el propio popup, para no abrir el teclado virtual.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (primer elemento tabulable o el popup).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, `null` para volver al comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "Determines the element to focus when the dialog is closed. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (trigger or previously focused element). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, `null` to fall back to the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se cierra el diálogo.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (el disparador o el elemento que tenía el foco antes).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, `null` para volver al comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "A handle to associate the trigger with an alert dialog. Can be created with the AlertDialog.createHandle() method.":
    "Un handle para asociar el disparador con un diálogo de alerta. Se crea con el método AlertDialog.createHandle().",
  "ID of the trigger. In addition to being forwarded to the rendered element, it is also used to specify the active trigger for the dialog in controlled mode (with the DialogRoot `triggerId` prop).":
    "ID del disparador. Además de pasarse al elemento renderizado, se usa para indicar el disparador activo del diálogo en modo controlado (con la prop `triggerId` de DialogRoot).",
  "A payload to pass to the dialog when it is opened.":
    "Un payload que se pasa al diálogo cuando se abre.",
  "The frame of an application: a sidebar of navigation beside a header and the page. On desktop the sidebar collapses to a rail of icons, whose labels then show as tooltips. Below Tailwind's `md` breakpoint it leaves the layout and opens as a drawer instead. `AppShellSidebarTrigger` does whichever applies, and so does ⌘B / Ctrl+B. Both states can be controlled (`collapsed`, `mobileOpen`) or left to the shell (`defaultCollapsed`). The behaviour lives in `useAppShell`, exported on its own.":
    "El marco de una aplicación: una barra lateral de navegación junto a una cabecera y la página.\n\nEn escritorio la barra lateral se pliega a un riel de iconos, cuyas etiquetas se muestran entonces como tooltips. Por debajo del breakpoint `md` de Tailwind sale del layout y se abre como un drawer. `AppShellSidebarTrigger` hace lo que corresponda, igual que ⌘B / Ctrl+B.\n\nLos dos estados se pueden controlar (`collapsed`, `mobileOpen`) o dejar en manos del shell (`defaultCollapsed`). El comportamiento vive en `useAppShell`, que se exporta aparte.",
  "Controlled: whether the desktop sidebar is collapsed to its rail of icons.":
    "Controlado: si la barra lateral de escritorio está plegada a su riel de iconos.",
  "Uncontrolled starting value of `collapsed`. Defaults to `false`.":
    "Valor inicial no controlado de `collapsed`. Por defecto, `false`.",
  "Called whenever `collapsed` changes. Persisting it — a cookie, `localStorage`, the user's profile — is the application's call; the shell keeps nothing between visits.":
    "Se llama cada vez que cambia `collapsed`. Guardarlo (una cookie, `localStorage`, el perfil del usuario) es decisión de la aplicación; el shell no conserva nada entre visitas.",
  "Controlled: whether the mobile sidebar drawer is open.":
    "Controlado: si el drawer de la barra lateral en móvil está abierto.",
  "Uncontrolled starting value of `mobileOpen`. Defaults to `false`.":
    "Valor inicial no controlado de `mobileOpen`. Por defecto, `false`.",
  'The letter that, with ⌘ on macOS or Ctrl elsewhere, toggles the sidebar. Defaults to `"b"`; `false` registers no shortcut. It is ignored while the reader is typing in a field, where ⌘B means bold.':
    'La letra que, con ⌘ en macOS o Ctrl en el resto, pliega y despliega la barra lateral. Por defecto, `"b"`; `false` no registra ningún atajo. Se ignora mientras quien lee escribe en un campo, donde ⌘B significa negrita.',
  "Below this query the sidebar becomes a drawer. Defaults to `\"(width < 48rem)\"`, Tailwind's `md` breakpoint, which is also where the shell's own CSS hides the desktop sidebar. Change both together if your `md` is elsewhere.":
    'Por debajo de esta consulta la barra lateral pasa a ser un drawer. Por defecto, `"(width < 48rem)"`, el breakpoint `md` de Tailwind, que es también donde el CSS del propio shell oculta la barra lateral de escritorio. Cambia los dos a la vez si tu `md` está en otro punto.',
  "The column beside the sidebar: header on top, the page below.":
    "La columna junto a la barra lateral: la cabecera arriba, la página debajo.",
  "The bar across the top of the page, a `<header>`, so the page's banner landmark. It sticks while the page scrolls and blurs what passes under it.":
    "La barra que cruza la parte superior de la página, un `<header>`, y por tanto el landmark banner de la página. Se queda fija mientras la página se desplaza y difumina lo que pasa por debajo.",
  "The page itself, the document's `<main>`.":
    "La página en sí, el `<main>` del documento.",
  'Accessible name of the navigation landmark. Defaults to `"Main"`.':
    'Nombre accesible del landmark de navegación. Por defecto, `"Main"`.',
  "A labelled list of items. With `collapsible` its heading folds it. Keep the group that holds the current page open — control `open` from your router — or the reader loses where they are.":
    "Una lista de elementos con etiqueta.\n\nCon `collapsible` su encabezado la pliega. Mantén abierto el grupo que contiene la página actual (controla `open` desde tu enrutador) o quien lee pierde dónde está.",
  "The group's heading. On the rail it stays for screen readers only.":
    "El encabezado del grupo. En el riel queda solo para lectores de pantalla.",
  "Makes the heading a button that folds the group away. For a navigation long enough to scroll: a reader keeps open the two sections they work in. Folded, the items stay in the document, so the browser's find-in-page still reads them and opens the group on a match. The rail ignores it, because a rail has no headings to press.":
    "Convierte el encabezado en un botón que pliega el grupo. Para una navegación tan larga que hay que desplazarla: quien lee mantiene abiertas las dos secciones en las que trabaja. Plegado, los elementos siguen en el documento, así que la búsqueda en la página del navegador los sigue leyendo y abre el grupo cuando encuentra uno. El riel lo ignora, porque un riel no tiene encabezados que presionar.",
  "Whether a collapsible group starts open. Defaults to `true`.":
    "Si un grupo plegable empieza abierto. Por defecto, `true`.",
  "The controlled state of a collapsible group.":
    "El estado controlado de un grupo plegable.",
  "Called when the heading of a collapsible group is pressed, and when the browser's find-in-page opens a folded group.":
    "Se llama cuando se presiona el encabezado de un grupo plegable, y cuando la búsqueda en la página del navegador abre un grupo plegado.",
  "A destination. It renders an `<a>` inside an `<li>`; `render` swaps in your router's link, which has no styling of its own. On the rail its label becomes a tooltip on the trailing side and stays in the link's accessible name.":
    "Un destino. Renderiza un `<a>` dentro de un `<li>`; `render` pone en su lugar el enlace de tu enrutador, que no trae estilos propios. En el riel su etiqueta pasa a ser un tooltip en el lado final y se mantiene en el nombre accesible del enlace.",
  "A 16px glyph. It is what the rail shows.":
    "Un glifo de 16px. Es lo que muestra el riel.",
  'The current page: sets `aria-current="page"` and the selected look.':
    'La página actual: pone `aria-current="page"` y el aspecto de seleccionado.',
  "The sidebar. On desktop an `<aside>` that sticks to the viewport and collapses to a rail; on a phone the same children open in a drawer from the starting edge. Inside it, `group-data-collapsed/sidebar:` targets the rail — hide a product name, for instance, and keep its logo.":
    "La barra lateral. En escritorio es un `<aside>` que se queda fijo al viewport y se pliega a un riel; en un teléfono los mismos hijos se abren en un drawer desde el borde inicial.\n\nDentro de ella, `group-data-collapsed/sidebar:` apunta al riel: esconde el nombre de un producto, por ejemplo, y conserva su logo.",
  "Accessible name of the sidebar, and the drawer's title on a phone.":
    "Nombre accesible de la barra lateral, y título del drawer en un teléfono.",
  "The bottom of the sidebar, pushed down by the navigation: an account, a help link.":
    "El pie de la barra lateral, empujado hacia abajo por la navegación: una cuenta, un enlace de ayuda.",
  "The top of the sidebar: a logo, a workspace switcher.":
    "La parte superior de la barra lateral: un logo, un selector de espacio de trabajo.",
  "Collapses the sidebar on desktop and opens its drawer on a phone. `aria-expanded` reports the sidebar the reader can see.":
    "Pliega la barra lateral en escritorio y abre su drawer en un teléfono. `aria-expanded` informa de la barra lateral que quien lee puede ver.",
  'Accessible name of the button. Defaults to `"Toggle sidebar"`.':
    'Nombre accesible del botón. Por defecto, `"Toggle sidebar"`.',
  "The behaviour of `AppShell`, with no markup: the collapsed and drawer states, the phone/desktop switch, and the keyboard shortcut. Use it directly to build a shell of your own and keep the same behaviour.":
    "El comportamiento de `AppShell`, sin marcado: los estados de plegado y de drawer, el cambio entre teléfono y escritorio, y el atajo de teclado. Úsalo directamente para construir un shell propio y conservar el mismo comportamiento.",
  "A text input that suggests as you type. The typed text is the answer; picking a suggestion is a shortcut, not a requirement — which is the whole difference from `Combobox`, where free text is never a valid value. Use it for search boxes and for fields that accept anything but usually repeat (a city, a tag, a commit message). Use `Combobox` when the value must come from a known list. `value` and `onValueChange` hold the **input text**, not the selected item.":
    "Un campo de texto que sugiere mientras escribes. El texto escrito es la respuesta; elegir una sugerencia es un atajo, no un requisito, y esa es toda la diferencia con `Combobox`, donde el texto libre nunca es un valor válido.\n\nÚsalo para cajas de búsqueda y para campos que aceptan cualquier cosa pero suelen repetirse (una ciudad, una etiqueta, un mensaje de commit). Usa `Combobox` cuando el valor tiene que salir de una lista conocida.\n\n`value` y `onValueChange` contienen el **texto del campo**, no el elemento seleccionado.",
  "The uncontrolled input value of the autocomplete when it's initially rendered. To render a controlled autocomplete, use the `value` prop instead.":
    "El valor no controlado del campo del autocompletado en su primer render.\n\nPara un autocompletado controlado, usa la prop `value`.",
  "Identifies the form that owns the internal input. Useful when the autocomplete is rendered outside the form.":
    "Identifica el formulario al que pertenece el input interno. Es útil cuando el autocompletado se renderiza fuera del formulario.",
  "Filter function used to match items against the input query.":
    "Función de filtro con la que se comparan los elementos con lo escrito en el campo.",
  "The id of the component.": "El id del componente.",
  "Whether list items are presented in a grid layout. When enabled, arrow keys navigate across rows and columns inferred from DOM rows.":
    "Si los elementos de la lista se presentan en cuadrícula. Cuando está activo, las flechas navegan por filas y columnas deducidas de las filas del DOM.",
  "Whether the list is rendered inline without using the component's own popup. Specify `open` unconditionally in conjunction with this prop so the list is considered visible: `<Autocomplete.Root inline open>`":
    "Si la lista se renderiza en línea, sin usar el popup propio del componente.\n\nIndica `open` sin condiciones junto con esta prop para que la lista se considere visible: `<Autocomplete.Root inline open>`",
  "The input value of the autocomplete. Use when controlled.":
    "El valor del campo del autocompletado. Úsalo cuando es controlado.",
  "Event handler called when the popup is opened or closed.":
    "Manejador que se llama cuando el popup se abre o se cierra.",
  "Identifies the field when a form is submitted.":
    "Identifica el campo cuando se envía un formulario.",
  "Determines if the popup enters a modal state when open. - `true`: user interaction is limited to the popup: document page scroll is locked and pointer interactions on outside elements are disabled. - `false`: user interaction with the rest of the document is allowed. On touch devices, a `true` modal blocks outside taps but leaves the page scrollable unless the popup spans nearly the full viewport width, matching native iOS behavior.":
    "Determina si el popup entra en estado modal cuando está abierto.\n\n- `true`: la interacción del usuario queda limitada al popup: el desplazamiento de la página se bloquea y las interacciones con el puntero sobre los elementos de fuera se desactivan.\n- `false`: se permite la interacción con el resto del documento.\n\nEn dispositivos táctiles, un modal `true` bloquea los toques de fuera pero deja la página desplazable, salvo que el popup ocupe casi todo el ancho del viewport, igual que el comportamiento nativo de iOS.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the autocomplete after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the autocomplete completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the autocomplete imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del autocompletado cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, el autocompletado termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el autocompletado de forma imperativa al llamarla.",
  "Whether the popup is currently open. Use when controlled.":
    "Si el popup está abierto en este momento. Úsalo cuando es controlado.",
  "Whether the popup is initially open. To render a controlled popup, use the `open` prop instead.":
    "Si el popup está abierto al inicio.\n\nPara un popup controlado, usa la prop `open`.",
  "Event handler called after any animations complete when the popup is opened or closed.":
    "Manejador que se llama cuando terminan las animaciones al abrir o cerrar el popup.",
  "When the item values are objects (`<Autocomplete.Item value={object}>`), this function converts the object value to a string representation for both display in the input and form submission. If the shape of the object is `{ value, label }`, the label will be used automatically without needing to specify this prop.":
    "Cuando los valores de los elementos son objetos (`<Autocomplete.Item value={object}>`), esta función convierte el objeto en un texto, tanto para mostrarlo en el campo como para enviar el formulario. Si el objeto tiene la forma `{ value, label }`, se usa la etiqueta automáticamente sin necesidad de indicar esta prop.",
  "Whether the first matching item is highlighted automatically. - `true`: highlight after the user types and keep the highlight while the query changes. - `'always'`: always highlight the first item.":
    "Si el primer elemento que coincide se resalta automáticamente.\n\n- `true`: resalta después de que el usuario escribe y mantiene el resaltado mientras cambia la consulta.\n- `'always'`: resalta siempre el primer elemento.",
  "Whether the highlighted item should be preserved when the pointer leaves the list.":
    "Si el elemento resaltado se conserva cuando el puntero sale de la lista.",
  "Whether moving the pointer over items should highlight them. Disabling this prop allows CSS `:hover` to be differentiated from the `:focus` (`data-highlighted`) state.":
    "Si al pasar el puntero sobre los elementos se resaltan. Desactivar esta prop permite distinguir el `:hover` de CSS del estado `:focus` (`data-highlighted`).",
  "Whether the popup opens when clicking the input.":
    "Si el popup se abre al hacer clic en el campo.",
  "Filtered items to display in the list. When provided, the list uses these items instead of filtering the `items` prop internally. When `items` is also provided, this array must preserve its flat or grouped structure. Nullish entries are not supported, as in `items`. Use when you want to control filtering logic externally with the `useFilter()` hook.":
    "Elementos ya filtrados que se muestran en la lista. Cuando se indica, la lista usa estos elementos en vez de filtrar internamente la prop `items`. Cuando también se indica `items`, este arreglo debe conservar su estructura plana o agrupada. No se admiten entradas nulas, igual que en `items`. Úsalo cuando quieras controlar el filtrado desde fuera con el hook `useFilter()`.",
  "Whether the user must choose a value before submitting a form.":
    "Si el usuario debe elegir un valor antes de enviar un formulario.",
  "Whether the user should be unable to choose a different option from the popup.":
    "Si se impide que el usuario elija otra opción del popup.",
  "Whether to loop keyboard focus back to the input when the end of the list is reached while using the arrow keys. The first item can then be reached by pressing <kbd>ArrowDown</kbd> again from the input, or the last item can be reached by pressing <kbd>ArrowUp</kbd> from the input. The input is always included in the focus loop per [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/). When disabled, focus does not move when on the last element and the user presses <kbd>ArrowDown</kbd>, or when on the first element and the user presses <kbd>ArrowUp</kbd>.":
    "Si el foco del teclado vuelve al campo al llegar al final de la lista con las flechas. El primer elemento se alcanza entonces pulsando otra vez <kbd>ArrowDown</kbd> desde el campo, y el último pulsando <kbd>ArrowUp</kbd> desde el campo. El campo siempre forma parte del ciclo del foco, según las [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/). Cuando está desactivado, el foco no se mueve si está en el último elemento y el usuario pulsa <kbd>ArrowDown</kbd>, ni si está en el primero y pulsa <kbd>ArrowUp</kbd>.",
  "Callback fired when an item is highlighted or unhighlighted. Receives the highlighted item value (or `undefined` if no item is highlighted) and event details with a `reason` property describing why the highlight changed. The `reason` can be: - `'keyboard'`: the highlight changed due to keyboard navigation. - `'pointer'`: the highlight changed due to pointer hovering. The event may be a `MouseEvent` rather than a `PointerEvent`. - `'none'`: the highlight changed for another reason, such as typing, `autoHighlight`, the item list changing, or the popup opening or closing.":
    "Callback que se dispara cuando un elemento se resalta o deja de estarlo. Recibe el valor del elemento resaltado (o `undefined` si no hay ninguno) y los detalles del evento, con una propiedad `reason` que describe por qué cambió el resaltado. `reason` puede ser:\n\n- `'keyboard'`: el resaltado cambió por la navegación con el teclado.\n- `'pointer'`: el resaltado cambió al pasar el puntero. El evento puede ser un `MouseEvent` en vez de un `PointerEvent`.\n- `'none'`: el resaltado cambió por otro motivo, como escribir, `autoHighlight`, un cambio en la lista de elementos, o la apertura o el cierre del popup.",
  "A ref to the hidden input element.": "Una ref al elemento input oculto.",
  "Whether the items are being externally virtualized.":
    "Si los elementos se virtualizan desde fuera.",
  "The maximum number of items to display in the list.":
    "El número máximo de elementos que se muestran en la lista.",
  "The locale to use for string comparison. Defaults to the user's runtime locale.":
    "La configuración regional que se usa para comparar textos. Por defecto, la del entorno del usuario.",
  "Whether clicking an item should submit the autocomplete's owning form. By default, clicking an item via a pointer or <kbd>Enter</kbd> key does not submit the owning form. Useful when the autocomplete is used as a single-field form search input.":
    "Si hacer clic en un elemento envía el formulario al que pertenece el autocompletado. Por defecto, elegir un elemento con el puntero o con la tecla <kbd>Enter</kbd> no envía el formulario. Es útil cuando el autocompletado es el campo de búsqueda de un formulario de un solo campo.",
  "Controls how the autocomplete behaves with respect to list filtering and inline autocompletion. - `list` (default): items are dynamically filtered based on the input value. The input value does not change based on the active item. - `both`: items are dynamically filtered based on the input value, which will temporarily change based on the active item (inline autocompletion). - `inline`: items are static (not filtered), and the input value will temporarily change based on the active item (inline autocompletion). - `none`: items are static (not filtered), and the input value will not change based on the active item.":
    "Controla cómo se comporta el autocompletado respecto al filtrado de la lista y al autocompletado en línea.\n\n- `list` (por defecto): los elementos se filtran dinámicamente según el valor del campo. El valor del campo no cambia según el elemento activo.\n- `both`: los elementos se filtran dinámicamente según el valor del campo, que cambia temporalmente según el elemento activo (autocompletado en línea).\n- `inline`: los elementos son estáticos (no se filtran) y el valor del campo cambia temporalmente según el elemento activo (autocompletado en línea).\n- `none`: los elementos son estáticos (no se filtran) y el valor del campo no cambia según el elemento activo.",
  "Event handler called when the input value of the autocomplete changes.":
    "Manejador que se llama cuando cambia el valor del campo del autocompletado.",
  "The items to be displayed in the list. Can be either a flat array of items or an array of groups with items. Nullish entries are not supported: remove them from the data before passing it.":
    "Los elementos que se muestran en la lista. Puede ser un arreglo plano de elementos o un arreglo de grupos con elementos. No se admiten entradas nulas: quítalas de los datos antes de pasarlos.",
  "Bundles the portal, positioner and list so consumers only compose the items.":
    "Agrupa el portal, el posicionador y la lista para que quien lo usa componga solo los elementos.",
  "Either plain nodes, or a render function called once per suggestion that survived the filter. The function form is the usual one. Annotate the item yourself — `{(tag: Tag) => …}`. The parameter is typed `never` rather than Base UI's `any`, which accepts any annotation you give it while keeping `any` out of the kit's public types.":
    "Nodos normales, o una función de render que se llama una vez por cada sugerencia que pasó el filtro. La forma de función es la habitual.\n\nAnota tú el elemento: `{(tag: Tag) => …}`. El parámetro está tipado como `never` en vez del `any` de Base UI, lo que acepta cualquier anotación que le des y mantiene `any` fuera de los tipos públicos del kit.",
  "Shown when nothing matches. Unlike `Combobox` this is not a dead end — whatever is typed remains a valid value. It is a prop rather than a child because Base UI renders the empty state as a *sibling* of the list — passing it as a second child would put it inside, where it would be treated as a suggestion.":
    "Se muestra cuando nada coincide. A diferencia de `Combobox`, esto no es un callejón sin salida: lo que se haya escrito sigue siendo un valor válido.\n\nEs una prop y no un hijo porque Base UI renderiza el estado vacío como *hermano* de la lista; pasarlo como segundo hijo lo pondría dentro, donde se trataría como una sugerencia.",
  "Determines the element to focus when the popup is opened. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (first tabbable element or popup). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se abre el popup.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (primer elemento tabulable o el popup).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "Determines the element to focus when the popup is closed. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (trigger or previously focused element). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se cierra el popup.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (el disparador o el elemento que tenía el foco antes).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "Items to be rendered within this group. When provided, child `Collection` components will use these items.":
    "Elementos que se renderizan dentro de este grupo. Cuando se indica, los componentes `Collection` hijos usan estos elementos.",
  "The input and its clear control. There is no open button on purpose: an autocomplete suggests while you type rather than presenting a list to browse.":
    "El campo y su control para borrar. No hay botón de abrir a propósito: un autocompletado sugiere mientras escribes, no presenta una lista para recorrer.",
  'Accessible name of the clear button. Defaults to `"Clear"`.':
    'Nombre accesible del botón de borrar. Por defecto, `"Clear"`.',
  "An optional click handler for the item when selected. It fires when clicking the item with the pointer, as well as when pressing `Enter` with the keyboard if the item is highlighted when the `Input` or `List` element has focus.":
    "Un manejador de clic opcional para el elemento cuando se selecciona. Se dispara al hacer clic en el elemento con el puntero, y también al pulsar `Enter` con el teclado si el elemento está resaltado mientras el foco está en el elemento `Input` o `List`.",
  "The index of the item in the list. Improves performance when specified by avoiding the need to calculate the index automatically from the DOM.":
    "El índice del elemento en la lista. Indicarlo mejora el rendimiento, porque evita calcular el índice automáticamente a partir del DOM.",
  "A unique value that identifies this item.":
    "Un valor único que identifica este elemento.",
  "Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `true` if the rendered element is a native button.":
    "Si el componente renderiza un elemento `<button>` nativo cuando se lo reemplaza con la prop `render`. Ponlo en `true` si el elemento renderizado es un botón nativo.",
  "Person or entity image with a fallback. The fallback appears while the image loads and stays if it fails, so a broken URL never leaves a hole in the layout. The image is decorative here: put the person's name in the surrounding text, not in an `alt`, so a screen reader reads it once rather than twice.":
    "Imagen de una persona o entidad con un respaldo. El respaldo aparece mientras la imagen carga y se queda si falla, así que una URL rota nunca deja un hueco en el layout.\n\nAquí la imagen es decorativa: pon el nombre de la persona en el texto que la rodea, no en un `alt`, para que el lector de pantalla lo lea una vez y no dos.",
  "Usually initials. Keep it to two characters so it fits at every size.":
    "Normalmente las iniciales. Déjalo en dos caracteres para que quepa en todos los tamaños.",
  "How long to wait before showing the fallback. Specified in milliseconds.":
    "Cuánto esperar antes de mostrar el respaldo. Se indica en milisegundos.",
  'A row of overlapping avatars with the overflow collapsed into a count. The stack is decorative: it is announced as a single "N people" label rather than as a list of images, because a screen reader reading eight avatars in a row tells you nothing useful. Give it an `aria-label` naming the group.':
    'Una fila de avatares superpuestos, con el excedente resumido en un número.\n\nLa pila es decorativa: se anuncia como una sola etiqueta "N personas" y no como una lista de imágenes, porque un lector de pantalla que lee ocho avatares seguidos no dice nada útil. Dale un `aria-label` que nombre al grupo.',
  "How many avatars to show before collapsing the rest into a count. Everything beyond this is replaced by a `+N` badge.":
    "Cuántos avatares se muestran antes de resumir el resto en un número. Todo lo que pase de aquí se reemplaza por una insignia `+N`.",
  'Whether the image element stays mounted and loads in place instead of being preloaded. Supports `loading="lazy"` and optimized image components such as `next/image`.':
    'Si el elemento de imagen se queda montado y carga en su sitio en vez de precargarse. Admite `loading="lazy"` y componentes de imagen optimizados como `next/image`.',
  "Callback fired when the loading status changes.":
    "Callback que se dispara cuando cambia el estado de carga.",
  "Short, non-interactive status label. Renders a `<span>`, so it can sit inline inside a sentence, a table cell or a card footer. It carries no ARIA role: the text itself is the meaning. If the badge conveys a state that changes at runtime, announce that change from the surrounding live region rather than from here.":
    "Etiqueta de estado corta y no interactiva. Renderiza un `<span>`, así que puede ir en línea dentro de una frase, una celda de tabla o el pie de una tarjeta.\n\nNo lleva ningún rol ARIA: el texto es el significado. Si la insignia comunica un estado que cambia en tiempo de ejecución, anuncia ese cambio desde la región viva que la rodea y no desde aquí.",
  "Intent of the label. `neutral` for plain metadata, `success`, `warning` and `danger` for state, `accent` to tie it to the current brand, `outline` when the badge sits on an already busy surface.":
    "Intención de la etiqueta. `neutral` para metadatos simples; `success`, `warning` y `danger` para estados; `accent` para ligarla a la marca actual; `outline` cuando la insignia va sobre una superficie ya cargada.",
  "`solid` fills the badge with the variant's colour. `soft` tints it and keeps the ink of the page, for a status that repeats down a dense table. `neutral` and `outline` look the same in both.":
    "`solid` rellena la insignia con el color de la variante. `soft` la tiñe y conserva la tinta de la página, para un estado que se repite a lo largo de una tabla densa. `neutral` y `outline` se ven igual en las dos.",
  'Where the current page sits in the hierarchy, as a `<nav>` landmark around an ordered list. The last entry is a `BreadcrumbPage`, which carries `aria-current="page"`; every other entry is a `BreadcrumbLink`.':
    'Dónde está la página actual en la jerarquía, como un landmark `<nav>` alrededor de una lista ordenada. La última entrada es un `BreadcrumbPage`, que lleva `aria-current="page"`; todas las demás son un `BreadcrumbLink`.',
  'Accessible name of the landmark. Defaults to `"Breadcrumb"`.':
    'Nombre accesible del landmark. Por defecto, `"Breadcrumb"`.',
  "Stands in for the levels a long trail collapses. On its own it is only a marker; wrap it in a `DropdownMenuTrigger` to let the reader reach the hidden levels.":
    "Ocupa el lugar de los niveles que una ruta larga pliega. Por sí solo es solo una marca; envuélvelo en un `DropdownMenuTrigger` para que quien lee llegue a los niveles ocultos.",
  'What a screen reader hears in place of the glyph. Defaults to `"More pages"`.':
    'Lo que oye un lector de pantalla en lugar del glifo. Por defecto, `"More pages"`.',
  "An ancestor page. It renders an `<a>`; `render` swaps in your router's link — `render={<NextLink href=\"/projects\" />}` — which has no styling of its own, so the breadcrumb's styling is applied to it.":
    'Una página antecesora. Renderiza un `<a>`; `render` pone en su lugar el enlace de tu enrutador, `render={<NextLink href="/projects" />}`, que no trae estilos propios, así que recibe los del breadcrumb.',
  "The current page: not a link, and marked as the current one for assistive tech.":
    "La página actual: no es un enlace, y se marca como la actual para las tecnologías de asistencia.",
  "The glyph between two entries, hidden from assistive tech — the list already says where one entry ends. It points from parent to child, so it mirrors in a right-to-left document. Pass children to draw your own.":
    "El glifo entre dos entradas, oculto para las tecnologías de asistencia: la lista ya dice dónde termina cada entrada. Apunta del padre al hijo, así que se refleja en un documento de derecha a izquierda. Pasa hijos para dibujar el tuyo.",
  'Trigger for an action. Renders a native `<button>`, so keyboard activation, focus and form participation come from the platform rather than from JavaScript. Defaults to `type="button"` so it never submits a surrounding form by accident; pass `type="submit"` explicitly when that is what you want. To render a link that looks like a button, style an `<a>` with `buttonVariants()` instead of nesting one inside — a button containing a link is invalid markup.':
    'Dispara una acción. Renderiza un `<button>` nativo, así que la activación con el teclado, el foco y la participación en formularios vienen de la plataforma y no de JavaScript.\n\nPor defecto es `type="button"`, para que nunca envíe por accidente el formulario que lo rodea; pasa `type="submit"` de forma explícita cuando eso sea lo que quieres.\n\nPara un enlace con aspecto de botón, da estilo a un `<a>` con `buttonVariants()` en vez de anidar uno dentro: un botón que contiene un enlace es marcado inválido.',
  "Visual weight. `solid` for the one primary action on the screen, `outline` and `ghost` for secondary ones, `danger` for destructive actions, `danger-ghost` for a destructive action that is not the point of the screen, `success` / `warning` for an action whose outcome has a colour of its own, and `link` for one that reads as a link in a row or inside a sentence.":
    "Peso visual. `solid` para la única acción principal de la pantalla, `outline` y `ghost` para las secundarias, `danger` para acciones destructivas, `danger-ghost` para una acción destructiva que no es el centro de la pantalla, `success` / `warning` para una acción cuyo resultado tiene un color propio, y `link` para una que se lee como un enlace en una fila o dentro de una frase.",
  "Control height. `sm` suits dense toolbars and table rows. The `icon-*` steps are squares of the same heights, for a glyph-only button that needs an `aria-label`.":
    "Altura del control. `sm` va bien en barras de herramientas densas y filas de tabla. Los pasos `icon-*` son cuadrados de las mismas alturas, para un botón solo con glifo que necesita un `aria-label`.",
  "Shows a spinner and makes the button inert while an action is in flight. The label stays visible on purpose: replacing it with a spinner alone loses what the button was going to do, and the button would resize under the pointer. The `icon-*` sizes are the exception: their only content is the glyph, and the spinner takes its place, so the square keeps its size and the `aria-label` still says what it does.":
    "Muestra un spinner y deja el botón inerte mientras una acción está en curso.\n\nLa etiqueta sigue visible a propósito: reemplazarla solo por un spinner pierde lo que el botón iba a hacer, y el botón cambiaría de tamaño bajo el puntero. Los tamaños `icon-*` son la excepción: su único contenido es el glifo y el spinner ocupa su lugar, así que el cuadrado conserva su tamaño y el `aria-label` sigue diciendo qué hace.",
  "Surface container for a single unit of content. Compose it with `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` and `CardFooter`; every part is a plain element with a `data-slot`, so nothing here traps you into one layout.":
    "Contenedor de superficie para una sola unidad de contenido. Compónlo con `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` y `CardFooter`; cada parte es un elemento simple con un `data-slot`, así que nada aquí te ata a un solo layout.",
  "Heading level, so the card slots into the page's outline. Defaults to `3`, a card inside a section with its own `h2`; use `2` for a card that is itself a section of the page, right under its `h1`, and `1` for a card that is the whole page — a sign-in form. The size stays the same: pass a `className` to change it.":
    "Nivel del encabezado, para que la tarjeta encaje en el esquema de la página. Por defecto, `3`: una tarjeta dentro de una sección con su propio `h2`. Usa `2` para una tarjeta que es ella misma una sección de la página, justo bajo su `h1`, y `1` para una tarjeta que es la página entera, como un formulario de inicio de sesión. El tamaño no cambia: pasa un `className` para cambiarlo.",
  'Binary choice. Renders a real focusable control with the checked state exposed to assistive technology, and participates in form submission through `name`. Uncontrolled by default — pass `checked` with `onCheckedChange` to drive it. Set `indeterminate` for the "some but not all" state of a parent checkbox. It has no built-in label: put it inside a `Field` with a `FieldLabel`, or wrap both in a `<label>`.':
    'Elección binaria. Renderiza un control real que recibe el foco, con el estado marcado expuesto a las tecnologías de asistencia, y participa en el envío de formularios mediante `name`.\n\nNo controlado por defecto: pasa `checked` con `onCheckedChange` para manejarlo. Pon `indeterminate` para el estado "algunas pero no todas" de una casilla madre.\n\nNo trae etiqueta: ponlo dentro de un `Field` con un `FieldLabel`, o envuelve ambos en un `<label>`.',
  "Whether the checkbox is initially ticked. To render a controlled checkbox, use the `checked` prop instead.":
    "Si la casilla está marcada al inicio.\n\nPara una casilla controlada, usa la prop `checked`.",
  "Identifies the form that owns the hidden input. Useful when the checkbox is rendered outside the form.":
    "Identifica el formulario al que pertenece el input oculto. Es útil cuando la casilla se renderiza fuera del formulario.",
  "The id of the input element.": "El id del elemento input.",
  'The checkbox\'s value. Identifies it within a [Checkbox Group](https://base-ui.com/react/components/checkbox-group), falling back to `name` when omitted. When submitting a form, a checked box submits `value`; with no `value`, it submits the native "on".':
    'El valor de la casilla. La identifica dentro de un [Checkbox Group](https://base-ui.com/react/components/checkbox-group), y si se omite se usa `name`. Al enviar un formulario, una casilla marcada envía `value`; sin `value`, envía el "on" nativo.',
  "Whether the user must tick the checkbox before submitting a form.":
    "Si el usuario debe marcar la casilla antes de enviar un formulario.",
  "Whether the user should be unable to tick or untick the checkbox.":
    "Si se impide que el usuario marque o desmarque la casilla.",
  "A ref to access the hidden `<input>` element.":
    "Una ref para acceder al elemento `<input>` oculto.",
  "Whether the checkbox is currently ticked. To render an uncontrolled checkbox, use the `defaultChecked` prop instead.":
    "Si la casilla está marcada en este momento.\n\nPara una casilla no controlada, usa la prop `defaultChecked`.",
  "Event handler called when the checkbox is ticked or unticked.":
    "Manejador que se llama cuando la casilla se marca o se desmarca.",
  "Whether the checkbox is in a mixed state: neither ticked, nor unticked.":
    "Si la casilla está en un estado mixto: ni marcada ni desmarcada.",
  "Whether the checkbox controls a group of child checkboxes. Must be used in a [Checkbox Group](https://base-ui.com/react/components/checkbox-group).":
    "Si la casilla controla un grupo de casillas hijas.\n\nDebe usarse dentro de un [Checkbox Group](https://base-ui.com/react/components/checkbox-group).",
  "The value submitted with the form when the checkbox is unchecked. By default, unchecked checkboxes do not submit any value, matching native checkbox behavior.":
    "El valor que se envía con el formulario cuando la casilla no está marcada. Por defecto, las casillas sin marcar no envían ningún valor, igual que la casilla nativa.",
  'Several checkboxes that submit as one value: an array of the checked names. For the "select all" pattern, make the group controlled, list every child value in `allValues`, and mark the parent `Checkbox` with `parent`. The group then drives the parent\'s indeterminate state itself — the part that is tedious to get right by hand, because "some but not all" has to survive every individual toggle. Wrap it in a `Fieldset` when the group needs a visible heading.':
    'Varias casillas que se envían como un solo valor: un arreglo con los nombres marcados.\n\nPara el patrón "seleccionar todo", haz el grupo controlado, lista el valor de cada hija en `allValues` y marca el `Checkbox` madre con `parent`. El grupo maneja entonces por sí mismo el estado indeterminado de la madre, que es la parte tediosa de hacer bien a mano, porque "algunas pero no todas" tiene que sobrevivir a cada cambio individual.\n\nEnvuélvelo en un `Fieldset` cuando el grupo necesite un encabezado visible.',
  "Names of the checkboxes in the group that should be initially ticked. To render a controlled checkbox group, use the `value` prop instead.":
    "Nombres de las casillas del grupo que deben estar marcadas al inicio.\n\nPara un grupo de casillas controlado, usa la prop `value`.",
  "Names of the checkboxes in the group that should be ticked. To render an uncontrolled checkbox group, use the `defaultValue` prop instead.":
    "Nombres de las casillas del grupo que deben estar marcadas.\n\nPara un grupo de casillas no controlado, usa la prop `defaultValue`.",
  "Event handler called when a checkbox in the group is ticked or unticked. Provides the new value as an argument.":
    "Manejador que se llama cuando una casilla del grupo se marca o se desmarca. Recibe el nuevo valor como argumento.",
  "Names of all checkboxes in the group. Use this when creating a parent checkbox.":
    "Nombres de todas las casillas del grupo. Úsalo al crear una casilla madre.",
  'One section that shows and hides. It is the `Accordion` without the group: no shared state, no "only one open at a time". Use it for a single "show more"; use `Accordion` when several sections compete for the same space. The panel animates from `--collapsible-panel-height`, which Base UI measures for you — `height: auto` cannot be transitioned.':
    'Una sección que se muestra y se oculta. Es el `Accordion` sin el grupo: sin estado compartido, sin "solo una abierta a la vez".\n\nÚsalo para un solo "mostrar más"; usa `Accordion` cuando varias secciones compiten por el mismo espacio.\n\nEl panel se anima desde `--collapsible-panel-height`, que Base UI mide por ti: `height: auto` no admite transición.',
  "Whether the collapsible panel is currently open. To render an uncontrolled collapsible, use the `defaultOpen` prop instead.":
    "Si el panel plegable está abierto en este momento.\n\nPara un plegable no controlado, usa la prop `defaultOpen`.",
  "Whether the collapsible panel is initially open. To render a controlled collapsible, use the `open` prop instead.":
    "Si el panel plegable está abierto al inicio.\n\nPara un plegable controlado, usa la prop `open`.",
  "Whether to keep the element in the DOM while the panel is hidden. This prop is ignored when `hiddenUntilFound` is used.":
    "Si el elemento se mantiene en el DOM mientras el panel está oculto. Esta prop se ignora cuando se usa `hiddenUntilFound`.",
  "A `Select` you can type into. Base UI filters the list as you type, keeps the listbox semantics and the keyboard navigation, and restricts the answer to the items you supplied — free text is never a valid value. Reach for `Autocomplete` instead when the typed text is itself the answer and the suggestions are only a shortcut. Pass `items` and render each one from `ComboboxContent`'s render function, so filtering and rendering stay in agreement. `multiple` switches the input to chips.":
    "Un `Select` en el que se puede escribir. Base UI filtra la lista mientras escribes, conserva la semántica de listbox y la navegación con teclado, y limita la respuesta a los elementos que le diste: el texto libre nunca es un valor válido.\n\nUsa `Autocomplete` cuando el texto escrito es la respuesta y las sugerencias son solo un atajo.\n\nPasa `items` y renderiza cada uno desde la función de render de `ComboboxContent`, para que el filtrado y el render coincidan. `multiple` cambia el campo a chips.",
  "Identifies the form that owns the internal input. Useful when the combobox is rendered outside the form.":
    "Identifica el formulario al que pertenece el input interno. Es útil cuando el combobox se renderiza fuera del formulario.",
  "Filter function used to match items vs input query. Receives the source item, which is the derived value's item when `items` is a `createItems()` collection, and the item itself otherwise.":
    "Función de filtro con la que se comparan los elementos con lo escrito en el campo. Recibe el elemento de origen, que es el elemento del valor derivado cuando `items` es una colección de `createItems()`, y el propio elemento en los demás casos.",
  "Whether the list is rendered inline without using the component's own popup. Specify `open` unconditionally in conjunction with this prop so the list is considered visible: `<Combobox.Root inline open>` In a `Combobox.Root` > `Dialog.Root` composition, bind the Combobox's `open` and `onOpenChange` props to the `Dialog`'s `open` and `onOpenChange` state instead so the component resets its transient state (filter query, highlighted item, and input value) when the dialog closes.":
    "Si la lista se renderiza en línea, sin usar el popup propio del componente.\n\nIndica `open` sin condiciones junto con esta prop para que la lista se considere visible: `<Combobox.Root inline open>`\n\nEn una composición `Combobox.Root` > `Dialog.Root`, enlaza las props `open` y `onOpenChange` del Combobox con el estado `open` y `onOpenChange` del `Dialog`, para que el componente restablezca su estado pasajero (la consulta del filtro, el elemento resaltado y el valor del campo) cuando el diálogo se cierra.",
  "The items to be displayed in the list. Can be a flat array of items, an array of groups with items, or a collection created by the `createItems()` function, which derives each item's selection value and label. Nullish entries are not supported: remove them from the data before passing it.":
    "Los elementos que se muestran en la lista. Puede ser un arreglo plano de elementos, un arreglo de grupos con elementos, o una colección creada con la función `createItems()`, que deriva el valor de selección y la etiqueta de cada elemento. No se admiten entradas nulas: quítalas de los datos antes de pasarlos.",
  "The input value of the combobox. Use when controlled.":
    "El valor del campo del combobox. Úsalo cuando es controlado.",
  "The uncontrolled input value when initially rendered. To render a controlled input, use the `inputValue` prop instead.":
    "El valor no controlado del campo en su primer render.\n\nPara un campo controlado, usa la prop `inputValue`.",
  "Filtered items to display in the list. When provided, the list uses these items instead of filtering the `items` prop internally. When `items` is also provided, this array must preserve its flat or grouped structure. With a `createItems()` collection, pass source items rather than derived values. Nullish entries are not supported, as in `items`. Use when you want to control filtering logic externally with the `useFilter()` hook.":
    "Elementos ya filtrados que se muestran en la lista. Cuando se indica, la lista usa estos elementos en vez de filtrar internamente la prop `items`. Cuando también se indica `items`, este arreglo debe conservar su estructura plana o agrupada. Con una colección de `createItems()`, pasa los elementos de origen y no los valores derivados. No se admiten entradas nulas, igual que en `items`. Úsalo cuando quieras controlar el filtrado desde fuera con el hook `useFilter()`.",
  "Whether multiple items can be selected.":
    "Si se pueden seleccionar varios elementos.",
  "Provides a hint to the browser for autofill.":
    "Da una pista al navegador para el autorrelleno.",
  "Whether the first matching item is highlighted automatically while filtering.":
    "Si el primer elemento que coincide se resalta automáticamente mientras se filtra.",
  "When the item values are objects (`<Combobox.Item value={object}>`), this function converts the object value to a string representation for display in the input. If the shape of the object is `{ value, label }`, the label will be used automatically without needing to specify this prop. With a `createItems()` collection, this receives the derived value, and the collection's `getLabel` takes precedence for values it can resolve.":
    "Cuando los valores de los elementos son objetos (`<Combobox.Item value={object}>`), esta función convierte el objeto en un texto para mostrarlo en el campo. Si el objeto tiene la forma `{ value, label }`, se usa la etiqueta automáticamente sin necesidad de indicar esta prop. Con una colección de `createItems()`, recibe el valor derivado, y el `getLabel` de la colección tiene prioridad para los valores que puede resolver.",
  "When the item values are objects (`<Combobox.Item value={object}>`), this function converts the object value to a string representation for form submission. If the shape of the object is `{ value, label }`, the value will be used automatically without needing to specify this prop. With a `createItems()` collection, this receives the derived value.":
    "Cuando los valores de los elementos son objetos (`<Combobox.Item value={object}>`), esta función convierte el objeto en un texto para enviar el formulario. Si el objeto tiene la forma `{ value, label }`, se usa el valor automáticamente sin necesidad de indicar esta prop. Con una colección de `createItems()`, recibe el valor derivado.",
  "Custom comparison logic used to determine if a combobox item value matches the current selected value. Useful when item values are objects without matching referentially. With a `createItems()` collection, both arguments are derived values. Defaults to `Object.is` comparison.":
    "Lógica de comparación propia para determinar si el valor de un elemento del combobox coincide con el valor seleccionado. Es útil cuando los valores son objetos que no coinciden por referencia. Con una colección de `createItems()`, los dos argumentos son valores derivados. Por defecto compara con `Object.is`.",
  "The uncontrolled selected value of the combobox when it's initially rendered. To render a controlled combobox, use the `value` prop instead.":
    "El valor seleccionado no controlado del combobox en su primer render.\n\nPara un combobox controlado, usa la prop `value`.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the combobox after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the combobox completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the combobox imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del combobox cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, el combobox termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el combobox de forma imperativa al llamarla.",
  "Event handler called when the input value changes.":
    "Manejador que se llama cuando cambia el valor del campo.",
  "The selected value of the combobox. Use when controlled.":
    "El valor seleccionado del combobox. Úsalo cuando es controlado.",
  "Event handler called when the selected value of the combobox changes.":
    "Manejador que se llama cuando cambia el valor seleccionado del combobox.",
  "One selected item, with its own remove control.":
    "Un elemento seleccionado, con su propio control para quitarlo.",
  'Accessible name of the remove button. Say what it removes, not just "Remove".':
    'Nombre accesible del botón de quitar. Di qué quita, no solo "Remove".',
  "The `multiple` layout: selected items sit inside the input as removable chips, with the text cursor after them. The input is placed for you, after the chips.":
    "El layout de `multiple`: los elementos seleccionados van dentro del campo como chips que se pueden quitar, con el cursor de texto después de ellos. El campo se coloca por ti, después de los chips.",
  "Renders one `ComboboxChip` per selected item. Receives the current value array — the chips are yours to render because only you know the shape of an item. Annotate the item type on the component — `<ComboboxChips<Fruit>>`. It cannot be inferred from the callback's own parameter, but annotating it is what removes the cast the call site would otherwise need.":
    "Renderiza un `ComboboxChip` por cada elemento seleccionado. Recibe el arreglo de valores actual; los chips los renderizas tú porque solo tú conoces la forma de un elemento.\n\nAnota el tipo del elemento en el componente: `<ComboboxChips<Fruit>>`. No se puede inferir del parámetro del propio callback, pero anotarlo es lo que evita el cast que de otro modo haría falta donde se llama.",
  "Either plain nodes, or a render function called once per item that survived the filter. The function form is the usual one. Annotate the item yourself — `{(fruit: Fruit) => …}`. The parameter is typed `never` rather than Base UI's `any`, which accepts any annotation you give it while keeping `any` out of the kit's public types.":
    "Nodos normales, o una función de render que se llama una vez por cada elemento que pasó el filtro. La forma de función es la habitual.\n\nAnota tú el elemento: `{(fruit: Fruit) => …}`. El parámetro está tipado como `never` en vez del `any` de Base UI, lo que acepta cualquier anotación que le des y mantiene `any` fuera de los tipos públicos del kit.",
  "Shown when the filter matches nothing. Without it the popup just goes blank. It is a prop rather than a child because Base UI renders the empty state as a *sibling* of the list — passing it as a second child would put it inside, where it would be treated as an item.":
    "Se muestra cuando el filtro no encuentra nada. Sin esto el popup simplemente queda en blanco.\n\nEs una prop y no un hijo porque Base UI renderiza el estado vacío como *hermano* de la lista; pasarlo como segundo hijo lo pondría dentro, donde se trataría como un elemento.",
  "Bundles the input with its clear and open controls, so consumers compose the list rather than the plumbing.":
    "Agrupa el campo con sus controles de borrar y de abrir, para que quien lo usa componga la lista y no la fontanería.",
  'Accessible name of the clear button. Defaults to `"Clear selection"`.':
    'Nombre accesible del botón de borrar. Por defecto, `"Clear selection"`.',
  'Accessible name of the open button. Defaults to `"Open list"`.':
    'Nombre accesible del botón de abrir. Por defecto, `"Open list"`.',
  "A palette of everything the application can do, opened with ⌘K / Ctrl+K from anywhere. Type to filter by label or keyword; the arrow keys move, Enter runs, Escape closes. It is a `Dialog` around Base UI's `Autocomplete` rendered inline, so the list keeps the listbox semantics and the keyboard model of the kit's other typeaheads. The first match is always highlighted, so typing and pressing Enter runs it. Mount it once, near the root. Open it from a visible button too — a shortcut nobody can discover is not a feature: pass `open` and `onOpenChange`, or call `useCommandMenu` and render your own.":
    "Una paleta con todo lo que la aplicación puede hacer, que se abre con ⌘K / Ctrl+K desde cualquier parte. Escribe para filtrar por etiqueta o palabra clave; las flechas mueven, Enter ejecuta, Escape cierra.\n\nEs un `Dialog` alrededor del `Autocomplete` de Base UI renderizado en línea, así que la lista conserva la semántica de listbox y el modelo de teclado de los demás campos con sugerencias del kit. La primera coincidencia siempre está resaltada, de modo que escribir y pulsar Enter la ejecuta.\n\nMóntalo una vez, cerca de la raíz. Ábrelo también desde un botón visible, porque un atajo que nadie puede descubrir no es una función: pasa `open` y `onOpenChange`, o llama a `useCommandMenu` y renderiza el tuyo.",
  "The commands, in groups. Each group's `label` is its heading.":
    "Los comandos, en grupos. El `label` de cada grupo es su encabezado.",
  'The dialog\'s accessible name. Defaults to `"Command menu"`.':
    'El nombre accesible del diálogo. Por defecto, `"Command menu"`.',
  'The search field\'s accessible name. Defaults to `"Search commands"`.':
    'El nombre accesible del campo de búsqueda. Por defecto, `"Search commands"`.',
  'Defaults to `"Type a command or search…"`.':
    'Por defecto, `"Type a command or search…"`.',
  'Shown when nothing matches. Defaults to `"No results."`.':
    'Se muestra cuando nada coincide. Por defecto, `"No results."`.',
  "Controlled: whether the menu is open.":
    "Controlado: si el menú está abierto.",
  "Uncontrolled starting value of `open`. Defaults to `false`.":
    "Valor inicial no controlado de `open`. Por defecto, `false`.",
  'The letter that, with ⌘ on macOS or Ctrl elsewhere, opens and closes the menu. Defaults to `"k"`; `false` registers no shortcut. It works while typing in a field too — that is the point of a command menu.':
    'La letra que, con ⌘ en macOS o Ctrl en el resto, abre y cierra el menú. Por defecto, `"k"`; `false` no registra ningún atajo. Funciona también mientras se escribe en un campo: para eso es un menú de comandos.',
  "The groups whose commands match `query`, by label or keyword, ignoring case and accents. Empty groups are dropped, so no heading stands over nothing.":
    "Los grupos cuyos comandos coinciden con `query`, por etiqueta o palabra clave, sin distinguir mayúsculas ni acentos. Los grupos vacíos se descartan, para que ningún encabezado quede sobre nada.",
  "The behaviour of `CommandMenu`, with no markup: the open state, the ⌘K shortcut, and running a command. Pair it with `filterCommandGroups` to build a palette of your own.":
    "El comportamiento de `CommandMenu`, sin marcado: el estado de apertura, el atajo ⌘K y la ejecución de un comando. Combínalo con `filterCommandGroups` para construir una paleta propia.",
  'Turns "are you sure?" into one `await`. Mount it once near the root of your app, then call `useConfirm()` from anywhere below. It renders an `AlertDialog`, so the question cannot be dismissed by clicking away — the promise only settles on an actual answer, and closing counts as declined. Reach for `AlertDialog` directly when the dialog needs its own layout or more than two choices; this is for the common yes-or-no.':
    'Convierte el "¿estás seguro?" en un solo `await`.\n\nMóntalo una vez cerca de la raíz de tu app y luego llama a `useConfirm()` desde cualquier punto por debajo. Renderiza un `AlertDialog`, así que la pregunta no se puede descartar haciendo clic fuera: la promesa solo se resuelve con una respuesta real, y cerrar cuenta como rechazar.\n\nUsa `AlertDialog` directamente cuando el diálogo necesite su propio layout o más de dos opciones; esto es para el sí o no habitual.',
  "The confirmation handle. Only valid below a `ConfirmProvider`.":
    "El handle de confirmación. Solo es válido por debajo de un `ConfirmProvider`.",
  "The behaviour behind `ConfirmProvider`: one queued question at a time, and a promise that settles when it is answered. Split out with no JSX so a consumer can build a different confirmation dialog on the same semantics.":
    "El comportamiento detrás de `ConfirmProvider`: una pregunta en cola a la vez, y una promesa que se resuelve cuando se responde.\n\nEstá separado y sin JSX para que quien lo use pueda construir otro diálogo de confirmación con la misma semántica.",
  "A menu that opens where the pointer is, on right click or long press. Base UI supplies the menu semantics, typeahead and arrow-key navigation; the items look and behave like `DropdownMenu`'s. A context menu is a shortcut, never the only way in: touch and assistive-technology users may not be able to open it, so every action in it must also be reachable from a visible control — a `DropdownMenu` on the same row, a toolbar, a button.":
    "Un menú que se abre donde está el puntero, con clic derecho o pulsación larga. Base UI aporta la semántica de menú, la búsqueda al escribir y la navegación con flechas; los elementos se ven y se comportan como los de `DropdownMenu`.\n\nUn menú contextual es un atajo, nunca la única entrada: quienes usan pantalla táctil o tecnologías de asistencia pueden no ser capaces de abrirlo, así que cada acción que contenga debe estar también al alcance desde un control visible: un `DropdownMenu` en la misma fila, una barra de herramientas, un botón.",
  "Event handler called when the menu is opened or closed.":
    "Manejador que se llama cuando el menú se abre o se cierra.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the menu after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the menu completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the menu imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del menú cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, el menú termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el menú de forma imperativa al llamarla.",
  "Whether the menu is currently open.":
    "Si el menú está abierto en este momento.",
  "Whether the menu is initially open. To render a controlled menu, use the `open` prop instead.":
    "Si el menú está abierto al inicio.\n\nPara un menú controlado, usa la prop `open`.",
  "Event handler called after any animations complete when the menu is opened or closed.":
    "Manejador que se llama cuando terminan las animaciones al abrir o cerrar el menú.",
  "Whether to loop keyboard focus back to the first item when the end of the list is reached while using the arrow keys.":
    "Si el foco del teclado vuelve al primer elemento al llegar al final de la lista con las flechas.",
  "Callback fired when an item is highlighted or unhighlighted. Receives the highlighted item element (or `undefined` if no item is highlighted) and details containing the reason for the change, the event, and the item's text label. The `reason` can be: - `'keyboard'`: the highlight changed due to keyboard navigation. - `'pointer'`: the highlight changed due to pointer hovering. The event may be a `MouseEvent` rather than a `PointerEvent`. - `'none'`: the highlight changed for another reason, such as automatic highlighting while filtering, the item list changing, or the popup opening or closing.":
    "Callback que se dispara cuando un elemento se resalta o deja de estarlo. Recibe el elemento resaltado (o `undefined` si no hay ninguno) y los detalles, con el motivo del cambio, el evento y la etiqueta de texto del elemento. `reason` puede ser:\n\n- `'keyboard'`: el resaltado cambió por la navegación con el teclado.\n- `'pointer'`: el resaltado cambió al pasar el puntero. El evento puede ser un `MouseEvent` en vez de un `PointerEvent`.\n- `'none'`: el resaltado cambió por otro motivo, como el resaltado automático mientras se filtra, un cambio en la lista de elementos, o la apertura o el cierre del popup.",
  "The visual orientation of the menu. Controls whether roving focus uses up/down or left/right arrow keys.":
    "La orientación visual del menú. Controla si el foco itinerante usa las flechas arriba/abajo o izquierda/derecha.",
  'An item that carries its own on/off state, such as "Show hidden files".':
    'Un elemento que lleva su propio estado de activado/desactivado, como "Show hidden files".',
  "Whether the checkbox item is initially ticked. To render a controlled checkbox item, use the `checked` prop instead.":
    "Si el elemento con casilla está marcado al inicio.\n\nPara un elemento con casilla controlado, usa la prop `checked`.",
  "Overrides the text used for keyboard text navigation and filtering. Falls back to the rendered text when not provided.":
    "Reemplaza el texto que se usa para la navegación por texto con el teclado y para el filtrado. Si no se indica, se usa el texto renderizado.",
  "The click handler for the menu item.":
    "El manejador de clic del elemento del menú.",
  "Whether the checkbox item is currently ticked. To render an uncontrolled checkbox item, use the `defaultChecked` prop instead.":
    "Si el elemento con casilla está marcado en este momento.\n\nPara un elemento con casilla no controlado, usa la prop `defaultChecked`.",
  "Event handler called when the checkbox item is ticked or unticked.":
    "Manejador que se llama cuando el elemento con casilla se marca o se desmarca.",
  "Whether to close the menu when the item is clicked.":
    "Si el menú se cierra al hacer clic en el elemento.",
  "Bundles the portal and the positioner, which anchors to the pointer.":
    "Agrupa el portal y el posicionador, que se ancla al puntero.",
  'Props for the positioner. Its `anchor` opens the menu somewhere other than the pointer: a point, as `{ getBoundingClientRect: () => DOMRect.fromRect({ x, y }) }`, for a menu opened from a "…" button or a keyboard shortcut with `open` controlled on `ContextMenu`. `className` is merged with the kit\'s `z-50`.':
    'Props del posicionador. Su `anchor` abre el menú en otro lugar que no es el puntero: un punto, como `{ getBoundingClientRect: () => DOMRect.fromRect({ x, y }) }`, para un menú abierto desde un botón "…" o un atajo de teclado con `open` controlado en `ContextMenu`. `className` se combina con el `z-50` del kit.',
  "Determines the element to focus when the menu is closed. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (trigger or previously focused element). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se cierra el menú.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (el disparador o el elemento que tenía el foco antes).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "The content of the component.": "El contenido del componente.",
  "The area that opens the menu. Behaviour only: it renders a `div` with no styling, so whatever it wraps — a card, a table row, a canvas — keeps its own look.":
    "El área que abre el menú. Solo comportamiento: renderiza un `div` sin estilos, así que lo que envuelva (una tarjeta, una fila de tabla, un canvas) conserva su propio aspecto.",
  "A table that sorts, searches, paginates and selects, configured by an array of column definitions rather than by hand-written markup. A column is an object, not a component: that is what lets you memoize it, generate it from configuration and keep the sorted value and the rendered value in agreement. `accessor` reduces a row to the scalar the table sorts and searches by; `cell` takes over the rendering when a plain value is not enough. Every piece of state is controllable, and each `manual*` flag hands one stage back to you — which is how you wire a server-paginated endpoint. When the built-in layout is not what you want, call `useDataTable` directly and render your own.":
    "Una tabla que ordena, busca, pagina y selecciona, configurada con un arreglo de definiciones de columna en vez de marcado escrito a mano.\n\nUna columna es un objeto, no un componente: eso es lo que permite memoizarla, generarla desde configuración y mantener de acuerdo el valor ordenado y el valor renderizado. `accessor` reduce una fila al escalar por el que la tabla ordena y busca; `cell` se hace cargo del render cuando un valor simple no basta.\n\nCada parte del estado se puede controlar, y cada bandera `manual*` te devuelve una etapa, que es como se conecta un endpoint paginado en el servidor. Cuando el layout incluido no es el que quieres, llama a `useDataTable` directamente y renderiza el tuyo.",
  "The table's accessible name. Required, because a table without one tells a screen reader nothing about what it is listing. Pass `captionHidden` to keep it visually out of the way.":
    "El nombre accesible de la tabla. Es obligatorio, porque una tabla sin nombre no le dice a un lector de pantalla qué está listando. Pasa `captionHidden` para quitarlo de la vista.",
  "Keeps the caption available to assistive technology but off the screen.":
    "Mantiene el título disponible para las tecnologías de asistencia pero fuera de la pantalla.",
  "Shows the search box that filters across every searchable column.":
    "Muestra la caja de búsqueda que filtra en todas las columnas con búsqueda.",
  'Accessible name of the search box. Defaults to `"Search"`.':
    'Nombre accesible de la caja de búsqueda. Por defecto, `"Search"`.',
  "Renders the pagination controls. Defaults to `true`.":
    "Renderiza los controles de paginación. Por defecto, `true`.",
  'Accessible name of the pagination landmark. Defaults to `"Pagination"`; name it after the table when a page shows more than one, or the two cannot be told apart.':
    'Nombre accesible del landmark de paginación. Por defecto, `"Pagination"`; nómbralo como la tabla cuando una página muestra más de una, o no se podrán distinguir.',
  "Shows the rows-per-page picker with these choices.":
    "Muestra el selector de filas por página con estas opciones.",
  "Adds the selection column and its header checkbox.":
    "Agrega la columna de selección y la casilla de su cabecera.",
  "Swaps the body for placeholder rows while the data is on its way.":
    "Cambia el cuerpo por filas de marcador mientras llegan los datos.",
  "Placeholder row count while `loading`. Defaults to the page size.":
    "Número de filas de marcador mientras está `loading`. Por defecto, el tamaño de página.",
  "Shown when there is genuinely no data.":
    "Se muestra cuando de verdad no hay datos.",
  "Shown when a search matched nothing. Falls back to `emptyMessage`.":
    "Se muestra cuando una búsqueda no encontró nada. Si falta, se usa `emptyMessage`.",
  "Memoize this or declare it outside the component — a fresh array literal on every render re-sorts and re-filters on every render.":
    "Memoiza esto o decláralo fuera del componente: un arreglo literal nuevo en cada render vuelve a ordenar y a filtrar en cada render.",
  "Identity of a row. Needed for selection and for stable React keys. `index` is absolute across the filtered set, so falling back to it when the data has no id — `(row, i) => i` — stays unique across pages.":
    "Identidad de una fila. Hace falta para la selección y para que las keys de React sean estables.\n\n`index` es absoluto dentro del conjunto filtrado, así que recurrir a él cuando los datos no tienen id, `(row, i) => i`, sigue siendo único entre páginas.",
  "The caller sorts (usually the server). The hook only reports the change.":
    "Ordena quien llama (normalmente el servidor). El hook solo informa del cambio.",
  "The caller filters. `data` is expected to arrive already filtered.":
    "Filtra quien llama. Se espera que `data` llegue ya filtrado.",
  "1-based, like the page numbers a reader sees.":
    "Empieza en 1, como los números de página que ve quien lee.",
  "The caller paginates. `data` holds one page and `rowCount` the full total.":
    "Pagina quien llama. `data` contiene una página y `rowCount` el total completo.",
  "Total rows across all pages. Required with `manualPagination`.":
    "Total de filas entre todas las páginas. Obligatorio con `manualPagination`.",
  "The behaviour behind `DataTable`: sorting, searching, pagination and selection over a plain array, with every piece of state controllable from outside. Use it directly when you want the behaviour but not the markup — the returned instance is everything `DataTable` itself renders from. Each `manual*` flag hands one stage back to the caller, which is how a server-paginated endpoint is wired: the hook stops computing that stage and only emits the change.":
    "El comportamiento detrás de `DataTable`: orden, búsqueda, paginación y selección sobre un arreglo simple, con cada parte del estado controlable desde fuera.\n\nÚsalo directamente cuando quieras el comportamiento pero no el marcado: la instancia que devuelve es todo aquello desde lo que renderiza el propio `DataTable`.\n\nCada bandera `manual*` devuelve una etapa a quien llama, que es como se conecta un endpoint paginado en el servidor: el hook deja de calcular esa etapa y solo emite el cambio.",
  "The facts about one record, as pairs of a name and a value: a customer's email and plan, an invoice's number and due date. A real `<dl>`, so a screen reader announces each value with the term it belongs to. Wrap every pair in a `DescriptionListItem`: it is the row that is ruled off from the next one. Details take any content — a badge, a link, several lines.":
    "Los datos de un registro, como pares de nombre y valor: el correo y el plan de un cliente, el número y el vencimiento de una factura. Un `<dl>` real, así que un lector de pantalla anuncia cada valor con el término al que pertenece.\n\nEnvuelve cada par en un `DescriptionListItem`: es la fila que queda separada de la siguiente por una línea. Los detalles aceptan cualquier contenido: una insignia, un enlace, varias líneas.",
  "`horizontal` puts each term beside its details from the `sm` breakpoint up and stacks them below it; `vertical` always stacks. Defaults to `horizontal`.":
    "`horizontal` pone cada término junto a sus detalles desde el breakpoint `sm` hacia arriba y los apila por debajo de él; `vertical` apila siempre. Por defecto, `horizontal`.",
  "Its value. Long content wraps instead of widening the list.":
    "Su valor. El contenido largo salta de línea en vez de ensanchar la lista.",
  "One term with its details: a row, ruled off from the next.":
    "Un término con sus detalles: una fila, separada de la siguiente por una línea.",
  "The name of the fact.": "El nombre del dato.",
  "Modal dialog. Focus trapping, scroll locking, Escape handling and returning focus to the trigger all come from Base UI, so none of it is yours to maintain. Uncontrolled by default; pass `open` and `onOpenChange` to drive it yourself. Always give it a `DialogTitle` — it becomes the dialog's accessible name. `DialogContent` takes a `size` (`sm` to `xl`); `DialogHeader` groups the title and description, and `DialogCloseButton` adds the corner X for a dialog with no footer.":
    "Diálogo modal. La retención del foco, el bloqueo del desplazamiento, el manejo de Escape y la devolución del foco al disparador vienen de Base UI, así que nada de eso te toca mantenerlo.\n\nNo controlado por defecto; pasa `open` y `onOpenChange` para manejarlo tú. Dale siempre un `DialogTitle`: pasa a ser el nombre accesible del diálogo.\n\n`DialogContent` acepta un `size` (de `sm` a `xl`); `DialogHeader` agrupa el título y la descripción, y `DialogCloseButton` agrega la X de la esquina para un diálogo sin pie.",
  "Determines if the dialog enters a modal state when open. - `true`: user interaction is limited to just the dialog: focus is trapped, document page scroll is locked, and pointer interactions on outside elements are disabled. - `false`: user interaction with the rest of the document is allowed. - `'trap-focus'`: focus is trapped inside the dialog, but document page scroll is not locked and pointer interactions outside of it remain enabled. When `modal` is `true` or `'trap-focus'`, render `<Dialog.Close>` inside `<Dialog.Popup>` so touch screen readers can escape the popup.":
    "Determina si el diálogo entra en estado modal cuando está abierto.\n\n- `true`: la interacción del usuario queda limitada al diálogo: el foco queda retenido, el desplazamiento de la página se bloquea y las interacciones con el puntero sobre los elementos de fuera se desactivan.\n- `false`: se permite la interacción con el resto del documento.\n- `'trap-focus'`: el foco queda retenido dentro del diálogo, pero el desplazamiento de la página no se bloquea y las interacciones con el puntero fuera de él siguen activas.\n\nCuando `modal` es `true` o `'trap-focus'`, renderiza `<Dialog.Close>` dentro de `<Dialog.Popup>` para que los lectores de pantalla táctiles puedan salir del popup.",
  "Event handler called when the dialog is opened or closed.":
    "Manejador que se llama cuando el diálogo se abre o se cierra.",
  "Whether to prevent the dialog from closing on outside presses. For non-modal dialogs, this also prevents the dialog from closing when focus moves outside of it.":
    "Si se impide que el diálogo se cierre al presionar fuera. En los diálogos no modales, también impide que se cierre cuando el foco sale de él.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the dialog after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the dialog completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the dialog imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del diálogo cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, el diálogo termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el diálogo de forma imperativa al llamarla.",
  "A handle to associate the dialog with a trigger. If specified, allows external triggers to control the dialog's open state. Can be created with the Dialog.createHandle() method.":
    "Un handle para asociar el diálogo con un disparador. Si se indica, permite que disparadores externos controlen si el diálogo está abierto. Se crea con el método Dialog.createHandle().",
  "The corner X. It sits on the trailing edge of the dialog — the right in a left-to-right document, the left in a right-to-left one — and is a real `BaseDialog.Close`, so focus returns to the trigger like any other way of closing.":
    "La X de la esquina. Va en el borde final del diálogo (a la derecha en un documento de izquierda a derecha, a la izquierda en uno de derecha a izquierda) y es un `BaseDialog.Close` real, así que el foco vuelve al disparador como con cualquier otra forma de cerrar.",
  'Accessible name of the button, which shows only a glyph. Defaults to `"Close"`.':
    'Nombre accesible del botón, que solo muestra un glifo. Por defecto, `"Close"`.',
  "Bundles the portal, backdrop and viewport so consumers only compose what they care about. Enter/exit animations key off Base UI's `data-starting-style` and `data-ending-style` attributes.":
    "Agrupa el portal, el fondo y el viewport para que quien lo usa componga solo lo que le importa. Las animaciones de entrada y salida dependen de los atributos `data-starting-style` y `data-ending-style` de Base UI.",
  "The widest the dialog gets, one `--ui-dialog-width-*` property per step. On a narrower screen every step takes the width there is.":
    "El ancho máximo del diálogo, una propiedad `--ui-dialog-width-*` por paso. En una pantalla más angosta cada paso ocupa el ancho que haya.",
  "Props for the full-screen backdrop behind the dialog: a different scrim, or a data attribute the host reads.":
    "Props del fondo a pantalla completa detrás del diálogo: otro velo, o un atributo de datos que lee la aplicación anfitriona.",
  "Props for the full-screen viewport that places the dialog — centred by default. Pass `className` to place it elsewhere (`place-items-start pt-24` holds it near the top), or a data attribute that must cover the whole window rather than the panel.":
    "Props del viewport a pantalla completa que ubica el diálogo, centrado por defecto. Pasa `className` para ubicarlo en otro lugar (`place-items-start pt-24` lo deja cerca del borde superior), o un atributo de datos que deba cubrir toda la ventana y no solo el panel.",
  "Props for the portal. Its `container` renders the dialog into an element other than `<body>` — one placed where the dialog is declared keeps it in that part of the document, so it stacks among its neighbours as an inline overlay would.":
    "Props del portal. Su `container` renderiza el diálogo en un elemento distinto de `<body>`: uno puesto donde se declara el diálogo lo mantiene en esa parte del documento, así que se apila entre sus vecinos como lo haría una capa en línea.",
  "Groups `DialogTitle` and `DialogDescription`. When the dialog has a `DialogCloseButton`, the header leaves room for it on the trailing side.":
    "Agrupa `DialogTitle` y `DialogDescription`. Cuando el diálogo tiene un `DialogCloseButton`, la cabecera le deja espacio en el lado final.",
  "A handle to associate the trigger with a dialog. Can be created with the Dialog.createHandle() method.":
    "Un handle para asociar el disparador con un diálogo. Se crea con el método Dialog.createHandle().",
  "A panel that slides in from an edge and can be swiped away. It is `Dialog` plus gestures, so focus trapping, scroll locking and Escape all behave the same. Use it where a dialog would feel wrong: filters and detail panels on a phone, anything the user should be able to flick shut. On a desktop-only surface, a `Dialog` is usually the better fit. `side` sets the edge it enters from and the direction it is swiped away in, from one value — they cannot drift apart. Always give it a `DrawerTitle`; it becomes the accessible name.":
    "Un panel que entra deslizándose desde un borde y se puede quitar con un gesto. Es `Dialog` más gestos, así que la retención del foco, el bloqueo del desplazamiento y Escape se comportan igual.\n\nÚsalo donde un diálogo se sentiría fuera de lugar: filtros y paneles de detalle en un teléfono, cualquier cosa que el usuario deba poder cerrar de un gesto. En una superficie solo de escritorio, un `Dialog` suele encajar mejor.\n\n`side` fija el borde por el que entra y la dirección en la que se quita con el gesto, con un solo valor: no pueden desajustarse.\n\nDale siempre un `DrawerTitle`; pasa a ser el nombre accesible.",
  'Which edge it enters from. Defaults to `"bottom"`. `"start"` / `"end"` follow the reading direction, `"left"` / `"right"` do not. The swipe direction is derived from it, so a side panel is always dismissed sideways and a sheet downwards. Override `swipeDirection` only if you want them to disagree.':
    'Por qué borde entra. Por defecto, `"bottom"`.\n\n`"start"` / `"end"` siguen la dirección de lectura; `"left"` / `"right"` no.\n\nLa dirección del gesto se deriva de él, así que un panel lateral siempre se descarta hacia un lado y una hoja hacia abajo. Cambia `swipeDirection` solo si quieres que no coincidan.',
  "The content of the drawer.": "El contenido del drawer.",
  "Event handler called when the drawer is opened or closed.":
    "Manejador que se llama cuando el drawer se abre o se cierra.",
  "Determines if the drawer enters a modal state when open. - `true`: user interaction is limited to just the drawer: focus is trapped, document page scroll is locked, and pointer interactions on outside elements are disabled. - `false`: user interaction with the rest of the document is allowed. - `'trap-focus'`: focus is trapped inside the drawer, but document page scroll is not locked and pointer interactions outside of it remain enabled.":
    "Determina si el drawer entra en estado modal cuando está abierto.\n\n- `true`: la interacción del usuario queda limitada al drawer: el foco queda retenido, el desplazamiento de la página se bloquea y las interacciones con el puntero sobre los elementos de fuera se desactivan.\n- `false`: se permite la interacción con el resto del documento.\n- `'trap-focus'`: el foco queda retenido dentro del drawer, pero el desplazamiento de la página no se bloquea y las interacciones con el puntero fuera de él siguen activas.",
  "Whether to prevent the drawer from closing on outside presses. For non-modal drawers, this also prevents the drawer from closing when focus moves outside of it.":
    "Si se impide que el drawer se cierre al presionar fuera. En los drawers no modales, también impide que se cierre cuando el foco sale de él.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the drawer after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the drawer completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the drawer imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del drawer cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, el drawer termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el drawer de forma imperativa al llamarla.",
  "A handle to associate the drawer with a trigger. If specified, allows detached triggers to control the drawer's open state. Can be created with the Drawer.createHandle() method.":
    "Un handle para asociar el drawer con un disparador. Si se indica, permite que disparadores separados controlen si el drawer está abierto. Se crea con el método Drawer.createHandle().",
  "Whether the drawer is currently open.":
    "Si el drawer está abierto en este momento.",
  "Whether the drawer is initially open. To render a controlled drawer, use the `open` prop instead.":
    "Si el drawer está abierto al inicio.\n\nPara un drawer controlado, usa la prop `open`.",
  "Event handler called after any animations complete when the drawer is opened or closed.":
    "Manejador que se llama cuando terminan las animaciones al abrir o cerrar el drawer.",
  "ID of the trigger that the drawer is associated with. This is useful in conjunction with the `open` prop to create a controlled drawer. There's no need to specify this prop when the drawer is uncontrolled (that is, when the `open` prop is not set).":
    "ID del disparador con el que está asociado el drawer. Es útil junto con la prop `open` para crear un drawer controlado. No hace falta indicarla cuando el drawer no es controlado (es decir, cuando la prop `open` no está definida).",
  "ID of the trigger that the drawer is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open drawer.":
    "ID del disparador con el que está asociado el drawer. Es útil junto con la prop `defaultOpen` para crear un drawer abierto al inicio.",
  "Snap points used to position the drawer. Use numbers between 0 and 1 to represent fractions of the viewport height, numbers greater than 1 as pixel values, or strings in `px`/`rem` units (for example, `'148px'` or `'30rem'`).":
    "Puntos de anclaje para ubicar el drawer. Usa números entre 0 y 1 para fracciones de la altura del viewport, números mayores que 1 como valores en píxeles, o textos en unidades `px`/`rem` (por ejemplo, `'148px'` o `'30rem'`).",
  "Disables velocity-based snap skipping so drag distance determines the next snap point.":
    "Desactiva el salto de puntos de anclaje según la velocidad, de modo que la distancia arrastrada determina el siguiente punto.",
  "The currently active snap point. Use with `onSnapPointChange` to control the snap point.":
    "El punto de anclaje activo. Úsalo con `onSnapPointChange` para controlar el punto de anclaje.",
  "The initial snap point value when uncontrolled.":
    "El punto de anclaje inicial cuando no es controlado.",
  "Callback fired when the snap point changes.":
    "Callback que se dispara cuando cambia el punto de anclaje.",
  "Determines the element to focus when the drawer is opened. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (first tabbable element or popup). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se abre el drawer.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (primer elemento tabulable o el popup).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "Determines the element to focus when the drawer is closed. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (trigger or previously focused element). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se cierra el drawer.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (el disparador o el elemento que tenía el foco antes).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "A handle to associate the trigger with a drawer. Can be created with the Drawer.createHandle() method.":
    "Un handle para asociar el disparador con un drawer. Se crea con el método Drawer.createHandle().",
  "A payload to pass to the drawer when it is opened.":
    "Un payload que se pasa al drawer cuando se abre.",
  "ID of the trigger. In addition to being forwarded to the rendered element, it is also used to specify the active trigger for drawers in controlled mode (with the Drawer.Root `triggerId` prop).":
    "ID del disparador. Además de pasarse al elemento renderizado, se usa para indicar el disparador activo de los drawers en modo controlado (con la prop `triggerId` de Drawer.Root).",
  "A list of actions triggered by a button. Base UI supplies the menu semantics, typeahead and arrow-key navigation. Menus are for *actions*. To choose a value that gets submitted with a form, use a `Select` — it exposes listbox semantics instead.":
    "Una lista de acciones que abre un botón. Base UI aporta la semántica de menú, la búsqueda al escribir y la navegación con flechas.\n\nLos menús son para *acciones*. Para elegir un valor que se envía con un formulario, usa un `Select`: expone semántica de listbox.",
  "Determines if the menu enters a modal state when open. - `true`: user interaction is limited to the menu: document page scroll is locked and pointer interactions on outside elements are disabled. - `false`: user interaction with the rest of the document is allowed. On touch devices, a `true` modal blocks outside taps but leaves the page scrollable unless the popup spans nearly the full viewport width, matching native iOS behavior. Nested menus ignore this prop, and menus opened by hover are never modal.":
    "Determina si el menú entra en estado modal cuando está abierto.\n\n- `true`: la interacción del usuario queda limitada al menú: el desplazamiento de la página se bloquea y las interacciones con el puntero sobre los elementos de fuera se desactivan.\n- `false`: se permite la interacción con el resto del documento.\n\nEn dispositivos táctiles, un modal `true` bloquea los toques de fuera pero deja la página desplazable, salvo que el popup ocupe casi todo el ancho del viewport, igual que el comportamiento nativo de iOS.\n\nLos menús anidados ignoran esta prop, y los menús que se abren al pasar el puntero nunca son modales.",
  "When in a submenu, determines whether pressing the Escape key closes the entire menu, or only the current child menu.":
    "Dentro de un submenú, determina si pulsar la tecla Escape cierra el menú entero o solo el submenú actual.",
  "ID of the trigger that the menu is associated with. This is useful in conjunction with the `open` prop to create a controlled menu. There's no need to specify this prop when the menu is uncontrolled (that is, when the `open` prop is not set).":
    "ID del disparador con el que está asociado el menú. Es útil junto con la prop `open` para crear un menú controlado. No hace falta indicarla cuando el menú no es controlado (es decir, cuando la prop `open` no está definida).",
  "ID of the trigger that the menu is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open menu.":
    "ID del disparador con el que está asociado el menú. Es útil junto con la prop `defaultOpen` para crear un menú abierto al inicio.",
  "A handle to associate the menu with a trigger. If specified, allows external triggers to control the menu's open state.":
    "Un handle para asociar el menú con un disparador. Si se indica, permite que disparadores externos controlen si el menú está abierto.",
  "The content of the menu. This can be a regular React node or a render function that receives the `payload` of the active trigger.":
    "El contenido del menú. Puede ser un nodo de React normal o una función de render que recibe el `payload` del disparador activo.",
  'An item that carries its own on/off state, such as "Show archived".':
    'Un elemento que lleva su propio estado de activado/desactivado, como "Show archived".',
  "Props for the positioner, which places the menu below its trigger, 6px away. Its `anchor` places it elsewhere — a point, as `{ getBoundingClientRect: () => DOMRect.fromRect({ x, y }) }`, for a menu with `open` controlled on `DropdownMenu` and no trigger; `side`, `align`, the offsets and `collisionAvoidance` are passed through. `className` is merged with the kit's `z-50`.":
    "Props del posicionador, que ubica el menú debajo de su disparador, a 6px. Su `anchor` lo ubica en otro lugar: un punto, como `{ getBoundingClientRect: () => DOMRect.fromRect({ x, y }) }`, para un menú con `open` controlado en `DropdownMenu` y sin disparador; `side`, `align`, los desplazamientos y `collisionAvoidance` se pasan tal cual. `className` se combina con el `z-50` del kit.",
  "A handle to associate the trigger with a menu.":
    "Un handle para asociar el disparador con un menú.",
  "A payload to pass to the menu when it is opened.":
    "Un payload que se pasa al menú cuando se abre.",
  "How long to wait before the menu may be opened on hover. Specified in milliseconds. Requires the `openOnHover` prop.":
    "Cuánto esperar antes de que el menú pueda abrirse al pasar el puntero. Se indica en milisegundos.\n\nRequiere la prop `openOnHover`.",
  "How long to wait before closing the menu that was opened on hover. Specified in milliseconds. Requires the `openOnHover` prop.":
    "Cuánto esperar antes de cerrar el menú que se abrió al pasar el puntero. Se indica en milisegundos.\n\nRequiere la prop `openOnHover`.",
  "Whether the menu should also open when the trigger is hovered.":
    "Si el menú se abre también al pasar el puntero sobre el disparador.",
  'What a list, a search or a whole page shows when there is nothing in it yet — and what to do about it. Centered, at a readable width, with an optional icon and actions. Say why it is empty and offer the next step: "No invoices yet" with a "Create invoice" button, or "No results for …" with "Clear filters". An empty state with no way out is a dead end.':
    'Lo que muestra una lista, una búsqueda o una página entera cuando todavía no tiene nada, y qué hacer al respecto. Centrado, con un ancho cómodo de leer, y con un icono y acciones opcionales.\n\nDi por qué está vacío y ofrece el siguiente paso: "No invoices yet" con un botón "Create invoice", o "No results for …" con "Clear filters". Un estado vacío sin salida es un callejón sin salida.',
  "The way out. They wrap onto a second line rather than overflow.":
    "La salida. Pasan a una segunda línea en vez de desbordarse.",
  "A decorative glyph in a soft disc. Hidden from assistive tech: the title says it all.":
    "Un glifo decorativo en un disco suave. Oculto para las tecnologías de asistencia: el título lo dice todo.",
  "Heading level, so the empty state slots into the page's outline. Defaults to `2`, right under a page's `h1`; use `3` inside a section that has its own `h2`, and `1` when the state is the whole page — a status screen, a \"not found\" — and nothing else carries the `h1`.":
    'Nivel del encabezado, para que el estado vacío encaje en el esquema de la página. Por defecto, `2`, justo bajo el `h1` de una página; usa `3` dentro de una sección que tiene su propio `h2`, y `1` cuando el estado es la página entera —una pantalla de estado, un "no encontrado"— y nada más lleva el `h1`.',
  "What kind of news the state is. `neutral` for nothing here yet; `success`, `warning` and `danger` for a screen that reports how something went; `accent` to tie it to the brand. Never the only cue: the title says it in words.":
    "Qué clase de noticia es el estado. `neutral` para cuando todavía no hay nada; `success`, `warning` y `danger` para una pantalla que informa cómo salió algo; `accent` para atarlo a la marca. Nunca es la única señal: el título lo dice con palabras.",
  'Groups a label, control, description and error message into one accessible unit. Base UI generates the ids and the `aria-describedby` / `aria-invalid` wiring, which is the part hand-rolled form fields almost always get wrong. Validation runs on submit by default. Pass `validationMode="onChange"` or `"onBlur"` to report errors sooner, and `validate` for a custom rule.':
    'Agrupa una etiqueta, un control, una descripción y un mensaje de error en una sola unidad accesible. Base UI genera los ids y la conexión de `aria-describedby` / `aria-invalid`, que es la parte en la que casi siempre fallan los campos de formulario hechos a mano.\n\nPor defecto la validación corre al enviar. Pasa `validationMode="onChange"` u `"onBlur"` para informar los errores antes, y `validate` para una regla propia.',
  "Whether the component should ignore user interaction. Takes precedence over the `disabled` prop on the `<Field.Control>` component.":
    "Si el componente debe ignorar la interacción del usuario. Tiene prioridad sobre la prop `disabled` del componente `<Field.Control>`.",
  "Identifies the field when a form is submitted. Takes precedence over the `name` prop on the `<Field.Control>` component.":
    "Identifica el campo cuando se envía un formulario. Tiene prioridad sobre la prop `name` del componente `<Field.Control>`.",
  "A ref to imperative actions. - `validate`: Validates the field when called.":
    "Una ref a acciones imperativas.\n\n- `validate`: valida el campo al llamarla.",
  'A function for custom validation. Return a string or an array of strings with the error message(s) if the value is invalid. Returning nothing, `null`, an empty string, or an empty array means the value is valid. Asynchronous functions are supported, but they do not prevent form submission when using `validationMode="onSubmit"`.':
    'Una función para validación propia. Devuelve un texto o un arreglo de textos con el mensaje o los mensajes de error si el valor es inválido. No devolver nada, o devolver `null`, un texto vacío o un arreglo vacío, significa que el valor es válido. Se admiten funciones asíncronas, pero no impiden el envío del formulario cuando se usa `validationMode="onSubmit"`.',
  "Determines when the field should be validated. This takes precedence over the `validationMode` prop on `<Form>`. - `onSubmit`: triggers validation when the form is submitted, and re-validates on change after submission. - `onBlur`: triggers validation when the control loses focus. - `onChange`: triggers validation on every change to the control value.":
    "Determina cuándo se valida el campo. Tiene prioridad sobre la prop `validationMode` de `<Form>`.\n\n- `onSubmit`: valida cuando se envía el formulario, y vuelve a validar con cada cambio después del envío.\n- `onBlur`: valida cuando el control pierde el foco.\n- `onChange`: valida con cada cambio en el valor del control.",
  'How long to wait between `validate` callbacks if `validationMode="onChange"` is used. Specified in milliseconds.':
    'Cuánto esperar entre llamadas a `validate` si se usa `validationMode="onChange"`. Se indica en milisegundos.',
  "Whether the field is invalid. Useful when the field state is controlled by an external library.":
    "Si el campo es inválido. Es útil cuando el estado del campo lo controla una librería externa.",
  "Whether the field's value has been changed from its initial value. Useful when the field state is controlled by an external library.":
    "Si el valor del campo cambió respecto de su valor inicial. Es útil cuando el estado del campo lo controla una librería externa.",
  "Whether the field has been touched. Useful when the field state is controlled by an external library.":
    "Si el campo fue tocado. Es útil cuando el estado del campo lo controla una librería externa.",
  'Renders only while the field is invalid. Pass `match` to target a specific `ValidityState` key (for example `match="valueMissing"`).':
    'Se renderiza solo mientras el campo es inválido. Pasa `match` para apuntar a una clave concreta de `ValidityState` (por ejemplo `match="valueMissing"`).',
  "Determines whether to show the error message according to the field's [ValidityState](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState). Specifying `true` will always show the error message, and lets external libraries control the visibility.":
    "Determina si se muestra el mensaje de error según el [ValidityState](https://developer.mozilla.org/en-US/docs/Web/API/ValidityState) del campo. Indicar `true` muestra siempre el mensaje de error y deja que librerías externas controlen la visibilidad.",
  "Whether the component renders a native `<label>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a label (for example, `<div>`). This is useful to avoid inheriting label behaviors on `<button>` controls (such as `<Select.Trigger>` and `<Combobox.Trigger>`), including avoiding `:hover` on the button when hovering the label, and preventing clicks on the label from firing on the button.":
    "Si el componente renderiza un elemento `<label>` nativo cuando se lo reemplaza con la prop `render`. Ponlo en `false` si el elemento renderizado no es una etiqueta (por ejemplo, un `<div>`).\n\nEs útil para no heredar el comportamiento de etiqueta en controles `<button>` (como `<Select.Trigger>` y `<Combobox.Trigger>`): evita el `:hover` del botón al pasar el puntero por la etiqueta, y que los clics en la etiqueta se disparen en el botón.",
  "Groups related fields under one shared legend. Use it when several controls answer the same question — a billing address, a set of permissions — so a screen reader announces the group's name before each control inside it. A radio group already carries its own grouping; do not wrap one in a `Fieldset` unless it needs a heading of its own.":
    "Agrupa campos relacionados bajo una misma leyenda. Úsalo cuando varios controles responden a la misma pregunta (una dirección de facturación, un conjunto de permisos), para que un lector de pantalla anuncie el nombre del grupo antes de cada control que contiene.\n\nUn grupo de radios ya trae su propia agrupación; no envuelvas uno en un `Fieldset` salvo que necesite un encabezado propio.",
  "The group's accessible name.": "El nombre accesible del grupo.",
  "Form root that collects the validation state of every `Field` inside it. Its reason to exist is `errors`: a map of field `name` to message, which is how a server-side failure reaches the right `FieldError` without any wiring of your own. `Field` alone can only validate what the browser can see. `onFormSubmit` hands you the values already parsed into an object and prevents the native submit for you. Clear a field's entry from `errors` when the user edits it, or the message outlives the mistake.":
    "Raíz del formulario, que reúne el estado de validación de cada `Field` que contiene.\n\nSu razón de ser es `errors`: un mapa del `name` del campo a su mensaje, que es como un fallo del servidor llega al `FieldError` correcto sin que tengas que conectar nada. `Field` solo puede validar lo que el navegador ve.\n\n`onFormSubmit` te entrega los valores ya convertidos en un objeto y evita por ti el envío nativo. Quita la entrada de un campo de `errors` cuando el usuario lo edita, o el mensaje sobrevive al error.",
  "Determines when the form should be validated. The `validationMode` prop on `<Field.Root>` takes precedence over this. - `onSubmit` (default): validates the field when the form is submitted, afterwards fields will re-validate on change. - `onBlur`: validates a field when it loses focus. - `onChange`: validates the field on every change to its value.":
    "Determina cuándo se valida el formulario. La prop `validationMode` de `<Field.Root>` tiene prioridad sobre esta.\n\n- `onSubmit` (por defecto): valida el campo cuando se envía el formulario; después los campos vuelven a validarse con cada cambio.\n- `onBlur`: valida un campo cuando pierde el foco.\n- `onChange`: valida el campo con cada cambio en su valor.",
  "Validation errors returned externally, typically after submission by a server or a form action. This should be an object where keys correspond to the `name` attribute on `<Field.Root>`, and values correspond to error(s) related to that field.":
    "Errores de validación que llegan de fuera, normalmente tras el envío, desde un servidor o una acción de formulario. Debe ser un objeto cuyas claves corresponden al atributo `name` de `<Field.Root>`, y cuyos valores son el error o los errores de ese campo.",
  "Event handler called when the form is submitted. `preventDefault()` is called on the native submit event when used.":
    "Manejador que se llama cuando se envía el formulario. Cuando se usa, se llama a `preventDefault()` en el evento de envío nativo.",
  "A ref to imperative actions. - `validate`: Validates all fields when called. Optionally pass a field name to validate a single field.":
    "Una ref a acciones imperativas.\n\n- `validate`: valida todos los campos al llamarla. Opcionalmente, pasa el nombre de un campo para validar solo ese.",
  "Single-line text input. Wraps Base UI's Input, which wires itself to a surrounding `Field` automatically — id/label association, `aria-describedby` for the description and `aria-invalid` on error — with no extra props on your side. Prefer using it inside a `Field`; standalone it still needs a label of your own.":
    "Campo de texto de una sola línea. Envuelve el Input de Base UI, que se conecta solo al `Field` que lo rodea (la asociación de id y etiqueta, `aria-describedby` para la descripción y `aria-invalid` en caso de error) sin props adicionales de tu parte.\n\nEs mejor usarlo dentro de un `Field`; por separado sigue necesitando una etiqueta tuya.",
  "Control height, one `--ui-control-height-*` property per step: the same three steps `Button`, `SelectTrigger` and `Toggle` use, so controls of one size line up in a row.":
    "Altura del control, una propiedad `--ui-control-height-*` por paso: los mismos tres pasos que usan `Button`, `SelectTrigger` y `Toggle`, para que los controles de un mismo tamaño se alineen en una fila.",
  'Styles the group — the bordered box — not the `<input>` inside it, which is transparent and fills whatever the group is. Target the field itself with `[data-slot="input"]` on the rare occasion you need to. A plain string rather than Base UI\'s state function: the group is a `<div>` and has no input state to react to.':
    'Da estilo al grupo, la caja con borde, y no al `<input>` que contiene, que es transparente y ocupa lo que mida el grupo. Apunta al campo en sí con `[data-slot="input"]` en la rara ocasión en que lo necesites.\n\nEs un texto simple y no la función de estado de Base UI: el grupo es un `<div>` y no tiene estado de input al que reaccionar.',
  "The default value of the input. Use when uncontrolled.":
    "El valor por defecto del campo. Úsalo cuando no es controlado.",
  "The value of the input. Use when controlled.":
    "El valor del campo. Úsalo cuando es controlado.",
  "Callback fired when the `value` changes. Use when controlled.":
    "Callback que se dispara cuando cambia `value`. Úsalo cuando es controlado.",
  "Shows a clear button while the field has content, and calls this when it is pressed. Requires `value`: an uncontrolled input would need its own state to know whether it is empty, and two sources of truth for one value is how a form drifts out of sync with itself.":
    "Muestra un botón de borrar mientras el campo tiene contenido, y llama a esta función cuando se presiona. Requiere `value`: un campo no controlado necesitaría su propio estado para saber si está vacío, y dos fuentes de verdad para un mismo valor es como un formulario deja de coincidir consigo mismo.",
  "The visual box, which is the group rather than the field. `Input` renders a wrapper around its `<input>` the way `Combobox` and `Autocomplete` already do, so that a consumer's `className` reaches the element that actually has a size. It used to land on the field while the wrapper stayed `w-full`, which put `<Input className=\"w-56\" onClear={…} />`'s clear button at the edge of the page instead of the edge of the field. The states are read off the child: Base UI marks `data-invalid` and `disabled` on the `<input>`, so the group asks about its descendant instead of about itself.":
    'La caja visual, que es el grupo y no el campo.\n\n`Input` renderiza un envoltorio alrededor de su `<input>`, como ya hacen `Combobox` y `Autocomplete`, para que el `className` de quien lo usa llegue al elemento que de verdad tiene un tamaño. Antes caía en el campo mientras el envoltorio seguía en `w-full`, lo que ponía el botón de borrar de `<Input className="w-56" onClear={…} />` en el borde de la página y no en el borde del campo.\n\nLos estados se leen del hijo: Base UI marca `data-invalid` y `disabled` en el `<input>`, así que el grupo pregunta por su descendiente y no por sí mismo.',
  "A key the reader presses, as a `<kbd>`. It inherits the host's typeface instead of the browser's monospace default, where glyphs such as `⌘` and `⇧` often render badly. Write the key as a screen reader should say it; give a glyph an `aria-label` (`<Kbd aria-label=\"Command\">⌘</Kbd>`) or `title` if it has no spoken form.":
    'Una tecla que quien lee pulsa, como un `<kbd>`. Hereda la tipografía de la aplicación anfitriona en vez de la monoespaciada por defecto del navegador, donde glifos como `⌘` y `⇧` suelen verse mal.\n\nEscribe la tecla como debe decirla un lector de pantalla; dale a un glifo un `aria-label` (`<Kbd aria-label="Command">⌘</Kbd>`) o un `title` si no tiene forma hablada.',
  "Keys pressed together, such as `⌘ K`.":
    "Teclas que se pulsan juntas, como `⌘ K`.",
  "A row of menus, as in a desktop application: File, Edit, View. Base UI moves focus between the top-level triggers with the arrow keys and keeps the row a single tab stop. Each menu inside is an ordinary `DropdownMenu` whose trigger is a `MenubarTrigger`, so the items, groups and checkbox items are the ones you already know.":
    "Una fila de menús, como en una aplicación de escritorio: File, Edit, View. Base UI mueve el foco entre los disparadores de primer nivel con las flechas y mantiene la fila como una sola parada de tabulación.\n\nCada menú que contiene es un `DropdownMenu` normal cuyo disparador es un `MenubarTrigger`, así que los elementos, los grupos y los elementos con casilla son los que ya conoces.",
  "Whether the whole menubar is disabled.":
    "Si toda la barra de menús está deshabilitada.",
  "Whether the menubar is modal.": "Si la barra de menús es modal.",
  "The orientation of the menubar.": "La orientación de la barra de menús.",
  "One top-level entry of the bar. It is `Menu.Trigger` with the bar's styling, so it opens the `DropdownMenu` it sits in. Its height is fixed at the `sm` control height, like a `Toolbar` item: a menubar is one dense row with no second size to be.":
    "Una entrada de primer nivel de la barra. Es `Menu.Trigger` con el estilo de la barra, así que abre el `DropdownMenu` en el que está. Su altura está fijada en la altura de control `sm`, como un elemento de `Toolbar`: una barra de menús es una fila densa que no tiene otro tamaño.",
  'A static measurement inside a known range: disk used, seats taken, budget spent. Not the same as `Progress`, and the difference is not visual. `Progress` says "this task is 60% done and will finish"; `Meter` says "60% of this capacity is in use", which is a fact about right now with no implied ending. A screen reader announces them differently, so picking the wrong one is a real mistake. `format` takes `Intl.NumberFormat` options, which is how you get "12.4 GB" instead of "24".':
    'Una medida estática dentro de un rango conocido: disco usado, asientos ocupados, presupuesto gastado.\n\nNo es lo mismo que `Progress`, y la diferencia no es visual. `Progress` dice "esta tarea va en el 60% y va a terminar"; `Meter` dice "el 60% de esta capacidad está en uso", que es un hecho sobre este momento, sin un final implícito. Un lector de pantalla los anuncia de forma distinta, así que elegir el equivocado es un error real.\n\n`format` acepta opciones de `Intl.NumberFormat`, que es como se obtiene "12.4 GB" en vez de "24".',
  "Shown above the track. Also becomes the accessible name.":
    "Se muestra sobre la pista. También pasa a ser el nombre accesible.",
  "Renders the formatted value next to the label.":
    "Renderiza el valor con formato junto a la etiqueta.",
  "A string value that provides a user-friendly name for `aria-valuenow`, the current value of the meter.":
    "Un texto que da un nombre fácil de entender a `aria-valuenow`, el valor actual del medidor.",
  "The current value.": "El valor actual.",
  "The locale used by `Intl.NumberFormat` when formatting the value. Defaults to the user's runtime locale.":
    "La configuración regional que usa `Intl.NumberFormat` para dar formato al valor. Por defecto, la del entorno del usuario.",
  "The maximum value": "El valor máximo",
  "The minimum value": "El valor mínimo",
  "Options to format the value.": "Opciones para dar formato al valor.",
  "A function that returns a string value that provides a human-readable text alternative for `aria-valuenow`, the current value of the meter.":
    "Una función que devuelve un texto legible por personas como alternativa a `aria-valuenow`, el valor actual del medidor.",
  'A site\'s top navigation, where some entries open a panel of links. Base UI renders a `<nav>`, opens a panel on hover or click, and moves the panel between triggers instead of closing one and opening another. The portal, positioner, popup and viewport are bundled here, after your list, so you only compose the list itself. Use `NavigationMenuLink` for every destination — with `active` on the current page, which sets `aria-current="page"`.':
    'La navegación superior de un sitio, donde algunas entradas abren un panel de enlaces. Base UI renderiza un `<nav>`, abre un panel al pasar el puntero o al hacer clic, y mueve el panel entre disparadores en vez de cerrar uno y abrir otro.\n\nEl portal, el posicionador, el popup y el viewport van incluidos aquí, después de tu lista, así que solo compones la lista. Usa `NavigationMenuLink` para cada destino, con `active` en la página actual, que pone `aria-current="page"`.',
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the navigation menu popup after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onValueChange` first, otherwise the navigation menu popup completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the navigation menu imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del popup del menú de navegación cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onValueChange`; si no, el popup del menú de navegación termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el menú de navegación de forma imperativa al llamarla.",
  "Event handler called after any animations complete when the navigation menu is closed.":
    "Manejador que se llama cuando terminan las animaciones al cerrar el menú de navegación.",
  "The controlled value of the navigation menu item that should be currently open. When non-nullish, the menu will be open. When nullish, the menu will be closed. To render an uncontrolled navigation menu, use the `defaultValue` prop instead.":
    "El valor controlado del elemento del menú de navegación que debe estar abierto. Cuando no es nulo, el menú está abierto; cuando es nulo, está cerrado.\n\nPara un menú de navegación no controlado, usa la prop `defaultValue`.",
  "The uncontrolled value of the item that should be initially selected. To render a controlled navigation menu, use the `value` prop instead.":
    "El valor no controlado del elemento que debe estar seleccionado al inicio.\n\nPara un menú de navegación controlado, usa la prop `value`.",
  "Callback fired when the value changes.":
    "Callback que se dispara cuando cambia el valor.",
  "How long to wait before opening the navigation popup. Specified in milliseconds.":
    "Cuánto esperar antes de abrir el popup de navegación. Se indica en milisegundos.",
  "How long to wait before closing the navigation popup. Specified in milliseconds.":
    "Cuánto esperar antes de cerrar el popup de navegación. Se indica en milisegundos.",
  "The orientation of the navigation menu.":
    "La orientación del menú de navegación.",
  "The panel an item opens. Base UI moves it into the bundled viewport while open.":
    "El panel que abre un elemento. Base UI lo mueve al viewport incluido mientras está abierto.",
  "Whether to keep the content mounted in the DOM while the popup is closed. Ensures the content is present during server-side rendering for web crawlers.":
    "Si el contenido se mantiene montado en el DOM mientras el popup está cerrado. Garantiza que el contenido esté presente en el render del servidor para los rastreadores web.",
  "One top-level entry, an `<li>`: a trigger with its content, or a lone link.":
    "Una entrada de primer nivel, un `<li>`: un disparador con su contenido, o un enlace solo.",
  "A unique value that identifies this navigation menu item. If no value is provided, a unique ID will be generated automatically. Use when controlling the navigation menu programmatically.":
    "Un valor único que identifica este elemento del menú de navegación. Si no se da ninguno, se genera un ID único automáticamente. Úsalo para controlar el menú de navegación desde el código.",
  'A destination, an `<a>`. Pass `active` on the current page: Base UI sets `aria-current="page"`, and the link reads as selected. `render` is for your router\'s link — `render={<NextLink href="/pricing" />}` — which has no styling of its own. The link keeps its layout and imposes no text colour: at the top level it is the list\'s, inside a panel the panel\'s.':
    'Un destino, un `<a>`. Pasa `active` en la página actual: Base UI pone `aria-current="page"` y el enlace se lee como seleccionado.\n\n`render` es para el enlace de tu enrutador, `render={<NextLink href="/pricing" />}`, que no trae estilos propios. El enlace conserva su layout y no impone color de texto: en el primer nivel es el de la lista, y dentro de un panel, el del panel.',
  "Whether to close the navigation menu when the link is clicked.":
    "Si el menú de navegación se cierra al hacer clic en el enlace.",
  "Whether the link is the currently active page.":
    "Si el enlace es la página activa en este momento.",
  "The row of top-level entries, a `<ul>`. It sets the ink its links inherit: without it a top-level link inside a `.dark` subtree took the document's light-theme text colour, 1.17:1 on the dark surface.":
    "La fila de entradas de primer nivel, un `<ul>`. Fija la tinta que heredan sus enlaces: sin ella, un enlace de primer nivel dentro de un subárbol `.dark` tomaba el color de texto del tema claro del documento, 1.17:1 sobre la superficie oscura.",
  "Opens its item's content. The chevron turns while the panel is open; it points down, which means the same thing in either writing direction, so it does not mirror.":
    "Abre el contenido de su elemento. El chevron gira mientras el panel está abierto; apunta hacia abajo, que significa lo mismo en cualquier dirección de escritura, así que no se refleja.",
  'Numeric input with stepper buttons. Base UI handles the parsing, clamping to `min`/`max`, keyboard stepping with the arrow keys and locale-aware formatting — the parts a bare `<input type="number">` gets wrong. Uncontrolled by default; pass `value` with `onValueChange` to drive it. The value is `null` when the field is empty, not `0`.':
    'Campo numérico con botones para subir y bajar. Base UI se encarga de interpretar lo escrito, de ajustar a `min`/`max`, de los pasos con las flechas del teclado y del formato según la configuración regional: las partes en las que falla un `<input type="number">` a secas.\n\nNo controlado por defecto; pasa `value` con `onValueChange` para manejarlo. El valor es `null` cuando el campo está vacío, no `0`.',
  "The uncontrolled value of the field when it's initially rendered. To render a controlled number field, use the `value` prop instead.":
    "El valor no controlado del campo en su primer render.\n\nPara un campo numérico controlado, usa la prop `value`.",
  "Identifies the form that owns the hidden input. Useful when the number field is rendered outside the form.":
    "Identifica el formulario al que pertenece el input oculto. Es útil cuando el campo numérico se renderiza fuera del formulario.",
  'Amount to increment and decrement with the buttons and arrow keys, or to scrub with pointer movement in the scrub area. To always enable step validation on form submission, specify the `min` prop explicitly in conjunction with this prop. Specify `step="any"` to always disable step validation; interactive stepping then uses a base amount of `1`, while the alt and shift keys still step by `smallStep` and `largeStep`.':
    'Cantidad que se suma y se resta con los botones y las flechas, o al arrastrar el puntero en la zona de arrastre. Para activar siempre la validación de paso al enviar el formulario, indica la prop `min` de forma explícita junto con esta. Indica `step="any"` para desactivar siempre la validación de paso; los pasos interactivos usan entonces una base de `1`, y las teclas alt y shift siguen avanzando de a `smallStep` y `largeStep`.',
  "The raw numeric value of the field.":
    "El valor numérico del campo, sin formato.",
  "Whether the user must enter a value before submitting a form.":
    "Si el usuario debe ingresar un valor antes de enviar un formulario.",
  "Whether the user should be unable to change the field value.":
    "Si se impide que el usuario cambie el valor del campo.",
  "A ref to access the hidden input element.":
    "Una ref para acceder al elemento input oculto.",
  "The locale of the input element. Defaults to the user's runtime locale.":
    "La configuración regional del elemento input. Por defecto, la del entorno del usuario.",
  "Callback fired when the number value changes. The `eventDetails.reason` indicates what triggered the change: - `'input-change'` for parseable typing or programmatic text updates - `'input-clear'` when the field becomes empty - `'input-blur'` when formatting (and clamping, if enabled) occurs on blur - `'input-paste'` for paste interactions - `'keyboard'` for arrow-key/Home/End stepping (typing digits uses `'input-change'`/`'input-clear'`) - `'increment-press'` / `'decrement-press'` for button presses on the increment and decrement controls - `'wheel'` for wheel-based scrubbing - `'scrub'` for scrub area drags":
    "Callback que se dispara cuando cambia el valor numérico.\n\n`eventDetails.reason` indica qué provocó el cambio:\n\n- `'input-change'` para lo escrito que se puede interpretar o para cambios de texto desde el código\n- `'input-clear'` cuando el campo queda vacío\n- `'input-blur'` cuando al perder el foco se aplica el formato (y el ajuste al rango, si está activo)\n- `'input-paste'` para lo pegado\n- `'keyboard'` para los pasos con flechas/Home/End (escribir dígitos usa `'input-change'`/`'input-clear'`)\n- `'increment-press'` / `'decrement-press'` para las pulsaciones en los controles de subir y bajar\n- `'wheel'` para el arrastre con la rueda\n- `'scrub'` para los arrastres en la zona de arrastre",
  "The maximum value of the input element.":
    "El valor máximo del elemento input.",
  "The minimum value of the input element.":
    "El valor mínimo del elemento input.",
  "Options to format the input value.":
    "Opciones para dar formato al valor del campo.",
  "When true, direct text entry may be outside the `min`/`max` range without clamping, so native range underflow/overflow validation can occur. Step-based interactions (keyboard arrows, buttons, wheel, scrub) still clamp.":
    "Cuando es true, lo que se escribe directamente puede quedar fuera del rango `min`/`max` sin ajustarse, de modo que puede ocurrir la validación nativa de rango por debajo o por encima. Las interacciones por pasos (flechas del teclado, botones, rueda, arrastre) se siguen ajustando.",
  "The small step value of the input element when incrementing while the alt key is held. Snaps to multiples of this value when `snapOnStep` is enabled.":
    "El paso pequeño del elemento input al incrementar con la tecla alt pulsada. Se ajusta a múltiplos de este valor cuando `snapOnStep` está activo.",
  "The large step value of the input element when incrementing while the shift key is held. Snaps to multiples of this value when `snapOnStep` is enabled.":
    "El paso grande del elemento input al incrementar con la tecla shift pulsada. Se ajusta a múltiplos de este valor cuando `snapOnStep` está activo.",
  "Whether to allow the user to scrub the input value with the mouse wheel while focused and hovering over the input.":
    "Si se permite que el usuario cambie el valor con la rueda del ratón mientras el campo tiene el foco y el puntero está encima.",
  "Whether the value should snap to the nearest step when incrementing or decrementing.":
    "Si el valor se ajusta al paso más cercano al incrementar o decrementar.",
  "Callback function that is fired when the value is committed. It runs later than `onValueChange`, when: - The input is blurred after typing a value. - The pointer is released after scrubbing or pressing the increment/decrement buttons. It runs simultaneously with `onValueChange` when interacting with the keyboard or the mouse wheel. **Warning**: This is a generic event not a change event.":
    "Callback que se dispara cuando el valor se confirma. Corre después de `onValueChange`, cuando:\n\n- El campo pierde el foco después de escribir un valor.\n- Se suelta el puntero después de arrastrar o de presionar los botones de subir y bajar.\n\nCorre a la vez que `onValueChange` cuando se interactúa con el teclado o la rueda del ratón.\n\n**Advertencia**: es un evento genérico, no un evento de cambio.",
  'One-time code entry: one box per character, with paste, backspace and arrow keys behaving the way people expect from a code field rather than from six inputs in a row. `length` is required and drives how many boxes are rendered. `validationType` restricts what can be typed (`"numeric"` by default here, since that is what most codes are), and `autoSubmit` submits the surrounding form once the last box is filled. Only the first box carries the field\'s name for a screen reader; the rest announce their position, so the code is not read out as six unrelated inputs.':
    'Ingreso de un código de un solo uso: una casilla por carácter, donde pegar, borrar y las flechas se comportan como se espera de un campo de código y no de seis campos en fila.\n\n`length` es obligatorio y determina cuántas casillas se renderizan. `validationType` restringe lo que se puede escribir (aquí `"numeric"` por defecto, porque así son la mayoría de los códigos), y `autoSubmit` envía el formulario que lo rodea cuando se llena la última casilla.\n\nSolo la primera casilla lleva el nombre del campo para un lector de pantalla; las demás anuncian su posición, para que el código no se lea como seis campos sin relación.',
  "Where to draw a separator, as a 0-based index of the slot it precedes.":
    "Dónde dibujar un separador, como el índice (desde 0) de la casilla a la que precede.",
  "The uncontrolled OTP value when the component is initially rendered.":
    "El valor no controlado del código en el primer render del componente.",
  "A string specifying the `form` element with which the hidden input is associated. This string's value must match the id of a `form` element in the same document.":
    "Un texto que indica el elemento `form` con el que está asociado el input oculto. Su valor debe coincidir con el id de un elemento `form` del mismo documento.",
  "Whether the slot inputs should mask entered characters. Pass `type` directly to individual `<OTPField.Input>` parts to use a custom input type.":
    "Si las casillas enmascaran los caracteres ingresados. Pasa `type` directamente a cada parte `<OTPField.Input>` para usar otro tipo de input.",
  "The id of the first input element. Subsequent inputs derive their ids from it (`{id}-2`, `{id}-3`, and so on).":
    "El id del primer elemento input. Los siguientes derivan su id de él (`{id}-2`, `{id}-3`, y así sucesivamente).",
  "The virtual keyboard hint applied to the slot inputs and hidden validation input. Built-in validation modes provide sensible defaults, but you can override them when needed.":
    "La pista de teclado virtual que se aplica a las casillas y al input oculto de validación.\n\nLos modos de validación incluidos traen valores por defecto razonables, pero puedes cambiarlos cuando haga falta.",
  "The OTP value.": "El valor del código.",
  "The number of OTP input slots. Required so the root can clamp values, detect completion, and generate consistent validation markup before all slots hydrate.":
    "El número de casillas del código. Es obligatorio para que la raíz pueda limitar los valores, detectar cuándo está completo y generar un marcado de validación coherente antes de que todas las casillas se hidraten.",
  "The input autocomplete attribute. Applied to the first slot and hidden validation input.":
    "El atributo autocomplete del input. Se aplica a la primera casilla y al input oculto de validación.",
  "Callback fired when the OTP value changes. The `eventDetails.reason` indicates what triggered the change: - `'input-change'` for typing or autofill - `'input-clear'` when a character is removed by text input - `'input-paste'` for paste interactions - `'keyboard'` for keyboard interactions that change the value":
    "Callback que se dispara cuando cambia el valor del código.\n\n`eventDetails.reason` indica qué provocó el cambio:\n\n- `'input-change'` para lo escrito o el autorrelleno\n- `'input-clear'` cuando se quita un carácter al escribir\n- `'input-paste'` para lo pegado\n- `'keyboard'` para las interacciones de teclado que cambian el valor",
  "Whether to submit the owning form when the OTP becomes complete.":
    "Si se envía el formulario al que pertenece cuando el código queda completo.",
  "The type of input validation to apply to the OTP value.":
    "El tipo de validación que se aplica al valor del código.",
  "Function that normalizes the OTP value after whitespace and `validationType` filtering. It runs whenever OTP Field normalizes a value, including initial/default values, controlled values, and user edits. The returned value is filtered by `validationType` again, then clamped to `length`. It should be idempotent because OTP Field may normalize the same value more than once while handling edits, storing state, and rendering controlled or uncontrolled values. Non-idempotent normalizers can compound across those normalization passes. Characters rejected while normalizing typed or pasted text are reported through `onValueInvalid`.":
    "Función que normaliza el valor del código después de filtrar los espacios y aplicar `validationType`. Corre cada vez que OTP Field normaliza un valor, lo que incluye los valores iniciales o por defecto, los valores controlados y lo que edita el usuario.\n\nEl valor devuelto se filtra otra vez con `validationType` y luego se limita a `length`. Debe ser idempotente, porque OTP Field puede normalizar el mismo valor más de una vez mientras maneja ediciones, guarda estado y renderiza valores controlados o no controlados. Un normalizador que no lo sea puede acumular efectos entre esas pasadas. Los caracteres rechazados al normalizar texto escrito o pegado se informan por `onValueInvalid`.",
  "Callback fired when entered text contains characters that are rejected by validation or normalization before the OTP value updates. The `value` argument is the attempted user-entered string before normalization.":
    "Callback que se dispara cuando el texto ingresado contiene caracteres que la validación o la normalización rechazan, antes de que se actualice el valor del código.\n\nEl argumento `value` es el texto que intentó ingresar el usuario, antes de normalizarlo.",
  "Callback function that is fired when the OTP value becomes complete, or when a complete value is pasted while the OTP is already complete. When the value changes, it runs later than `onValueChange`, after the internal value update is applied. If a complete pasted value matches the current value, `onValueChange` does not fire. If `autoSubmit` is enabled, it runs immediately before the owning form is submitted.":
    "Callback que se dispara cuando el valor del código queda completo, o cuando se pega un valor completo estando ya completo.\n\nCuando el valor cambia, corre después de `onValueChange`, una vez aplicada la actualización interna del valor. Si un valor completo pegado coincide con el actual, `onValueChange` no se dispara.\n\nSi `autoSubmit` está activo, corre justo antes de que se envíe el formulario al que pertenece.",
  "The top of a page: where it sits, what it is called, what it is for, and its main actions. Put a `Breadcrumb` first inside `PageHeaderContent` when the page is nested. The actions sit beside the title while there is room and drop below it when there is not. That follows the header's own width rather than the viewport's, so it holds in a narrow column as well as on a phone.":
    "La parte superior de una página: dónde está, cómo se llama, para qué sirve y sus acciones principales. Pon un `Breadcrumb` primero dentro de `PageHeaderContent` cuando la página está anidada.\n\nLas acciones van junto al título mientras hay espacio y bajan cuando no lo hay. Eso sigue el ancho de la propia cabecera y no el del viewport, así que funciona tanto en una columna angosta como en un teléfono.",
  "The breadcrumb, title and description. Its 20rem basis is what decides when the actions drop below: below that, the two no longer share a row.":
    "El breadcrumb, el título y la descripción. Su base de 20rem es lo que decide cuándo bajan las acciones: por debajo de eso, los dos ya no comparten fila.",
  "The page's `h1`. A page has exactly one.":
    "El `h1` de la página. Una página tiene exactamente uno.",
  'Page navigation. Fully controlled: it renders the `page` you give it and reports where the reader wants to go. Disabled controls carry `aria-disabled` rather than `disabled`, so they keep their place in the tab order — a reader who tabs to "Next" and reaches the last page does not have focus yanked back to the top of the document. `DataTable` renders this for you; use it directly for lists, grids or anything else that pages.':
    'Navegación entre páginas. Totalmente controlada: renderiza la `page` que le das e informa a dónde quiere ir quien lee.\n\nLos controles deshabilitados llevan `aria-disabled` en vez de `disabled`, así que conservan su lugar en el orden de tabulación: a quien llega con Tab a "Next" y alcanza la última página no se le arranca el foco de vuelta al inicio del documento.\n\n`DataTable` lo renderiza por ti; úsalo directamente para listas, cuadrículas o cualquier otra cosa que se pagine.',
  "1-based, like the numbers the reader sees.":
    "Empieza en 1, como los números que ve quien lee.",
  "How many numbers to keep on each side of the current one. Defaults to `1`.":
    "Cuántos números se mantienen a cada lado del actual. Por defecto, `1`.",
  "Adds the jump-to-first and jump-to-last controls.":
    "Agrega los controles para saltar a la primera y a la última.",
  'Replaces the page numbers with a "Page 2 of 10" status between the arrows. For a narrow container — a card, a sidebar, a phone with `showEdges` — where the numbers would not fit. It is a prop rather than a breakpoint because what runs out is the container\'s width, which a viewport query cannot see.':
    'Reemplaza los números de página por un estado "Page 2 of 10" entre las flechas. Para un contenedor angosto (una tarjeta, una barra lateral, un teléfono con `showEdges`) donde los números no cabrían. Es una prop y no un breakpoint porque lo que se acaba es el ancho del contenedor, que una consulta de viewport no puede ver.',
  "Accessible name of the navigation landmark. Change it if the page has two.":
    "Nombre accesible del landmark de navegación. Cámbialo si la página tiene dos.",
  "Floating panel anchored to a trigger, for content you can interact with — a form, a set of links, a colour picker. Unlike a `Dialog` it does not trap focus or block the page, so use it when the rest of the interface should stay reachable. For a plain hint, use a `Tooltip`.":
    "Panel flotante anclado a un disparador, para contenido con el que se puede interactuar: un formulario, un conjunto de enlaces, un selector de color.\n\nA diferencia de un `Dialog`, no retiene el foco ni bloquea la página, así que úsalo cuando el resto de la interfaz deba seguir al alcance. Para una simple pista, usa un `Tooltip`.",
  "Whether the popover is initially open. To render a controlled popover, use the `open` prop instead.":
    "Si el popover está abierto al inicio.\n\nPara un popover controlado, usa la prop `open`.",
  "Whether the popover is currently open.":
    "Si el popover está abierto en este momento.",
  "Event handler called when the popover is opened or closed.":
    "Manejador que se llama cuando el popover se abre o se cierra.",
  "Event handler called after any animations complete when the popover is opened or closed.":
    "Manejador que se llama cuando terminan las animaciones al abrir o cerrar el popover.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the popover after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the popover completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the popover imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del popover cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, el popover termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el popover de forma imperativa al llamarla.",
  "Determines if the popover enters a modal state when open. - `true`: user interaction is limited to the popover: document page scroll is locked, and pointer interactions on outside elements are disabled. - `false`: user interaction with the rest of the document is allowed. - `'trap-focus'`: focus is trapped inside the popover, but document page scroll is not locked and pointer interactions outside of it remain enabled. On touch devices, a `true` modal blocks outside taps but leaves the page scrollable unless the popup spans nearly the full viewport width, matching native iOS behavior. When `modal` is `true`, focus trapping is enabled only if `<Popover.Close>` is rendered inside `<Popover.Popup>`. It can be visually hidden with your own CSS if needed, such as Tailwind's `sr-only` utility. When `modal` is `'trap-focus'`, render `<Popover.Close>` inside `<Popover.Popup>` so touch screen readers can escape the popup.":
    "Determina si el popover entra en estado modal cuando está abierto.\n\n- `true`: la interacción del usuario queda limitada al popover: el desplazamiento de la página se bloquea y las interacciones con el puntero sobre los elementos de fuera se desactivan.\n- `false`: se permite la interacción con el resto del documento.\n- `'trap-focus'`: el foco queda retenido dentro del popover, pero el desplazamiento de la página no se bloquea y las interacciones con el puntero fuera de él siguen activas.\n\nEn dispositivos táctiles, un modal `true` bloquea los toques de fuera pero deja la página desplazable, salvo que el popup ocupe casi todo el ancho del viewport, igual que el comportamiento nativo de iOS.\n\nCuando `modal` es `true`, la retención del foco se activa solo si `<Popover.Close>` se renderiza dentro de `<Popover.Popup>`. Se puede ocultar a la vista con tu propio CSS si hace falta, por ejemplo con la utilidad `sr-only` de Tailwind.\n\nCuando `modal` es `'trap-focus'`, renderiza `<Popover.Close>` dentro de `<Popover.Popup>` para que los lectores de pantalla táctiles puedan salir del popup.",
  "ID of the trigger that the popover is associated with. This is useful in conjunction with the `open` prop to create a controlled popover. There's no need to specify this prop when the popover is uncontrolled (that is, when the `open` prop is not set).":
    "ID del disparador con el que está asociado el popover. Es útil junto con la prop `open` para crear un popover controlado. No hace falta indicarla cuando el popover no es controlado (es decir, cuando la prop `open` no está definida).",
  "ID of the trigger that the popover is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open popover.":
    "ID del disparador con el que está asociado el popover. Es útil junto con la prop `defaultOpen` para crear un popover abierto al inicio.",
  "A handle to associate the popover with a trigger. If specified, allows external triggers to control the popover's open state.":
    "Un handle para asociar el popover con un disparador. Si se indica, permite que disparadores externos controlen si el popover está abierto.",
  "The content of the popover. This can be a regular React node or a render function that receives the `payload` of the active trigger.":
    "El contenido del popover. Puede ser un nodo de React normal o una función de render que recibe el `payload` del disparador activo.",
  "Bundles the portal and positioner so consumers only write the panel's content.":
    "Agrupa el portal y el posicionador para que quien lo usa escriba solo el contenido del panel.",
  'Which side of the trigger the panel opens on. Defaults to `"bottom"`.':
    'De qué lado del disparador se abre el panel. Por defecto, `"bottom"`.',
  'Alignment against the trigger on that side. Defaults to `"center"`; `"end"` suits a trigger at the end of a header, where a centred panel would not fit.':
    'Alineación respecto del disparador en ese lado. Por defecto, `"center"`; `"end"` va bien con un disparador al final de una cabecera, donde un panel centrado no cabría.',
  "Gap between the trigger and the panel, in pixels. Defaults to `6`.":
    "Separación entre el disparador y el panel, en píxeles. Por defecto, `6`.",
  "Any other prop of the positioner — `collisionPadding`, `alignOffset`, a different `anchor`. `className` is merged with the kit's `z-50`, so a product whose own layers sit higher can lift the panel above them.":
    "Cualquier otra prop del posicionador: `collisionPadding`, `alignOffset`, otro `anchor`. `className` se combina con el `z-50` del kit, así que un producto cuyas capas propias están más arriba puede subir el panel por encima de ellas.",
  "Determines the element to focus when the popover is opened. By default, focus moves to the first tabbable element inside the popup, except when the popover is opened by touch — then the popup itself is focused to avoid opening the virtual keyboard. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (first tabbable element or popup). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, `null` to fall back to the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se abre el popover. Por defecto, el foco va al primer elemento tabulable dentro del popup, salvo cuando el popover se abre con un toque: entonces el foco va al propio popup para no abrir el teclado virtual.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (primer elemento tabulable o el popup).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, `null` para recurrir al comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "Determines the element to focus when the popover is closed. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (trigger or previously focused element). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, `null` to fall back to the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se cierra el popover.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (el disparador o el elemento que tenía el foco antes).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, `null` para recurrir al comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (for example, `<div>`). Whether the component renders a native `<button>` element when replacing it via the `render` prop. Set to `false` if the rendered element is not a button (e.g. `<div>`).":
    "Si el componente renderiza un elemento `<button>` nativo cuando se lo reemplaza con la prop `render`. Ponlo en `false` si el elemento renderizado no es un botón (por ejemplo, un `<div>`).",
  "ID of the trigger. In addition to being forwarded to the rendered element, it is also used to specify the active trigger for the popover in controlled mode (with the PopoverRoot `triggerId` prop).":
    "ID del disparador. Además de pasarse al elemento renderizado, se usa para indicar el disparador activo del popover en modo controlado (con la prop `triggerId` de PopoverRoot).",
  "A handle to associate the trigger with a popover.":
    "Un handle para asociar el disparador con un popover.",
  "A payload to pass to the popover when it is opened.":
    "Un payload que se pasa al popover cuando se abre.",
  "Whether the popover should also open when the trigger is hovered.":
    "Si el popover se abre también al pasar el puntero sobre el disparador.",
  "How long to wait before the popover may be opened on hover. Specified in milliseconds. Requires the `openOnHover` prop.":
    "Cuánto esperar antes de que el popover pueda abrirse al pasar el puntero. Se indica en milisegundos.\n\nRequiere la prop `openOnHover`.",
  "How long to wait before closing the popover that was opened on hover. Specified in milliseconds. Requires the `openOnHover` prop.":
    "Cuánto esperar antes de cerrar el popover que se abrió al pasar el puntero. Se indica en milisegundos.\n\nRequiere la prop `openOnHover`.",
  "A preview of where a link leads, shown when the pointer rests on it — a profile, an article, a repository. The preview is a visual extra for pointer users only: keyboard, touch and screen reader users never see it. So the link must stand on its own, and everything in the preview must also be on the page it points to. Never put an action in it.":
    "Una vista previa de a dónde lleva un enlace, que se muestra cuando el puntero se detiene sobre él: un perfil, un artículo, un repositorio.\n\nLa vista previa es un extra visual solo para quienes usan puntero: quienes usan teclado, pantalla táctil o lector de pantalla nunca la ven. Por eso el enlace tiene que valerse por sí mismo, y todo lo que hay en la vista previa debe estar también en la página a la que apunta. Nunca pongas una acción en ella.",
  "Whether the preview card is initially open. To render a controlled preview card, use the `open` prop instead.":
    "Si la tarjeta de vista previa está abierta al inicio.\n\nPara una tarjeta de vista previa controlada, usa la prop `open`.",
  "Whether the preview card is currently open.":
    "Si la tarjeta de vista previa está abierta en este momento.",
  "Event handler called when the preview card is opened or closed.":
    "Manejador que se llama cuando la tarjeta de vista previa se abre o se cierra.",
  "Event handler called after any animations complete when the preview card is opened or closed.":
    "Manejador que se llama cuando terminan las animaciones al abrir o cerrar la tarjeta de vista previa.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the preview card after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the preview card completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the preview card imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre de la tarjeta de vista previa cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, la tarjeta de vista previa termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra la tarjeta de vista previa de forma imperativa al llamarla.",
  "A handle to associate the preview card with a trigger. If specified, allows external triggers to control the card's open state. Can be created with the PreviewCard.createHandle() method.":
    "Un handle para asociar la tarjeta de vista previa con un disparador. Si se indica, permite que disparadores externos controlen si la tarjeta está abierta. Se crea con el método PreviewCard.createHandle().",
  "The content of the preview card. This can be a regular React node or a render function that receives the `payload` of the active trigger.":
    "El contenido de la tarjeta de vista previa. Puede ser un nodo de React normal o una función de render que recibe el `payload` del disparador activo.",
  "ID of the trigger that the preview card is associated with. This is useful in conjunction with the `open` prop to create a controlled preview card. There's no need to specify this prop when the preview card is uncontrolled (that is, when the `open` prop is not set).":
    "ID del disparador con el que está asociada la tarjeta de vista previa. Es útil junto con la prop `open` para crear una tarjeta de vista previa controlada. No hace falta indicarla cuando la tarjeta no es controlada (es decir, cuando la prop `open` no está definida).",
  "ID of the trigger that the preview card is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open preview card.":
    "ID del disparador con el que está asociada la tarjeta de vista previa. Es útil junto con la prop `defaultOpen` para crear una tarjeta de vista previa abierta al inicio.",
  "Bundles the portal and the positioner, below the link by default.":
    "Agrupa el portal y el posicionador, por defecto debajo del enlace.",
  "The link. It renders an `<a>`, waits 600ms before opening and 300ms before closing — Base UI's defaults, which `delay` and `closeDelay` change. Styled as an inline link so it sits in running text; pass `render` to compose your router's link.":
    "El enlace. Renderiza un `<a>`, espera 600ms antes de abrir y 300ms antes de cerrar: los valores por defecto de Base UI, que `delay` y `closeDelay` cambian. Tiene estilo de enlace en línea para ir dentro de un texto corrido; pasa `render` para componer el enlace de tu enrutador.",
  "A handle to associate the trigger with a preview card.":
    "Un handle para asociar el disparador con una tarjeta de vista previa.",
  "A payload to pass to the preview card when it is opened.":
    "Un payload que se pasa a la tarjeta de vista previa cuando se abre.",
  "How long to wait before the preview card opens. Specified in milliseconds.":
    "Cuánto esperar antes de que se abra la tarjeta de vista previa. Se indica en milisegundos.",
  "How long to wait before closing the preview card. Specified in milliseconds.":
    "Cuánto esperar antes de cerrar la tarjeta de vista previa. Se indica en milisegundos.",
  "Determinate progress towards a known total. Pass `value={null}` for work whose length is unknown, which Base UI exposes as indeterminate rather than faking a percentage. Always give it a `label`: a bar with no name tells a screen reader nothing about what is progressing.":
    "Progreso determinado hacia un total conocido. Pasa `value={null}` para un trabajo cuya duración se desconoce, que Base UI expone como indeterminado en vez de fingir un porcentaje.\n\nDale siempre un `label`: una barra sin nombre no le dice a un lector de pantalla qué es lo que avanza.",
  "Shown above the bar. Also becomes the accessible name.":
    "Se muestra sobre la barra. También pasa a ser el nombre accesible.",
  "Renders the current percentage next to the label.":
    "Renderiza el porcentaje actual junto a la etiqueta.",
  "A string value that provides a user-friendly name for `aria-valuenow`, the current value of the progress bar.":
    "Un texto que da un nombre fácil de entender a `aria-valuenow`, el valor actual de la barra de progreso.",
  "The current value. The component is indeterminate when value is `null`.":
    "El valor actual. El componente es indeterminado cuando el valor es `null`.",
  "The maximum value.": "El valor máximo.",
  "The minimum value.": "El valor mínimo.",
  "Accepts a function which returns a string value that provides a human-readable text alternative for the current value of the progress bar.":
    "Acepta una función que devuelve un texto legible por personas como alternativa al valor actual de la barra de progreso.",
  "Groups radios into one choice. The group owns the value and the `name`, and gives the radios their roving focus, so arrow keys move between options the way the platform expects. Radios only make sense inside a group — a lone radio cannot be unchecked.":
    "Agrupa radios en una sola elección. El grupo es dueño del valor y del `name`, y da a los radios su foco itinerante, así que las flechas se mueven entre opciones como espera la plataforma.\n\nLos radios solo tienen sentido dentro de un grupo: un radio solo no se puede desmarcar.",
  "Whether the user should be unable to select a different radio button in the group.":
    "Si se impide que el usuario seleccione otro radio del grupo.",
  "Identifies the form that owns the radio inputs. Useful when the radio group is rendered outside the form.":
    "Identifica el formulario al que pertenecen los inputs de radio. Es útil cuando el grupo de radios se renderiza fuera del formulario.",
  "The controlled value of the radio item that should be currently selected. To render an uncontrolled radio group, use the `defaultValue` prop instead.":
    "El valor controlado del radio que debe estar seleccionado.\n\nPara un grupo de radios no controlado, usa la prop `defaultValue`.",
  "The uncontrolled value of the radio button that should be initially selected. To render a controlled radio group, use the `value` prop instead.":
    "El valor no controlado del radio que debe estar seleccionado al inicio.\n\nPara un grupo de radios controlado, usa la prop `value`.",
  "A single option. Requires `value`, which is what the group reports when selected.":
    "Una sola opción. Requiere `value`, que es lo que informa el grupo cuando está seleccionada.",
  "The unique identifying value of the radio in a group.":
    "El valor único que identifica al radio dentro de un grupo.",
  "Whether the user should be unable to select the radio button.":
    "Si se impide que el usuario seleccione el radio.",
  "A scrollable region with scrollbars that look the same on every platform, instead of macOS overlay bars in one place and thick Windows bars in another. It does not replace the platform's scrolling — wheel, touch, keyboard and the browser's own scroll anchoring all keep working; only the bar is drawn by the component. Give the root a height, or there is nothing to scroll.":
    "Una región desplazable con barras de desplazamiento que se ven igual en todas las plataformas, en vez de las barras superpuestas de macOS en un lugar y las barras gruesas de Windows en otro.\n\nNo reemplaza el desplazamiento de la plataforma: la rueda, el tacto, el teclado y el anclaje de desplazamiento del propio navegador siguen funcionando; el componente solo dibuja la barra.\n\nDale una altura a la raíz, o no habrá nada que desplazar.",
  "Adds the horizontal scrollbar too. Off by default.":
    "Agrega también la barra de desplazamiento horizontal. Apagada por defecto.",
  "The threshold in pixels that must be passed before the overflow edge attributes are applied. Accepts a single number for all edges or an object to configure them individually.":
    "El umbral en píxeles que hay que superar antes de que se apliquen los atributos de borde desbordado. Acepta un solo número para todos los bordes o un objeto para configurarlos uno por uno.",
  'Choose one option from a list. Base UI supplies the listbox semantics, typeahead, keyboard navigation and popup positioning. Uncontrolled by default; pass `value` with `onValueChange` to drive it, and `name` to submit it with a form. The trigger shows the raw value, so `value="pro"` displays as `pro`. Pass `items` mapping values to labels whenever the stored value is an id or a code rather than something readable.':
    'Elige una opción de una lista. Base UI aporta la semántica de listbox, la búsqueda al escribir, la navegación con teclado y la ubicación del popup.\n\nNo controlado por defecto; pasa `value` con `onValueChange` para manejarlo, y `name` para enviarlo con un formulario.\n\nEl disparador muestra el valor tal cual, así que `value="pro"` se ve como `pro`. Pasa `items` con el mapa de valores a etiquetas siempre que el valor guardado sea un id o un código y no algo legible.',
  "Identifies the form that owns the hidden input. Useful when the select is rendered outside the form.":
    "Identifica el formulario al que pertenece el input oculto. Es útil cuando el select se renderiza fuera del formulario.",
  "The id of the Select.": "El id del Select.",
  "Whether the user should be unable to choose a different option from the select popup.":
    "Si se impide que el usuario elija otra opción en el popup del select.",
  "Whether the select popup is initially open. To render a controlled select popup, use the `open` prop instead.":
    "Si el popup del select está abierto al inicio.\n\nPara un popup de select controlado, usa la prop `open`.",
  "Event handler called when the select popup is opened or closed.":
    "Manejador que se llama cuando el popup del select se abre o se cierra.",
  "Event handler called after any animations complete when the select popup is opened or closed.":
    "Manejador que se llama cuando terminan las animaciones al abrir o cerrar el popup del select.",
  "Whether the select popup is currently open.":
    "Si el popup del select está abierto en este momento.",
  "Determines if the select enters a modal state when open. - `true`: user interaction is limited to the select: document page scroll is locked and pointer interactions on outside elements are disabled. - `false`: user interaction with the rest of the document is allowed. On touch devices, a `true` modal blocks outside taps but leaves the page scrollable unless the popup spans nearly the full viewport width, matching native iOS behavior.":
    "Determina si el select entra en estado modal cuando está abierto.\n\n- `true`: la interacción del usuario queda limitada al select: el desplazamiento de la página se bloquea y las interacciones con el puntero sobre los elementos de fuera se desactivan.\n- `false`: se permite la interacción con el resto del documento.\n\nEn dispositivos táctiles, un modal `true` bloquea los toques de fuera pero deja la página desplazable, salvo que el popup ocupe casi todo el ancho del viewport, igual que el comportamiento nativo de iOS.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the select after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the select completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the select imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del select cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, el select termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el select de forma imperativa al llamarla.",
  "Data structure of the items rendered in the select popup. When specified, `<Select.Value>` renders the label of the selected item instead of the raw value.":
    "Estructura de datos de los elementos que se renderizan en el popup del select. Cuando se indica, `<Select.Value>` renderiza la etiqueta del elemento seleccionado en vez del valor tal cual.",
  "When the item values are objects (`<Select.Item value={object}>`), this function converts the object value to a string representation for display in the trigger. If the shape of the object is `{ value, label }`, the label will be used automatically without needing to specify this prop.":
    "Cuando los valores de los elementos son objetos (`<Select.Item value={object}>`), esta función convierte el objeto en un texto para mostrarlo en el disparador. Si el objeto tiene la forma `{ value, label }`, se usa la etiqueta automáticamente sin necesidad de indicar esta prop.",
  "When the item values are objects (`<Select.Item value={object}>`), this function converts the object value to a string representation for form submission. If the shape of the object is `{ value, label }`, the value will be used automatically without needing to specify this prop.":
    "Cuando los valores de los elementos son objetos (`<Select.Item value={object}>`), esta función convierte el objeto en un texto para enviar el formulario. Si el objeto tiene la forma `{ value, label }`, se usa el valor automáticamente sin necesidad de indicar esta prop.",
  "Custom comparison logic used to determine if a select item value matches the current selected value. Useful when item values are objects without matching referentially. Defaults to `Object.is` comparison.":
    "Lógica de comparación propia para determinar si el valor de un elemento del select coincide con el valor seleccionado. Es útil cuando los valores son objetos que no coinciden por referencia. Por defecto compara con `Object.is`.",
  "The uncontrolled value of the select when it's initially rendered. To render a controlled select, use the `value` prop instead.":
    "El valor no controlado del select en su primer render.\n\nPara un select controlado, usa la prop `value`.",
  "The value of the select. Use when controlled.":
    "El valor del select. Úsalo cuando es controlado.",
  "Event handler called when the value of the select changes.":
    "Manejador que se llama cuando cambia el valor del select.",
  "Whether the list opens over the trigger, with the selected item on the trigger's text, as a native macOS select does. Defaults to `true`. Pass `false` to open it beside the trigger, on `side`, as a dropdown. Base UI only aligns for mouse input, and falls back to `side` on touch or when there is not enough room.":
    "Si la lista se abre sobre el disparador, con el elemento seleccionado encima del texto del disparador, como hace un select nativo de macOS. Por defecto, `true`. Pasa `false` para abrirla junto al disparador, en `side`, como un desplegable. Base UI solo alinea con el ratón, y recurre a `side` con el tacto o cuando no hay espacio suficiente.",
  'Which side of the trigger the list opens on when it is not aligned with it. Defaults to `"bottom"`, and flips to the opposite side when there is no room.':
    'De qué lado del disparador se abre la lista cuando no está alineada con él. Por defecto, `"bottom"`, y pasa al lado opuesto cuando no hay espacio.',
  'Alignment against the trigger on that side. Defaults to `"center"`.':
    'Alineación respecto del disparador en ese lado. Por defecto, `"center"`.',
  "Gap between the trigger and the list, in pixels. Defaults to `4`.":
    "Separación entre el disparador y la lista, en píxeles. Por defecto, `4`.",
  "Determines the element to focus when the select popup is closed. - `false`: Do not move focus. - `true`: Move focus based on the default behavior (trigger or previously focused element). - `RefObject`: Move focus to the ref element. - `function`: Called with the interaction type (`mouse`, `touch`, `pen`, or `keyboard`). Return an element to focus, `true` to use the default behavior, or `false`/`undefined` to do nothing.":
    "Determina qué elemento recibe el foco cuando se cierra el popup del select.\n\n- `false`: no mueve el foco.\n- `true`: mueve el foco según el comportamiento por defecto (el disparador o el elemento que tenía el foco antes).\n- `RefObject`: mueve el foco al elemento de la ref.\n- `function`: se llama con el tipo de interacción (`mouse`, `touch`, `pen` o `keyboard`). Devuelve un elemento para enfocarlo, `true` para usar el comportamiento por defecto, o `false`/`undefined` para no hacer nada.",
  "Specifies the text label to use when the item is matched during keyboard text navigation. Defaults to the item text content if not provided.":
    "Indica la etiqueta de texto que se usa cuando el elemento se busca con la navegación por texto del teclado.\n\nSi no se indica, se usa el contenido de texto del elemento.",
  "A unique value that identifies this select item.":
    "Un valor único que identifica este elemento del select.",
  "Control height, one `--ui-control-height-*` property per step: the steps `Button` and `Input` use, so a select lines up beside them.":
    "Altura del control, una propiedad `--ui-control-height-*` por paso: los pasos que usan `Button` e `Input`, para que un select se alinee junto a ellos.",
  "Shown while nothing is selected.":
    "Se muestra mientras no hay nada seleccionado.",
  'A visible divider between groups of content, exposed with `role="separator"` so the grouping it implies is not purely visual. If the split is only decorative, a border on the neighbouring element is lighter and says nothing to assistive technology, which is the honest result.':
    'Una división visible entre grupos de contenido, expuesta con `role="separator"` para que la agrupación que sugiere no sea solo visual.\n\nSi la división es solo decorativa, un borde en el elemento vecino es más liviano y no le dice nada a las tecnologías de asistencia, que es el resultado honesto.',
  "The orientation of the separator.": "La orientación del separador.",
  "Placeholder for content that is still loading. Give it the shape of what will replace it, so the layout does not jump. It is `aria-hidden`: a screen reader should hear the loading state once, from a live region or an `aria-busy` container, not from every grey rectangle on the page.":
    "Marcador para contenido que todavía se está cargando. Dale la forma de lo que lo va a reemplazar, para que el layout no salte.\n\nEs `aria-hidden`: un lector de pantalla debe oír el estado de carga una sola vez, desde una región viva o un contenedor con `aria-busy`, y no desde cada rectángulo gris de la página.",
  "Pick a number from a range by dragging. Base UI supplies the pointer maths, the keyboard stepping and the ARIA state; the thumb is a real focusable control. Pass an array to `defaultValue` for a range, and one `SliderThumb` per entry with its `index`. Uncontrolled by default — pair `value` with `onValueChange` to drive it. A slider is the wrong control when the exact number matters: use a `NumberField`. Use this when the *relative* position is the point, like volume or opacity.":
    "Elige un número de un rango arrastrando. Base UI aporta los cálculos del puntero, los pasos con el teclado y el estado ARIA; el tirador es un control real que recibe el foco.\n\nPasa un arreglo a `defaultValue` para un rango, y un `SliderThumb` por entrada con su `index`. No controlado por defecto; combina `value` con `onValueChange` para manejarlo.\n\nUn slider es el control equivocado cuando importa el número exacto: usa un `NumberField`. Usa este cuando lo que importa es la posición *relativa*, como el volumen o la opacidad.",
  "Renders the current value next to the label.":
    "Renderiza el valor actual junto a la etiqueta.",
  "The uncontrolled value of the slider when it's initially rendered. To render a controlled slider, use the `value` prop instead.":
    "El valor no controlado del slider en su primer render.\n\nPara un slider controlado, usa la prop `value`.",
  "Whether the slider should ignore user interaction.":
    "Si el slider debe ignorar la interacción del usuario.",
  "The maximum allowed value of the slider. Should not be equal to min.":
    "El valor máximo permitido del slider. No debe ser igual a min.",
  "The minimum allowed value of the slider. Should not be equal to max.":
    "El valor mínimo permitido del slider. No debe ser igual a max.",
  "The minimum steps between values in a range slider.":
    "El mínimo de pasos entre valores en un slider de rango.",
  "Identifies the form that owns the slider inputs. Useful when the slider is rendered outside the form.":
    "Identifica el formulario al que pertenecen los inputs del slider. Es útil cuando el slider se renderiza fuera del formulario.",
  "The component orientation.": "La orientación del componente.",
  'The granularity with which the slider can step through values. (A "discrete" slider.) The `min` prop serves as the origin for the valid values. We recommend (max - min) to be evenly divisible by the step.':
    'La granularidad con la que el slider recorre los valores. (Un slider "discreto".) La prop `min` sirve de origen para los valores válidos. Recomendamos que (max - min) sea divisible exactamente por el paso.',
  "The granularity with which the slider can step through values when using Page Up/Page Down or Shift + Arrow Up/Arrow Down.":
    "La granularidad con la que el slider recorre los valores al usar Page Up/Page Down o Shift + Arrow Up/Arrow Down.",
  "How the thumb(s) are aligned relative to `Slider.Control` when the value is at `min` or `max`: - `center`: The center of the thumb is aligned with the control edge - `edge`: The thumb is inset within the control such that its edge is aligned with the control edge - `edge-client-only`: Same as `edge` but renders after React hydration on the client, reducing bundle size in return":
    "Cómo se alinean el tirador o los tiradores respecto de `Slider.Control` cuando el valor está en `min` o `max`:\n\n- `center`: el centro del tirador se alinea con el borde del control\n- `edge`: el tirador queda dentro del control, con su borde alineado con el borde del control\n- `edge-client-only`: igual que `edge`, pero se renderiza después de la hidratación de React en el cliente, lo que a cambio reduce el tamaño del bundle",
  "Controls how thumbs behave when they collide during pointer interactions. - `'push'` (default): Thumbs push each other without restoring their previous positions when dragged back. - `'swap'`: Thumbs swap places when dragged past each other. - `'none'`: Thumbs cannot move past each other; excess movement is ignored.":
    "Controla cómo se comportan los tiradores cuando chocan durante las interacciones con el puntero.\n\n- `'push'` (por defecto): los tiradores se empujan entre sí, sin recuperar su posición anterior cuando se arrastran de vuelta.\n- `'swap'`: los tiradores intercambian lugares cuando uno se arrastra más allá del otro.\n- `'none'`: los tiradores no pueden pasar uno sobre otro; el movimiento sobrante se ignora.",
  "The value of the slider. For range sliders, provide an array with one value per thumb.":
    "El valor del slider. Para sliders de rango, da un arreglo con un valor por tirador.",
  "Callback function that is fired when the slider's value changed. Receives the new value as the first argument; the originating event is available as `eventDetails.event`. The value is also reflected on `eventDetails.event.target.value` for form integration. The `eventDetails.reason` indicates what triggered the change: - `'input-change'` when the hidden range input emits a change event (for example, via form integration) - `'track-press'` when the control track is pressed - `'drag'` while dragging a thumb - `'keyboard'` for keyboard input - `'none'` when the change is triggered without a specific interaction":
    "Callback que se dispara cuando cambió el valor del slider. Recibe el nuevo valor como primer argumento; el evento de origen está disponible como `eventDetails.event`. El valor también se refleja en `eventDetails.event.target.value` para la integración con formularios.\n\n`eventDetails.reason` indica qué provocó el cambio:\n\n- `'input-change'` cuando el input de rango oculto emite un evento de cambio (por ejemplo, por la integración con formularios)\n- `'track-press'` cuando se presiona la pista del control\n- `'drag'` mientras se arrastra un tirador\n- `'keyboard'` para la entrada de teclado\n- `'none'` cuando el cambio ocurre sin una interacción concreta",
  "Callback function that is fired when a value change is committed. Does not fire if the value did not change, or if the change was canceled. **Warning**: This is a generic event, not a change event. The `eventDetails.reason` indicates what triggered the commit: - `'drag'` while dragging a thumb - `'track-press'` when the control track is pressed - `'keyboard'` for keyboard input - `'input-change'` when the hidden range input emits a change event (for example, via form integration) - `'none'` when the commit occurs without a specific interaction":
    "Callback que se dispara cuando se confirma un cambio de valor. No se dispara si el valor no cambió, o si el cambio se canceló. **Advertencia**: es un evento genérico, no un evento de cambio.\n\n`eventDetails.reason` indica qué provocó la confirmación:\n\n- `'drag'` mientras se arrastra un tirador\n- `'track-press'` cuando se presiona la pista del control\n- `'keyboard'` para la entrada de teclado\n- `'input-change'` cuando el input de rango oculto emite un evento de cambio (por ejemplo, por la integración con formularios)\n- `'none'` cuando la confirmación ocurre sin una interacción concreta",
  "One draggable handle. Ranges need an `index` matching its slot in the value array.":
    "Un tirador que se arrastra. Los rangos necesitan un `index` que coincida con su lugar en el arreglo de valores.",
  "Optional tab index attribute forwarded to the `input`.":
    "Atributo tab index opcional que se pasa al `input`.",
  "A string value forwarded to the [`aria-valuetext`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-valuetext) attribute of the `input`. Ignored when `getAriaValueText` is provided.":
    "Un texto que se pasa al atributo [`aria-valuetext`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-valuetext) del `input`. Se ignora cuando se indica `getAriaValueText`.",
  "A focus handler forwarded to the `input`.":
    "Un manejador de focus que se pasa al `input`.",
  "A blur handler forwarded to the `input`.":
    "Un manejador de blur que se pasa al `input`.",
  "A keydown handler forwarded to the `input`.":
    "Un manejador de keydown que se pasa al `input`.",
  "Whether the thumb should ignore user interaction.":
    "Si el tirador debe ignorar la interacción del usuario.",
  "A ref to access the nested input element.":
    "Una ref para acceder al elemento input anidado.",
  "The index of the thumb which corresponds to the index of its value in the `value` or `defaultValue` array. This prop is required to support server-side rendering for range sliders with multiple thumbs.":
    "El índice del tirador, que corresponde al índice de su valor en el arreglo `value` o `defaultValue`. Esta prop es obligatoria para admitir el render en el servidor de los sliders de rango con varios tiradores.",
  "A function which returns a string value for the [`aria-valuetext`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-valuetext) attribute of the `input`. This is important for screen reader users.":
    "Una función que devuelve un texto para el atributo [`aria-valuetext`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-valuetext) del `input`. Es importante para quienes usan lector de pantalla.",
  "A function which returns a string value for the [`aria-label`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label) attribute of the `input`.":
    "Una función que devuelve un texto para el atributo [`aria-label`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label) del `input`.",
  'Something is in progress and you cannot say how far along it is. It is a `role="status"`, so a screen reader announces its `label` when it appears; it takes the colour of the text around it. Prefer `Skeleton` when the shape of the coming content is known, `Progress` when the amount is, and `Button`\'s own `loading` for an action in flight.':
    'Algo está en curso y no puedes decir cuánto lleva. Es un `role="status"`, así que un lector de pantalla anuncia su `label` cuando aparece; toma el color del texto que lo rodea.\n\nPrefiere `Skeleton` cuando se conoce la forma del contenido que viene, `Progress` cuando se conoce la cantidad, y el `loading` propio de `Button` para una acción en curso.',
  "Glyph size: 16, 20 or 24px, to sit beside small, body and large text.":
    "Tamaño del glifo: 16, 20 o 24px, para ir junto a texto pequeño, de cuerpo y grande.",
  'What a screen reader announces. Defaults to `"Loading"`.':
    'Lo que anuncia un lector de pantalla. Por defecto, `"Loading"`.',
  "One number that matters, with what it measures and how it moved: revenue this month, seats in use, time to first response. Compose it with `StatLabel`, `StatValue`, `StatChange` and `StatDescription`. It draws no surface of its own, so it sits in a `Card`, in a grid or in a page header alike. The parts read in source order — label, value, change — which is the sentence a screen reader should hear.":
    "Un número que importa, con lo que mide y cómo se movió: ingresos de este mes, asientos en uso, tiempo hasta la primera respuesta. Compónlo con `StatLabel`, `StatValue`, `StatChange` y `StatDescription`.\n\nNo dibuja superficie propia, así que va igual en una `Card`, en una cuadrícula o en la cabecera de una página. Las partes se leen en el orden del código (etiqueta, valor, cambio), que es la frase que debe oír un lector de pantalla.",
  'How the number moved since the last period. `trend` draws the arrow and `tone` the colour; `tone` follows `trend` unless you say otherwise, because up is not always good — churn that went up is `trend="up" tone="negative"`. The arrow and the colour are hidden from assistive technology and no one should have to tell red from green: write the direction into the text, as a sign or a word (`+12.4%`, `down 3 points`).':
    'Cómo se movió el número desde el período anterior. `trend` dibuja la flecha y `tone` el color; `tone` sigue a `trend` salvo que digas otra cosa, porque subir no siempre es bueno: una tasa de bajas que subió es `trend="up" tone="negative"`.\n\nLa flecha y el color están ocultos para las tecnologías de asistencia, y nadie debería tener que distinguir el rojo del verde: escribe la dirección en el texto, como un signo o una palabra (`+12.4%`, `down 3 points`).',
  "Whether the movement is good news: it picks the colour.":
    "Si el movimiento es una buena noticia: elige el color.",
  "The direction the number moved: it picks the arrow. Defaults to `flat`.":
    "La dirección en la que se movió el número: elige la flecha. Por defecto, `flat`.",
  "The period or the comparison the change is measured against.":
    "El período o la comparación contra la que se mide el cambio.",
  "What the number measures.": "Lo que mide el número.",
  "The number itself. Figures are tabular, so a value that updates in place does not shift the text beside it.":
    "El número en sí. Las cifras son tabulares, así que un valor que se actualiza en su lugar no mueve el texto que tiene al lado.",
  "Toggles a setting that takes effect immediately. If the change only applies after the user submits a form, use a `Checkbox` instead — a switch implies it already happened. Uncontrolled by default; pass `checked` with `onCheckedChange` to drive it.":
    "Activa o desactiva un ajuste que tiene efecto de inmediato. Si el cambio solo se aplica después de que el usuario envía un formulario, usa un `Checkbox`: un interruptor da a entender que ya ocurrió.\n\nNo controlado por defecto; pasa `checked` con `onCheckedChange` para manejarlo.",
  "Whether the switch is initially active. To render a controlled switch, use the `checked` prop instead.":
    "Si el interruptor está activo al inicio.\n\nPara un interruptor controlado, usa la prop `checked`.",
  "Identifies the form that owns the hidden input. Useful when the switch is rendered outside the form.":
    "Identifica el formulario al que pertenece el input oculto. Es útil cuando el interruptor se renderiza fuera del formulario.",
  "The id of the hidden input element. When `nativeButton` is `true`, the id is applied to the root element.":
    "El id del elemento input oculto.\n\nCuando `nativeButton` es `true`, el id se aplica al elemento raíz.",
  'The value submitted with the form when the switch is on. By default, switch submits the "on" value, matching native checkbox behavior.':
    'El valor que se envía con el formulario cuando el interruptor está encendido. Por defecto, el interruptor envía el valor "on", igual que la casilla nativa.',
  "Whether the user must activate the switch before submitting a form.":
    "Si el usuario debe activar el interruptor antes de enviar un formulario.",
  "Whether the user should be unable to activate or deactivate the switch.":
    "Si se impide que el usuario active o desactive el interruptor.",
  "Whether the switch is currently active. To render an uncontrolled switch, use the `defaultChecked` prop instead.":
    "Si el interruptor está activo en este momento.\n\nPara un interruptor no controlado, usa la prop `defaultChecked`.",
  "Event handler called when the switch is activated or deactivated.":
    "Manejador que se llama cuando el interruptor se activa o se desactiva.",
  "The value submitted with the form when the switch is off. By default, unchecked switches do not submit any value, matching native checkbox behavior.":
    "El valor que se envía con el formulario cuando el interruptor está apagado. Por defecto, los interruptores apagados no envían ningún valor, igual que la casilla nativa.",
  "Styled wrappers around the native table elements. They add no behaviour — no sorting, no virtualisation — because a real `<table>` already gives screen readers the row and column relationships that a grid of divs throws away. Always write a `TableCaption`: it is the table's accessible name.":
    "Envoltorios con estilo para los elementos nativos de tabla. No agregan comportamiento (ni orden ni virtualización), porque un `<table>` real ya da a los lectores de pantalla las relaciones entre filas y columnas que una cuadrícula de divs tira a la basura.\n\nEscribe siempre un `TableCaption`: es el nombre accesible de la tabla.",
  'Props for the scroll box the table sits in. A table wider than its container scrolls sideways, and when no cell holds a link or a button a keyboard user can only reach that scroll in browsers that focus scroll boxes on their own — not every browser does, and Safari does not. Give a wide table `containerProps={{ tabIndex: 0, role: "region", "aria-label": "…" }}` so it is one tab stop with a name in all of them.':
    'Props de la caja con desplazamiento en la que está la tabla. Una tabla más ancha que su contenedor se desplaza hacia los lados, y cuando ninguna celda tiene un enlace o un botón, quien usa teclado solo puede alcanzar ese desplazamiento en los navegadores que dan foco por su cuenta a las cajas desplazables: no todos lo hacen, y Safari no. Dale a una tabla ancha `containerProps={{ tabIndex: 0, role: "region", "aria-label": "…" }}` para que sea una parada de tabulación con nombre en todos ellos.',
  "The table's accessible name. Keep it, and hide it visually if the design needs to.":
    "El nombre accesible de la tabla. Consérvalo, y ocúltalo a la vista si el diseño lo necesita.",
  "The row of tabs.": "La fila de pestañas.",
  "How the list is drawn. `underline` is a row over a rule, with the selected tab underlined in the accent: for the sections of a page. `segmented` is a box as tall as an `md` control, with the selected tab filled: for two or three short choices that sit in a row of controls. The tabs follow the list; they take no prop.":
    "Cómo se dibuja la lista. `underline` es una fila sobre una línea, con la pestaña elegida subrayada en el acento: para las secciones de una página. `segmented` es una caja tan alta como un control `md`, con la pestaña elegida rellena: para dos o tres opciones cortas que van en una fila de controles. Las pestañas siguen a la lista; no reciben ninguna prop.",
  "An option drawn as a card: a bordered `<label>` with its `Radio` inside, so the whole card is the target and the text names the radio. For a choice between a few things that each deserve a sentence — a plan, a theme, where the data lives. It goes in a `RadioGroup` like any `Radio`, and takes the same props. The card of the selected option wears the accent on its border; lay the cards out with the group's `className`.":
    "Una opción dibujada como tarjeta: un `<label>` con borde y su `Radio` dentro, así toda la tarjeta es el objetivo y el texto le da nombre al radio. Para elegir entre unas pocas cosas que merecen una frase cada una: un plan, un tema, dónde viven los datos. Va dentro de un `RadioGroup` como cualquier `Radio`, y recibe las mismas props. La tarjeta de la opción elegida lleva el acento en su borde; acomoda las tarjetas con el `className` del grupo.",
  "What the option says. One line, or a name over a sentence that explains it: the card stacks what it is given beside the radio.":
    "Lo que dice la opción. Una línea, o un nombre sobre una frase que lo explica: la tarjeta apila lo que recibe junto al radio.",
  "Classes for the card, which is the `<label>` around the radio.":
    "Clases para la tarjeta, que es el `<label>` que rodea al radio.",
  'On a `type="password"` field, adds a button at its end that shows what was typed and hides it again. It is a toggle: its name stays the same and `aria-pressed` says which way it is. Ignored on any other `type`.':
    'En un campo `type="password"`, agrega al final un botón que muestra lo escrito y lo vuelve a ocultar. Es un conmutador: su nombre no cambia y `aria-pressed` dice en qué posición está. Se ignora en cualquier otro `type`.',
  'Accessible name of that button. Defaults to `"Show password"`.':
    'Nombre accesible de ese botón. Por defecto, `"Show password"`.',
  "A word of code inside a sentence, as a `<code>`: a file name, a command, a value to type. Tinted so it reads as a thing apart, and sized to the text around it. It is set in the host's monospace — `--ui-font-mono`, which is the `--font-mono` of the host's Tailwind unless the host says otherwise — so the kit ships no font here either. Code is written left to right whatever the page is: inside a right-to-left sentence its punctuation stays where it was typed. For one line or one word. A block of code, with lines and highlighting, is the host's own `<pre>` and its own highlighter.":
    "Una palabra de código dentro de una frase, como un `<code>`: un nombre de archivo, un comando, un valor para escribir. Teñida para que se lea como algo aparte, y del tamaño del texto que la rodea. Va en la monoespaciada del anfitrión —`--ui-font-mono`, que es la `--font-mono` del Tailwind del anfitrión salvo que este diga otra cosa—, así que tampoco aquí el kit trae una fuente. El código se escribe de izquierda a derecha sea como sea la página: dentro de una frase de derecha a izquierda, su puntuación se queda donde se escribió. Para una línea o una palabra. Un bloque de código, con líneas y resaltado, es el `<pre>` del propio anfitrión y su propio resaltador.",
  "Switches between panels of related content. Arrow keys move between tabs and only the active tab is a tab stop, which is what the pattern requires. Tabs are for alternative views of the same thing. If the sections should be readable at once, or linkable separately, use headings or an `Accordion` instead. Arrow keys move focus and Enter or Space selects. Pass `activateOnFocus` to `TabsList` when the panels are cheap to render and you want selection to follow focus.":
    "Cambia entre paneles de contenido relacionado. Las flechas se mueven entre pestañas y solo la pestaña activa es una parada de tabulación, que es lo que exige el patrón.\n\nLas pestañas son para vistas alternativas de una misma cosa. Si las secciones deben poder leerse a la vez, o enlazarse por separado, usa encabezados o un `Accordion`.\n\nLas flechas mueven el foco y Enter o Espacio seleccionan. Pasa `activateOnFocus` a `TabsList` cuando los paneles son baratos de renderizar y quieres que la selección siga al foco.",
  "The default value. Use when the component is not controlled. When the value is `null`, no Tab will be active.":
    "El valor por defecto. Úsalo cuando el componente no es controlado. Cuando el valor es `null`, ninguna pestaña está activa.",
  "The value of the currently active `Tab`. Use when the component is controlled. When the value is `null`, no Tab will be active.":
    "El valor de la `Tab` activa en este momento. Úsalo cuando el componente es controlado. Cuando el valor es `null`, ninguna pestaña está activa.",
  "Callback invoked when new value is being set. The event `reason` is `'none'` for user-initiated changes, such as a click or keyboard navigation; `'initial'` for the first automatic selection or fallback in uncontrolled roots when `defaultValue` is omitted or `undefined`, including when the implicit initial value is disabled or missing; `'disabled'` for automatic fallback when the selected tab becomes disabled in uncontrolled roots; or `'missing'` for automatic fallback when the selected tab is removed, or when an explicit `defaultValue` never matches a mounted tab in uncontrolled roots. For automatic changes, the selected value can be `null` when no enabled Tab is available as a fallback. Automatic changes cannot be canceled; calling `eventDetails.cancel()` for `'initial'`, `'disabled'`, or `'missing'` has no effect.":
    "Callback que se invoca cuando se va a fijar un valor nuevo.\n\nEl `reason` del evento es `'none'` para los cambios que inicia el usuario, como un clic o la navegación con teclado; `'initial'` para la primera selección automática o el reemplazo en raíces no controladas cuando `defaultValue` se omite o es `undefined`, también cuando el valor inicial implícito está deshabilitado o falta; `'disabled'` para el reemplazo automático cuando la pestaña seleccionada pasa a estar deshabilitada en raíces no controladas; o `'missing'` para el reemplazo automático cuando la pestaña seleccionada se quita, o cuando un `defaultValue` explícito nunca coincide con una pestaña montada en raíces no controladas.\n\nEn los cambios automáticos, el valor seleccionado puede ser `null` cuando no hay ninguna pestaña habilitada que sirva de reemplazo.\n\nLos cambios automáticos no se pueden cancelar; llamar a `eventDetails.cancel()` para `'initial'`, `'disabled'` o `'missing'` no tiene efecto.",
  "The component orientation (layout flow direction).":
    "La orientación del componente (la dirección del flujo del layout).",
  "Whether to automatically change the active tab on arrow key focus. Otherwise, tabs will be activated using <kbd>Enter</kbd> or <kbd>Space</kbd> key press.":
    "Si la pestaña activa cambia automáticamente cuando recibe el foco con las flechas. Si no, las pestañas se activan al pulsar <kbd>Enter</kbd> o <kbd>Space</kbd>.",
  "The value of the TabPanel. It will be shown when the Tab with the corresponding value is active.":
    "El valor del TabPanel. Se muestra cuando la pestaña con el valor correspondiente está activa.",
  "Whether to keep the HTML element in the DOM while the panel is hidden.":
    "Si el elemento HTML se mantiene en el DOM mientras el panel está oculto.",
  "Whether the Tab is disabled. If a first Tab on a `<Tabs.List>` is disabled, it won't initially be selected. Instead, the next enabled Tab will be selected. However, it does not work like this during server-side rendering, as it is not known during pre-rendering which Tabs are disabled. To work around it, ensure that `defaultValue` or `value` on `<Tabs.Root>` is set to an enabled Tab's value.":
    "Si la pestaña está deshabilitada.\n\nSi la primera pestaña de un `<Tabs.List>` está deshabilitada, no queda seleccionada al inicio; en su lugar se selecciona la siguiente pestaña habilitada. Sin embargo, no funciona así durante el render en el servidor, porque en el prerender no se sabe qué pestañas están deshabilitadas. Para evitarlo, asegúrate de que `defaultValue` o `value` en `<Tabs.Root>` tenga el valor de una pestaña habilitada.",
  "The value of the Tab.": "El valor de la pestaña.",
  "Multi-line text input. A native `<textarea>`, rendered through Base UI's field control so that a surrounding `Field` names it, describes it and marks it invalid the way it does an `Input`. A bare `<textarea>` inside a `Field` gets none of that: the label is not associated and `aria-invalid` is never set. Standalone it behaves as the native element and still needs a label of your own.":
    "Campo de texto de varias líneas. Un `<textarea>` nativo, renderizado a través del control de campo de Base UI para que el `Field` que lo rodea lo nombre, lo describa y lo marque como inválido igual que a un `Input`. Un `<textarea>` a secas dentro de un `Field` no recibe nada de eso: la etiqueta no queda asociada y `aria-invalid` nunca se pone.\n\nPor separado se comporta como el elemento nativo y sigue necesitando una etiqueta tuya.",
  "Type size and minimum box. A textarea has no fixed height to align with, so `size` matches the single-line controls it sits above rather than a row.":
    "Tamaño de letra y caja mínima. Un textarea no tiene una altura fija con la que alinearse, así que `size` coincide con los controles de una línea sobre los que va, y no con una fila.",
  "Grows with its content instead of scrolling inside a fixed box. Done with CSS `field-sizing`, so there is no measuring, no ref and no layout thrash on every keystroke. It is a 2026 baseline feature: where it is missing the textarea simply stays fixed-height and `rows` applies as usual — worth knowing, because where it *is* supported `rows` is ignored.":
    "Crece con su contenido en vez de desplazarse dentro de una caja fija.\n\nSe hace con `field-sizing` de CSS, así que no hay mediciones, ni ref, ni recálculos de layout con cada tecla. Es una función de la línea base de 2026: donde falta, el textarea simplemente conserva su altura fija y `rows` se aplica como siempre; vale la pena saberlo, porque donde *sí* está soportada, `rows` se ignora.",
  "What happened to a record, in order: created, paid, refunded. An ordered list, so the sequence is in the markup and not only in the line that joins the markers. Each `TimelineItem` draws its own marker and the line down to the next one; put a `TimelineTitle`, a `TimelineDescription` and a `TimelineTime` inside it. Newest first or oldest first is yours to decide — the list keeps the order you give it.":
    "Lo que le pasó a un registro, en orden: creado, pagado, reembolsado. Una lista ordenada, así que la secuencia está en el marcado y no solo en la línea que une los marcadores.\n\nCada `TimelineItem` dibuja su propio marcador y la línea que baja hasta el siguiente; pon dentro un `TimelineTitle`, un `TimelineDescription` y un `TimelineTime`. Del más nuevo al más antiguo o al revés lo decides tú: la lista conserva el orden que le das.",
  "The detail under the title: who, how much, why.":
    "El detalle bajo el título: quién, cuánto, por qué.",
  "One event. The marker and the line to the next item are drawn for you and hidden from assistive technology; the last item draws no line.":
    "Un evento. El marcador y la línea hasta el siguiente elemento se dibujan por ti y están ocultos para las tecnologías de asistencia; el último elemento no dibuja línea.",
  "What kind of event this is. Colour only: the title still has to say it.":
    "Qué tipo de evento es. Solo color: el título tiene que decirlo igual.",
  "A glyph for the marker, drawn in a circle of the tone's colour. Without one the marker is a dot. Decorative: it is hidden from assistive technology.":
    "Un glifo para el marcador, dibujado en un círculo del color del tono. Sin él, el marcador es un punto. Decorativo: está oculto para las tecnologías de asistencia.",
  "When it happened. A `<time>`: pass `dateTime` in a machine-readable form and write the text the way your application formats dates.":
    "Cuándo ocurrió. Un `<time>`: pasa `dateTime` en un formato legible por máquinas y escribe el texto como tu aplicación da formato a las fechas.",
  "What happened, in a few words.": "Qué ocurrió, en pocas palabras.",
  "Announces something that already happened, without interrupting the user. Mount `<ToastProvider>` once, near the root of your app, and call `useToast()` from anywhere below it. Toasts are announced politely by a live region, so they reach a screen reader without stealing focus. Never put a required action only in a toast: it disappears, and it cannot be reached by keyboard while it is up. The dismiss button stays out of the accessibility tree until the stack is hovered or focused — Base UI's choice, so a screen reader is not read a close control for every toast that passes by.":
    "Anuncia algo que ya ocurrió, sin interrumpir al usuario.\n\nMonta `<ToastProvider>` una vez, cerca de la raíz de tu app, y llama a `useToast()` desde cualquier punto por debajo. Una región viva anuncia los toasts con cortesía, así que llegan a un lector de pantalla sin robar el foco.\n\nNunca pongas una acción obligatoria solo en un toast: desaparece, y no se puede alcanzar con el teclado mientras está visible.\n\nEl botón de descartar queda fuera del árbol de accesibilidad hasta que la pila recibe el puntero o el foco: es una decisión de Base UI, para que a un lector de pantalla no se le lea un control de cierre por cada toast que pasa.",
  "The default amount of time (in ms) before a toast is auto dismissed. A value of `0` will prevent the toast from being dismissed automatically.":
    "El tiempo por defecto (en ms) antes de que un toast se descarte solo. Un valor de `0` impide que el toast se descarte automáticamente.",
  "The maximum number of toasts that can be displayed at once. When the limit is exceeded, the oldest toasts are marked as `limited` (via the `data-limited` attribute) rather than removed, so they can be hidden or animated out.":
    "El número máximo de toasts que se pueden mostrar a la vez. Cuando se supera el límite, los toasts más antiguos se marcan como `limited` (con el atributo `data-limited`) en vez de quitarse, para que se puedan ocultar o animar al salir.",
  "A global manager for toasts to use outside of a React component.":
    "Un gestor global de toasts para usar fuera de un componente de React.",
  "`false` leaves the stack to the caller, who renders `ToastViewport` and the toasts.":
    "`false` deja la pila a quien llama, que renderiza `ToastViewport` y los toasts.",
  "A button that acts on the toast's subject. Never the only way to do that.":
    "Un botón que actúa sobre aquello de lo que trata el toast. Nunca la única forma de hacerlo.",
  'Dismisses the toast. Goes inside `ToastContent`, per Base UI\'s anatomy — a Close placed as a sibling of Content never renders. Shows "×" and is named "Close" unless told otherwise; `render` swaps the button for a product\'s own.':
    'Descarta el toast. Va dentro de `ToastContent`, según la anatomía de Base UI: un Close puesto como hermano de Content nunca se renderiza. Muestra "×" y se llama "Close" salvo que se indique otra cosa; `render` cambia el botón por el propio de un producto.',
  "Not decorative: Base UI needs it to wire the title and description into the toast's accessible name and description. `ToastClose` goes inside it.":
    "No es decorativo: Base UI lo necesita para conectar el título y la descripción con el nombre y la descripción accesibles del toast. `ToastClose` va dentro de él.",
  "Renders the toast's `description` unless given children of its own.":
    "Renderiza la `description` del toast salvo que reciba hijos propios.",
  "One toast. Takes the `toast` object from `useToast().toasts`.":
    "Un toast. Recibe el objeto `toast` de `useToast().toasts`.",
  "Direction(s) in which the toast can be swiped to dismiss.":
    "Dirección o direcciones en las que se puede deslizar el toast para descartarlo.",
  "The toast to render.": "El toast que se renderiza.",
  "Renders the toast's `title` unless given children of its own.":
    "Renderiza el `title` del toast salvo que reciba hijos propios.",
  "The region the stack lives in, pinned to the bottom end of the window. It is the live region that announces each toast, and F6 moves focus into it.":
    "La región en la que vive la pila, fijada al extremo inferior final de la ventana. Es la región viva que anuncia cada toast, y F6 lleva el foco a ella.",
  "Props for the portal the viewport renders into; `container` places it elsewhere.":
    "Props del portal en el que se renderiza el viewport; `container` lo ubica en otro lugar.",
  "Makes a toast manager outside React. Pass it to `ToastProvider` as `toastManager`; its `add`, `close`, `update` and `promise` then work from anywhere, a store included. Unlike Base UI's own, it keeps what is raised while no provider listens — before the provider's first effect has run, which is when start-up errors happen — and hands it to the first one that does. Base UI's manager only relays to the providers subscribed at that moment, so those toasts were lost. A `promise` raised that early resolves to the promise it was given, not to the provider's handled copy.":
    "Crea un gestor de toasts fuera de React. Pásalo a `ToastProvider` como `toastManager`; sus `add`, `close`, `update` y `promise` funcionan entonces desde cualquier parte, incluido un store.\n\nA diferencia del de Base UI, conserva lo que se emite mientras ningún provider escucha (antes de que corra el primer efecto del provider, que es cuando ocurren los errores de arranque) y se lo entrega al primero que lo haga. El gestor de Base UI solo retransmite a los providers suscritos en ese momento, así que esos toasts se perdían. Un `promise` emitido tan temprano se resuelve con la promesa que recibió, no con la copia manejada por el provider.",
  "Queue handle: `add`, `close`, `update` and `promise`, plus the current `toasts`. Only valid below a `ToastProvider`.":
    "Handle de la cola: `add`, `close`, `update` y `promise`, además de los `toasts` actuales. Solo es válido por debajo de un `ToastProvider`.",
  "A button that stays pressed. Base UI exposes the state as `aria-pressed`, which is what separates it from a `Checkbox`: this is an action you keep switched on, not a value you submit with a form. It has no visible label of its own when it holds only an icon — give it an `aria-label` or the control is nameless.":
    "Un botón que se queda presionado. Base UI expone el estado como `aria-pressed`, que es lo que lo separa de un `Checkbox`: es una acción que dejas encendida, no un valor que envías con un formulario.\n\nNo tiene etiqueta visible propia cuando solo contiene un icono: dale un `aria-label` o el control queda sin nombre.",
  "A square of the control height, one `--ui-control-height-*` property per step: the same steps as `Button`, so a toggle sits in a toolbar row without a height override.":
    "Un cuadrado de la altura de control, una propiedad `--ui-control-height-*` por paso: los mismos pasos que `Button`, para que un toggle vaya en la fila de una barra de herramientas sin cambiarle la altura.",
  "Whether the toggle button is currently pressed. This is the controlled counterpart of `defaultPressed`.":
    "Si el botón está presionado en este momento. Es la contraparte controlada de `defaultPressed`.",
  "Whether the toggle button is currently pressed. This is the uncontrolled counterpart of `pressed`.":
    "Si el botón está presionado en este momento. Es la contraparte no controlada de `pressed`.",
  "Callback fired when the pressed state is changed.":
    "Callback que se dispara cuando cambia el estado presionado.",
  "A unique string that identifies the toggle when used inside a toggle group.":
    "Un texto único que identifica al toggle cuando se usa dentro de un grupo de toggles.",
  "A set of related `Toggle`s sharing one value. Arrow keys move between them and only the active one is a tab stop, so the whole group costs a single tab. Single-choice by default — pass `multiple` for the cases where several can be on at once, such as text formatting. The value is always an array either way. Name the group with `aria-label`: the toggles inside describe themselves, not the set.":
    "Un conjunto de `Toggle`s relacionados que comparten un valor. Las flechas se mueven entre ellos y solo el activo es una parada de tabulación, así que todo el grupo cuesta un solo Tab.\n\nDe elección única por defecto; pasa `multiple` para los casos en que varios pueden estar encendidos a la vez, como el formato de texto. En ambos casos el valor es siempre un arreglo.\n\nNombra el grupo con `aria-label`: los toggles que contiene se describen a sí mismos, no al conjunto.",
  "The pressed state of the toggle group represented by an array of the values of all pressed toggle buttons. This is the controlled counterpart of `defaultValue`.":
    "El estado presionado del grupo, representado por un arreglo con los valores de todos los botones presionados. Es la contraparte controlada de `defaultValue`.",
  "The pressed state of the toggle group represented by an array of the values of all pressed toggle buttons. This is the uncontrolled counterpart of `value`.":
    "El estado presionado del grupo, representado por un arreglo con los valores de todos los botones presionados. Es la contraparte no controlada de `value`.",
  "Callback fired when the pressed states of the toggle group changes.":
    "Callback que se dispara cuando cambian los estados presionados del grupo.",
  "Whether the toggle group should ignore user interaction.":
    "Si el grupo de toggles debe ignorar la interacción del usuario.",
  "When `false` only one item in the group can be pressed. If any item in the group becomes pressed, the others will become unpressed. When `true` multiple items can be pressed.":
    "Cuando es `false`, solo un elemento del grupo puede estar presionado: si alguno pasa a estarlo, los demás dejan de estarlo. Cuando es `true`, varios elementos pueden estar presionados.",
  "A row of controls that behaves as one tab stop: arrow keys move between the items and focus wraps at the ends. Ten buttons in a toolbar cost one tab, not ten. Give it an `aria-label` — the controls inside name themselves, the set does not. Use `ToolbarButton` for its items rather than a bare `Button`: that is what enrolls them in the roving focus. Composing one through `render` is supported and the composed component keeps its own appearance — the toolbar contributes only the behaviour, so a `danger` button stays red instead of inheriting the toolbar's text color.":
    "Una fila de controles que se comporta como una sola parada de tabulación: las flechas se mueven entre los elementos y el foco da la vuelta en los extremos. Diez botones en una barra de herramientas cuestan un Tab, no diez.\n\nDale un `aria-label`: los controles que contiene se nombran solos, el conjunto no.\n\nUsa `ToolbarButton` para sus elementos y no un `Button` a secas: eso es lo que los incluye en el foco itinerante. Componer uno con `render` está soportado y el componente compuesto conserva su aspecto: la barra aporta solo el comportamiento, así que un botón `danger` sigue rojo en vez de heredar el color de texto de la barra.",
  "If `true`, using keyboard navigation will wrap focus to the other end of the toolbar once the end is reached.":
    "Si es `true`, la navegación con teclado lleva el foco al otro extremo de la barra de herramientas al llegar al final.",
  "The orientation of the toolbar.":
    "La orientación de la barra de herramientas.",
  "When `true` the item is disabled.":
    "Cuando es `true`, el elemento está deshabilitado.",
  "When `true` the item remains focusable when disabled.":
    "Cuando es `true`, el elemento sigue pudiendo recibir el foco aunque esté deshabilitado.",
  "Groups related controls so a screen reader hears where one set ends.":
    "Agrupa controles relacionados para que un lector de pantalla oiga dónde termina un conjunto.",
  "When `true` all toolbar items in the group are disabled.":
    "Cuando es `true`, todos los elementos de la barra que están en el grupo quedan deshabilitados.",
  "The orientation of the separator. Defaults to the opposite of the toolbar's orientation, so a horizontal toolbar renders vertical separators.":
    "La orientación del separador. Por defecto es la contraria a la de la barra de herramientas, así que una barra horizontal renderiza separadores verticales.",
  "A short hint shown on hover or focus. Tooltips are supplementary by definition — a control must still make sense without one, because they never appear on touch. Never put interactive content inside: there is no way to reach it with a keyboard. Use a `Popover` for that.":
    "Una pista breve que se muestra al pasar el puntero o al recibir el foco. Los tooltips son complementarios por definición: un control tiene que seguir entendiéndose sin uno, porque nunca aparecen en pantallas táctiles.\n\nNunca pongas contenido interactivo dentro: no hay forma de alcanzarlo con el teclado. Usa un `Popover` para eso.",
  "Whether the tooltip is initially open. To render a controlled tooltip, use the `open` prop instead.":
    "Si el tooltip está abierto al inicio.\n\nPara un tooltip controlado, usa la prop `open`.",
  "Whether the tooltip is currently open.":
    "Si el tooltip está abierto en este momento.",
  "Event handler called when the tooltip is opened or closed.":
    "Manejador que se llama cuando el tooltip se abre o se cierra.",
  "Event handler called after any animations complete when the tooltip is opened or closed.":
    "Manejador que se llama cuando terminan las animaciones al abrir o cerrar el tooltip.",
  "Whether the tooltip contents can be hovered without closing the tooltip.":
    "Si se puede pasar el puntero sobre el contenido del tooltip sin que se cierre.",
  "Determines which axis the tooltip should track the cursor on.":
    "Determina en qué eje el tooltip sigue al cursor.",
  "A ref to imperative actions. - `unmount`: Ends the closing phase of the tooltip after an externally controlled closing animation finishes. Call `preventUnmountOnClose()` in `onOpenChange` first, otherwise the tooltip completes closing on its own. Whether it leaves the DOM is decided by `keepMounted` on the portal. - `close`: Closes the tooltip imperatively when called.":
    "Una ref a acciones imperativas.\n\n- `unmount`: termina la fase de cierre del tooltip cuando acaba una animación de cierre controlada desde fuera. Llama primero a `preventUnmountOnClose()` en `onOpenChange`; si no, el tooltip termina de cerrarse por su cuenta. Que salga o no del DOM lo decide `keepMounted` en el portal.\n- `close`: cierra el tooltip de forma imperativa al llamarla.",
  "Whether the tooltip is disabled.": "Si el tooltip está deshabilitado.",
  "A handle to associate the tooltip with a trigger. If specified, allows external triggers to control the tooltip's open state. Can be created with the Tooltip.createHandle() method.":
    "Un handle para asociar el tooltip con un disparador. Si se indica, permite que disparadores externos controlen si el tooltip está abierto. Se crea con el método Tooltip.createHandle().",
  "The content of the tooltip. This can be a regular React node or a render function that receives the `payload` of the active trigger.":
    "El contenido del tooltip. Puede ser un nodo de React normal o una función de render que recibe el `payload` del disparador activo.",
  "ID of the trigger that the tooltip is associated with. This is useful in conjunction with the `open` prop to create a controlled tooltip. There's no need to specify this prop when the tooltip is uncontrolled (that is, when the `open` prop is not set).":
    "ID del disparador con el que está asociado el tooltip. Es útil junto con la prop `open` para crear un tooltip controlado. No hace falta indicarla cuando el tooltip no es controlado (es decir, cuando la prop `open` no está definida).",
  "ID of the trigger that the tooltip is associated with. This is useful in conjunction with the `defaultOpen` prop to create an initially open tooltip.":
    "ID del disparador con el que está asociado el tooltip. Es útil junto con la prop `defaultOpen` para crear un tooltip abierto al inicio.",
  "Optional. Wrap a subtree so that once one tooltip has opened, its neighbours skip the delay — the behaviour you expect from a toolbar.":
    "Opcional. Envuelve un subárbol para que, una vez abierto un tooltip, sus vecinos se salten la espera: el comportamiento que esperas de una barra de herramientas.",
  "How long to wait before opening the tooltip on hover. Specified in milliseconds.":
    "Cuánto esperar antes de abrir el tooltip al pasar el puntero. Se indica en milisegundos.",
  "How long to wait before closing a tooltip. Specified in milliseconds.":
    "Cuánto esperar antes de cerrar un tooltip. Se indica en milisegundos.",
  "Another tooltip will open instantly if the previous tooltip is closed within this timeout. Specified in milliseconds.":
    "Otro tooltip se abre al instante si el anterior se cerró dentro de este plazo. Se indica en milisegundos.",
  "Bundles the portal and positioner so consumers only write the text.":
    "Agrupa el portal y el posicionador para que quien lo usa escriba solo el texto.",
  'Which side of the trigger the tooltip opens on. Defaults to `"top"`; `"inline-end"` suits a rail of icons, where a tooltip above would cover the item before it.':
    'De qué lado del disparador se abre el tooltip. Por defecto, `"top"`; `"inline-end"` va bien con un riel de iconos, donde un tooltip arriba taparía el elemento anterior.',
  "Gap between the trigger and the tooltip, in pixels. Defaults to `6`.":
    "Separación entre el disparador y el tooltip, en píxeles. Por defecto, `6`.",
  "Any other prop of the positioner — `collisionPadding`, `collisionAvoidance`, `alignOffset`, a different `anchor`. `className` is merged with the kit's `z-50`, so a product whose own layers sit higher can lift the tooltip above them.":
    "Cualquier otra prop del posicionador: `collisionPadding`, `collisionAvoidance`, `alignOffset`, otro `anchor`. `className` se combina con el `z-50` del kit, así que un producto cuyas capas propias están más arriba puede subir el tooltip por encima de ellas.",
  "A handle to associate the trigger with a tooltip.":
    "Un handle para asociar el disparador con un tooltip.",
  "A payload to pass to the tooltip when it is opened.":
    "Un payload que se pasa al tooltip cuando se abre.",
  "Whether the tooltip should close when this trigger is clicked.":
    "Si el tooltip se cierra al hacer clic en este disparador.",
  "How long to wait before closing the tooltip. Specified in milliseconds.":
    "Cuánto esperar antes de cerrar el tooltip. Se indica en milisegundos.",
  "If `true`, the tooltip will not open when interacting with this trigger. Note that this doesn't apply the `disabled` attribute to the trigger element. If you want to disable the trigger element itself, you can pass the `disabled` prop to the trigger element via the `render` prop.":
    "Si es `true`, el tooltip no se abre al interactuar con este disparador. Ten en cuenta que esto no aplica el atributo `disabled` al elemento disparador. Si quieres deshabilitar el propio elemento disparador, pásale la prop `disabled` mediante la prop `render`.",
  "Joins conditional class names and resolves conflicting Tailwind utilities, so a consumer's `className` always beats the component's own defaults instead of depending on stylesheet order.":
    "Une nombres de clase condicionales y resuelve las utilidades de Tailwind en conflicto, para que el `className` de quien lo usa gane siempre a los valores por defecto del componente en vez de depender del orden de las hojas de estilo.",
  "Choose files by dropping them or from the system's picker, and see what was chosen. Underneath it is a native file input, so the keyboard, the screen reader and a plain form post all work as they do for one: the input holds exactly the files listed, dropped ones included, and submits them under `name`. The files are yours to upload: the component collects them, refuses what `accept`, `maxSize` and `multiple` rule out, and reports both. Uncontrolled by default; pass `value` with `onValueChange` to own the list. The prompt names the field. Give it `aria-labelledby` when a heading or a label outside it already does.":
    "Elige archivos soltándolos o desde el selector del sistema, y mira lo que se eligió. Por debajo es un campo de archivo nativo, así que el teclado, el lector de pantalla y el envío normal de un formulario funcionan como con uno: el campo contiene exactamente los archivos listados, incluidos los soltados, y los envía bajo `name`.\n\nSubir los archivos te toca a ti: el componente los reúne, rechaza lo que `accept`, `maxSize` y `multiple` descartan, e informa de ambas cosas. No controlado por defecto; pasa `value` con `onValueChange` para ser dueño de la lista.\n\nEl texto de la zona da nombre al campo. Dale `aria-labelledby` cuando un encabezado o una etiqueta de fuera ya lo hace.",
  "The chosen files. Use when controlled, with `onValueChange`.":
    "Los archivos elegidos. Úsalo cuando es controlado, con `onValueChange`.",
  "The files chosen at first. Use when uncontrolled.":
    "Los archivos elegidos al inicio. Úsalo cuando es no controlado.",
  "Called with the whole list whenever a file is added or removed.":
    "Se llama con la lista completa cada vez que se agrega o se quita un archivo.",
  "Which files are taken, as the native attribute writes it: extensions (`.pdf`), MIME types (`image/png`) or a family (`image/*`), separated by commas. The picker filters by it; a drop does not, so a dropped file that does not match is refused.":
    "Qué archivos se aceptan, escrito como el atributo nativo: extensiones (`.pdf`), tipos MIME (`image/png`) o una familia (`image/*`), separados por comas. El selector filtra por él; al soltar no, así que un archivo soltado que no coincide se rechaza.",
  "Takes more than one file: each choice adds to the list instead of replacing it.":
    "Acepta más de un archivo: cada elección se suma a la lista en vez de reemplazarla.",
  "The largest file taken, in bytes. A larger one is refused.":
    "El archivo más grande que se acepta, en bytes. Uno mayor se rechaza.",
  'Called with the files that were refused and why: `"type"` for one `accept` does not list, `"size"` for one over `maxSize`, `"count"` for a second file where `multiple` is off. Say it to the user: the component refuses, it does not explain.':
    'Se llama con los archivos rechazados y el motivo: `"type"` para uno que `accept` no lista, `"size"` para uno que supera `maxSize`, `"count"` para un segundo archivo cuando `multiple` está apagado. Díselo a la persona: el componente rechaza, no explica.',
  "Marks the field as invalid: the boundary turns to the danger colour.":
    "Marca el campo como inválido: el borde pasa al color de peligro.",
  'The prompt inside the drop zone. Defaults to `"Drop files here, or click to browse"`.':
    'El texto dentro de la zona para soltar. Por defecto, `"Drop files here, or click to browse"`.',
  "A line under the prompt for what is accepted: types, size, how many.":
    "Una línea bajo el texto para decir qué se acepta: tipos, tamaño, cuántos.",
  'Accessible name of the list of chosen files. Defaults to `"Selected files"`.':
    'Nombre accesible de la lista de archivos elegidos. Por defecto, `"Selected files"`.',
  "Accessible name of a file's remove button. Defaults to `Remove <name>`.":
    "Nombre accesible del botón de quitar de un archivo. Por defecto, `Remove <name>`.",
  "Styles the root, which stacks the drop zone and the list.":
    "Da estilo a la raíz, que apila la zona para soltar y la lista.",
  'Where someone is in a process with a known number of steps: a checkout, an onboarding, an import. An ordered list, so a screen reader announces "step 2 of 4" from the markup, and the step in progress carries `aria-current="step"`. It shows progress and does not navigate: which step is `current` is yours to say. Put a link in the title of a step the reader may go back to. Name it with `aria-label`, so the list says which process it belongs to.':
    'En qué punto está alguien de un proceso con un número conocido de pasos: una compra, una bienvenida, una importación. Es una lista ordenada, así que un lector de pantalla anuncia «paso 2 de 4» a partir del marcado, y el paso en curso lleva `aria-current="step"`.\n\nMuestra el avance y no navega: cuál es el paso `current` lo dices tú. Pon un enlace en el título de un paso al que se pueda volver.\n\nDale nombre con `aria-label`, para que la lista diga a qué proceso pertenece.',
  "What happens in the step, when its title is not enough.":
    "Qué ocurre en el paso, cuando su título no alcanza.",
  "One step. Its number, or the check once it is complete, and the line to the next step are drawn for you and hidden from assistive technology: the list already counts.":
    "Un paso. Su número, o el visto una vez completado, y la línea hasta el paso siguiente se dibujan por ti y quedan ocultos para la tecnología de asistencia: la lista ya cuenta.",
  "What the step is called, in a word or two.":
    "Cómo se llama el paso, en una o dos palabras.",
  "`horizontal` lays the steps in a row, each as wide as the next; `vertical` stacks them, which is what fits a phone or a sidebar. Defaults to `horizontal`.":
    "`horizontal` pone los pasos en una fila, todos del mismo ancho; `vertical` los apila, que es lo que cabe en un teléfono o una barra lateral. Por defecto, `horizontal`.",
  "Where the step stands: `complete` draws a check, `current` is the one in progress and is announced as such, `upcoming` is still ahead. Defaults to `upcoming`.":
    "En qué estado está el paso: `complete` dibuja un visto, `current` es el que está en curso y se anuncia como tal, `upcoming` aún está por delante. Por defecto, `upcoming`.",
  'What a screen reader hears before the title of a completed step, since the check and the colour are for the eye. Defaults to `"Completed"`.':
    'Lo que oye un lector de pantalla antes del título de un paso completado, ya que el visto y el color son para la vista. Por defecto, `"Completed"`.',
  'A row of slides shown one stop at a time: screenshots, testimonials, a strip of cards. The scrolling is the browser\'s own — CSS scroll snap — so a swipe, a trackpad and a wheel work as they do everywhere, and the buttons, the dots and the arrow keys move the same scroll. Put the slides in a `CarouselViewport` and the controls wherever the design wants them: `CarouselPrevious`, `CarouselNext` and `CarouselDots` only have to be inside the `Carousel`. A slide fills the viewport by default; give `CarouselSlide` a narrower basis (`className="basis-1/3"`) to show several, and the stops follow. Name it with `aria-label`. It does not play on its own and does not loop, so there is nothing to pause and the buttons say when an end is reached.':
    'Una fila de diapositivas que se muestra de parada en parada: capturas, testimonios, una tira de tarjetas. El desplazamiento es el del propio navegador —scroll snap de CSS—, así que deslizar con el dedo, el trackpad y la rueda funcionan como en cualquier parte, y los botones, los puntos y las flechas del teclado mueven ese mismo desplazamiento.\n\nPon las diapositivas en un `CarouselViewport` y los controles donde el diseño los quiera: `CarouselPrevious`, `CarouselNext` y `CarouselDots` solo tienen que estar dentro del `Carousel`. Una diapositiva ocupa todo el visor por defecto; dale a `CarouselSlide` una base más angosta (`className="basis-1/3"`) para mostrar varias, y las paradas se ajustan.\n\nDale nombre con `aria-label`. No avanza solo ni da la vuelta, así que no hay nada que pausar y los botones dicen cuándo se llegó a un extremo.',
  'One button per stop: where the carousel is, and a way to jump. The current one is wider as well as coloured, and carries `aria-current`. Its name defaults to `"Slides"`: pass `aria-label` for another language.':
    'Un botón por parada: dónde está el carrusel, y una forma de saltar. El actual es más ancho además de tener color, y lleva `aria-current`. Su nombre por defecto es `"Slides"`: pasa `aria-label` para otro idioma.',
  'Moves forward one stop. At the last stop it is `aria-disabled` and does nothing, and it keeps the focus it has. Its name defaults to `"Next slide"`: pass `aria-label` for another language. Children replace the glyph.':
    'Avanza una parada. En la última queda `aria-disabled` y no hace nada, y conserva el foco que tiene. Su nombre por defecto es `"Next slide"`: pasa `aria-label` para otro idioma. Los hijos reemplazan el glifo.',
  'Moves back one stop. At the first stop it is `aria-disabled` and does nothing, and it keeps the focus it has. Its name defaults to `"Previous slide"`: pass `aria-label` for another language. Children replace the glyph.':
    'Retrocede una parada. En la primera queda `aria-disabled` y no hace nada, y conserva el foco que tiene. Su nombre por defecto es `"Previous slide"`: pasa `aria-label` para otro idioma. Los hijos reemplazan el glifo.',
  'One slide: a group named by its position, "2 of 5", unless you give it an `aria-label` of its own. As wide as the viewport by default.':
    "Una diapositiva: un grupo que se nombra por su posición, «2 of 5», salvo que le des un `aria-label` propio. Por defecto, tan ancha como el visor.",
  "The element that scrolls. Its direct children are the slides — written out or mapped from a list, not wrapped in a component of yours — because it counts them to name each one. It takes the focus, so the arrow keys, Home and End move it; its scrollbar is hidden, since the buttons and the dots say where it is. Moves are animated unless the reader asked for reduced motion.":
    "El elemento que se desplaza. Sus hijos directos son las diapositivas —escritas una a una o generadas desde una lista, no envueltas en un componente tuyo—, porque las cuenta para nombrar cada una. Recibe el foco, así que las flechas, Inicio y Fin lo mueven; su barra de desplazamiento está oculta, ya que los botones y los puntos dicen dónde está.\n\nLos movimientos se animan salvo que la persona haya pedido movimiento reducido.",
  'What a slide is called, from its position and the total: a slide\'s accessible name, and what a screen reader hears after a move. Defaults to `"2 of 5"`.':
    'Cómo se llama una diapositiva, a partir de su posición y del total: el nombre accesible de la diapositiva, y lo que oye un lector de pantalla después de un movimiento. Por defecto, `"2 of 5"`.',
  "The stop shown at first, counted from zero. Defaults to `0`.":
    "La parada que se muestra al inicio, contada desde cero. Por defecto, `0`.",
  "Called with the new stop, counted from zero, whenever another one becomes the current: after a button, a key, a swipe or a scroll. A button or a key that jumps across several stops reports where it is going, once, and not the ones it passes.":
    "Se llama con la nueva parada, contada desde cero, cada vez que otra pasa a ser la actual: tras un botón, una tecla, un gesto o un desplazamiento. Un botón o una tecla que salta varias paradas informa a dónde va, una sola vez, y no las que cruza.",
  'Accessible name of one dot, from its position and the total. Defaults to `"Go to slide 2"`.':
    'Nombre accesible de un punto, a partir de su posición y del total. Por defecto, `"Go to slide 2"`.',
  "The behaviour of `Carousel`, with no markup: which stop the scrolling element rests on, how many there are, and the moves between them. The scrolling itself is the browser's — CSS scroll snap — so touch, trackpad and wheel work as they do anywhere; the hook follows the scroll and never fights it. Whether a move is animated is CSS too: `scroll-behavior` on the element you give `viewportRef` to. Use it directly to build a carousel of your own and keep the same behaviour.":
    "El comportamiento de `Carousel`, sin marcado: en qué parada descansa el elemento que se desplaza, cuántas hay y los movimientos entre ellas. El desplazamiento en sí es del navegador —scroll snap de CSS—, así que el tacto, el trackpad y la rueda funcionan como en cualquier parte; el hook sigue al desplazamiento y nunca pelea con él. Que un movimiento se anime también es CSS: `scroll-behavior` en el elemento al que le das `viewportRef`.\n\nÚsalo directamente para construir un carrusel propio y conservar el mismo comportamiento.",
  "Compares amounts across categories: revenue by month, tickets by team. Bars grow from zero, always, so their lengths can be compared; with two or more series, each category holds one bar per series, side by side. Drawn by the kit itself, with no charting library behind it. The colours are the five `--ui-chart-*` properties, and every value can be read without seeing them: the plot is one tab stop whose arrow keys read a category at a time, the same readout follows the pointer, and a table with every number sits in the page for a screen reader. It takes up to five series; a sixth throws, because a sixth colour would not be told apart from the first five.":
    "Compara cantidades entre categorías: ingresos por mes, tickets por equipo. Las barras crecen desde cero, siempre, para que sus largos se puedan comparar; con dos o más series, cada categoría tiene una barra por serie, lado a lado.\n\nLo dibuja el propio kit, sin ninguna librería de gráficos detrás. Los colores son las cinco propiedades `--ui-chart-*`, y cada valor se puede leer sin verlos: el gráfico es una sola parada de tabulación cuyas flechas leen una categoría a la vez, la misma lectura sigue al puntero, y una tabla con todos los números está en la página para un lector de pantalla. Acepta hasta cinco series; una sexta lanza un error, porque un sexto color no se distinguiría de los cinco primeros.",
  "What the chart shows, in a few words: its accessible name, and the caption of the table a screen reader reads in its place.":
    "Qué muestra el gráfico, en pocas palabras: su nombre accesible, y el título de la tabla que un lector de pantalla lee en su lugar.",
  "What runs along the horizontal axis: months, plans, regions. One per value.":
    "Lo que va a lo largo del eje horizontal: meses, planes, regiones. Una por valor.",
  "What is plotted: up to five series, each with one value per category. One series needs no legend; with two or more, the legend names each beside its colour.":
    "Lo que se grafica: hasta cinco series, cada una con un valor por categoría. Una sola serie no necesita leyenda; con dos o más, la leyenda nombra cada una junto a su color.",
  "How tall the plot is, in pixels, without its legend and axis labels. Defaults to `220`.":
    "Qué alto tiene el gráfico, en píxeles, sin la leyenda ni las etiquetas de los ejes. Por defecto, `220`.",
  "Writes a value in the readout and in the table. Defaults to English digits with thousands separators (`4,200`): pass your own for a currency, a unit or a locale.":
    "Escribe un valor en la lectura y en la tabla. Por defecto, cifras en inglés con separador de miles (`4,200`): pasa la tuya para una moneda, una unidad o un idioma.",
  "Writes a value on the axis, where room is short. Defaults to compact English digits (`4.2K`).":
    "Escribe un valor en el eje, donde el espacio es corto. Por defecto, cifras compactas en inglés (`4.2K`).",
  "The most category labels printed under the plot: with more categories than this, every second or third one is labelled. Defaults to `12`.":
    "El máximo de etiquetas de categoría que se imprimen bajo el gráfico: con más categorías que esto, se etiqueta una de cada dos o tres. Por defecto, `12`.",
  'Accessible name of the control that reads the values one category at a time. Defaults to `"Inspect values"`.':
    'Nombre accesible del control que lee los valores una categoría a la vez. Por defecto, `"Inspect values"`.',
  'Heading of the first column in the table a screen reader reads: what the categories are. Defaults to `"Category"`.':
    'Encabezado de la primera columna de la tabla que lee un lector de pantalla: qué son las categorías. Por defecto, `"Category"`.',
  "How one whole splits into a few parts: plan mix, storage by kind, traffic by source. The ring gives the picture at a glance and the list beside it gives the numbers: every part is printed with its name, its value and its share, so nothing is read from colour or from the size of an arc alone. Up to five parts; a sixth throws. To compare parts that are close in size, or to show more of them, use a `BarChart`: lengths on one baseline compare more exactly than arcs.":
    "Cómo se reparte un todo en unas pocas partes: mezcla de planes, almacenamiento por tipo, tráfico por origen. El anillo da la imagen de un vistazo y la lista de al lado da los números: cada parte se imprime con su nombre, su valor y su porcentaje, así que nada se lee solo por el color ni por el tamaño de un arco.\n\nHasta cinco partes; una sexta lanza un error. Para comparar partes de tamaño parecido, o para mostrar más, usa un `BarChart`: los largos sobre una misma base se comparan con más exactitud que los arcos.",
  "What the whole is, in a few words: the chart's accessible name.":
    "Qué es el todo, en pocas palabras: el nombre accesible del gráfico.",
  'The parts of the whole: up to five, largest first reads best. Fold a long tail into one part called "Other".':
    "Las partes del todo: hasta cinco, y se lee mejor con la mayor primero. Junta una cola larga en una sola parte llamada «Otros».",
  "Writes a value in the list. Defaults to English digits with thousands separators: pass your own for a currency, a unit or a locale.":
    "Escribe un valor en la lista. Por defecto, cifras en inglés con separador de miles: pasa la tuya para una moneda, una unidad o un idioma.",
  "Writes a part's share of the whole, given from 0 to 1. Defaults to a whole percentage (`46%`).":
    "Escribe la proporción de una parte sobre el todo, que recibe de 0 a 1. Por defecto, un porcentaje entero (`46%`).",
  "What is printed in the hole: usually the total and what it counts.":
    "Lo que se imprime en el hueco: normalmente el total y qué cuenta.",
  "Shows how a number moved over time: sign-ups per week, response time per day. One line per series, up to five, on one value axis — two measures of different size are two charts, never two axes. Drawn by the kit itself, with no charting library behind it. The colours are the five `--ui-chart-*` properties, and every value can be read without seeing them: the plot is one tab stop whose arrow keys read a category at a time, the same readout follows the pointer, and a table with every number sits in the page for a screen reader. A `null` in the data breaks the line there.":
    "Muestra cómo se movió un número en el tiempo: registros por semana, tiempo de respuesta por día. Una línea por serie, hasta cinco, sobre un solo eje de valores: dos medidas de tamaño distinto son dos gráficos, nunca dos ejes.\n\nLo dibuja el propio kit, sin ninguna librería de gráficos detrás. Los colores son las cinco propiedades `--ui-chart-*`, y cada valor se puede leer sin verlos: el gráfico es una sola parada de tabulación cuyas flechas leen una categoría a la vez, la misma lectura sigue al puntero, y una tabla con todos los números está en la página para un lector de pantalla. Un `null` en los datos corta la línea ahí.",
  "Fills under each line with a wash of its colour, down to zero. For one series, or two that do not cross much: the washes add up where they overlap.":
    "Rellena bajo cada línea con un tinte de su color, hasta el cero. Para una serie, o dos que no se crucen mucho: los tintes se suman donde se superponen.",
  "Fits the value axis to the data instead of starting it at zero, which shows a small movement of a large number. A line can, since its slope is what is read; a bar cannot, and `area` should not, since both are read by their height.":
    "Ajusta el eje de valores a los datos en vez de partir de cero, lo que deja ver un movimiento pequeño de un número grande. Una línea puede, porque lo que se lee es su pendiente; una barra no, y `area` no debería, porque ambas se leen por su altura.",
  "The shape of a number over time, small enough to sit beside the number itself: in a `Stat`, a table cell, a list row. No axis, no values, no interaction — the line is quiet and only its last point, now, wears the brand. It is 96 by 32 pixels; size it with `className` (`h-6 w-20`). To let a reader read the values, use a `LineChart`.":
    "La forma de un número en el tiempo, lo bastante pequeña para ir junto al número mismo: en un `Stat`, una celda de tabla, una fila de lista. Sin eje, sin valores, sin interacción: la línea es discreta y solo su último punto, el de ahora, lleva la marca.\n\nMide 96 por 32 píxeles; dale tamaño con `className` (`h-6 w-20`). Para que se puedan leer los valores, usa un `LineChart`.",
  'What the line shows, with what a reader would take from it: "Revenue, last 12 weeks, rising". It is an image to a screen reader, and this is all it says.':
    "Qué muestra la línea, con lo que alguien sacaría de ella: «Ingresos, últimas 12 semanas, al alza». Para un lector de pantalla es una imagen, y esto es todo lo que dice.",
  "The values, oldest first. The line is fitted to them: it shows shape, not size.":
    "Los valores, del más antiguo al más reciente. La línea se ajusta a ellos: muestra forma, no tamaño.",
  "Fills under the line with a faint wash.":
    "Rellena bajo la línea con un tinte suave.",
  'The behaviour of a `Calendar` with no markup: which month is shown, which day holds the focus, what is picked, and what each key does. Use it to draw a calendar of your own — a year view, two months side by side — and keep the rest. Days are strings written `YYYY-MM-DD`, like the value of `<input type="date">`: no time and no zone, so a day is the same day for everyone and goes into a form as it is.':
    'El comportamiento de un `Calendar` sin marcado: qué mes se muestra, qué día tiene el foco, qué está elegido y qué hace cada tecla. Úsalo para dibujar un calendario propio —una vista de año, dos meses lado a lado— y conservar el resto. Los días son cadenas escritas `YYYY-MM-DD`, como el valor de `<input type="date">`: sin hora y sin zona, así que un día es el mismo día para todos y entra a un formulario tal cual.',
  'A month of days to pick one from, or a first and a last with `mode="range"`. A day is a string written `YYYY-MM-DD`, like the value of `<input type="date">`: it has no time and no zone, so it is the same day for everyone. `min`, `max` and `isDateDisabled` say which days are on offer; `locale` names the month and the weekdays, and `weekStartsOn` says where a week begins. The grid is one tab stop. Arrows move a day or a week, Home and End go to the ends of the week, Page Up and Page Down move a month, and a year with Shift; Enter or Space picks the day. Each day is read with its full name, and the month is announced when it changes. For a field that opens one, use `DatePicker`; to draw your own, the behaviour is `useCalendar`.':
    'Un mes de días para elegir uno, o un primero y un último con `mode="range"`. Un día es una cadena escrita `YYYY-MM-DD`, como el valor de `<input type="date">`: no tiene hora ni zona, así que es el mismo día para todos. `min`, `max` e `isDateDisabled` dicen qué días se ofrecen; `locale` nombra el mes y los días de la semana, y `weekStartsOn` dice dónde empieza la semana. La cuadrícula es una sola parada del tabulador. Las flechas mueven un día o una semana, Inicio y Fin van a los extremos de la semana, Re Pág y Av Pág mueven un mes, y un año con Mayús; Intro o Espacio eligen el día. Cada día se lee con su nombre completo, y el mes se anuncia cuando cambia. Para un campo que abra uno, usa `DatePicker`; para dibujar el tuyo, el comportamiento es `useCalendar`.',
  'Name of the button that shows the month before. Defaults to `"Previous month"`.':
    'Nombre del botón que muestra el mes anterior. Por defecto, `"Previous month"`.',
  'Name of the button that shows the month after. Defaults to `"Next month"`.':
    'Nombre del botón que muestra el mes siguiente. Por defecto, `"Next month"`.',
  '`"single"` picks one day; `"range"` picks a first and a last.':
    '`"single"` elige un día; `"range"` elige un primero y un último.',
  "The picked span when controlled, `null` for none. The picked day when controlled, `null` for none.":
    "El rango elegido cuando es controlado, `null` si no hay ninguno. El día elegido cuando es controlado, `null` si no hay ninguno.",
  "The span picked at first when uncontrolled. The day picked at first when uncontrolled.":
    "El rango elegido al comienzo cuando no es controlado. El día elegido al comienzo cuando no es controlado.",
  "Called once both ends are picked, earliest first whichever was picked first. The first of the two picks calls nothing. Called with the day that was just picked.":
    "Se llama cuando ambos extremos están elegidos, el más temprano primero sin importar cuál se eligió antes. La primera de las dos elecciones no llama a nada. Se llama con el día que se acaba de elegir.",
  "The month shown first, as any date in it. Defaults to the month of the value, and with no value to the current month.":
    "El mes que se muestra primero, como cualquier fecha dentro de él. Por defecto, el mes del valor, y sin valor, el mes actual.",
  "The earliest day that can be picked. The calendar does not move before its month.":
    "El primer día que se puede elegir. El calendario no retrocede más allá de su mes.",
  "The latest day that can be picked. The calendar does not move past its month.":
    "El último día que se puede elegir. El calendario no avanza más allá de su mes.",
  "Days that cannot be picked: weekends, holidays, days already taken. Such a day can still be reached with the keyboard, so a screen reader can say why it is not on offer. A range may span one; refuse it in `onValueChange` if yours may not.":
    "Días que no se pueden elegir: fines de semana, feriados, días ya tomados. A un día así se llega igual con el teclado, para que un lector de pantalla pueda decir por qué no se ofrece. Un rango puede abarcar uno; recházalo en `onValueChange` si el tuyo no puede.",
  "A BCP 47 language tag for the month, the weekdays and each day's name. Defaults to `\"en-US\"`, and not to the reader's own language, so that a server and a browser draw the same calendar.":
    'Una etiqueta de idioma BCP 47 para el mes, los días de la semana y el nombre de cada día. Por defecto, `"en-US"`, y no el idioma de quien lee, para que un servidor y un navegador dibujen el mismo calendario.',
  "The day a week starts on. Defaults to what `Intl.Locale` says for the `locale`, and to Monday in a browser that does not say. Set it when the calendar is rendered on a server, so both sides agree whatever the browser.":
    "El día en que empieza la semana. Por defecto, lo que `Intl.Locale` dice para el `locale`, y lunes en un navegador que no lo dice. Fíjalo cuando el calendario se renderiza en un servidor, para que ambos lados coincidan sea cual sea el navegador.",
  "The day marked as today. Defaults to the reader's own, read once the calendar is in a browser: a server does not know which day it is where the reader is. With no value and no `defaultMonth` it is also the month shown first, so give one of the three to a calendar rendered on a server.":
    "El día marcado como hoy. Por defecto, el de quien lee, leído una vez que el calendario está en un navegador: un servidor no sabe qué día es donde está quien lee. Sin valor y sin `defaultMonth` es también el mes que se muestra primero, así que dale uno de los tres a un calendario renderizado en un servidor.",
  'A field that opens a `Calendar` to pick one day, and closes once it is picked. The field is a `Button`, `outline` unless told otherwise, and takes its props. It shows the day in the locale\'s long form; what it holds, and what `name` sends with a form, is the same day written `YYYY-MM-DD`. Opening it puts the focus on the picked day, or on today; Escape closes it and changes nothing. Name it with `aria-labelledby`, pointing at its visible label: the picked day is added to the name, so the field is read as "Due date, March 14, 2026". With no label, the day or the placeholder is its name. For a span of days, put a `Calendar` with `mode="range"` in a `Popover`; for other markup, the behaviour is `useDatePicker`.':
    'Un campo que abre un `Calendar` para elegir un día, y se cierra en cuanto se elige. El campo es un `Button`, `outline` salvo que se diga otra cosa, y acepta sus props. Muestra el día en la forma larga del idioma; lo que guarda, y lo que `name` envía con un formulario, es el mismo día escrito `YYYY-MM-DD`. Al abrirlo el foco queda en el día elegido, o en hoy; Escape lo cierra y no cambia nada. Nómbralo con `aria-labelledby`, apuntando a su etiqueta visible: el día elegido se suma al nombre, así que el campo se lee como "Due date, March 14, 2026". Sin etiqueta, su nombre es el día o el texto de relleno. Para un rango de días, pon un `Calendar` con `mode="range"` en un `Popover`; para otro marcado, el comportamiento es `useDatePicker`.',
  'What the field shows while no day is picked. Defaults to `"Pick a date"`.':
    'Lo que muestra el campo mientras no hay un día elegido. Por defecto, `"Pick a date"`.',
  "Sends the picked day with a form under this name, written `YYYY-MM-DD`, and an empty string while there is none.":
    "Envía el día elegido con un formulario bajo este nombre, escrito `YYYY-MM-DD`, y una cadena vacía mientras no hay ninguno.",
  "Marks the field as holding a day that was refused.":
    "Marca el campo como portador de un día que fue rechazado.",
  'Name of the panel that holds the calendar. Defaults to `"Choose a date"`.':
    'Nombre del panel que contiene el calendario. Por defecto, `"Choose a date"`.',
  "The picked day when controlled, written `YYYY-MM-DD`; `null` for none.":
    "El día elegido cuando es controlado, escrito `YYYY-MM-DD`; `null` si no hay ninguno.",
  "The day picked at first when uncontrolled.":
    "El día elegido al comienzo cuando no es controlado.",
  "Called with the day that was just picked, written `YYYY-MM-DD`.":
    "Se llama con el día que se acaba de elegir, escrito `YYYY-MM-DD`.",
  "Whether the calendar is showing, when controlled.":
    "Si el calendario se está mostrando, cuando es controlado.",
  "Whether the calendar shows at first when uncontrolled. Defaults to `false`.":
    "Si el calendario se muestra al comienzo cuando no es controlado. Por defecto, `false`.",
  "Called when the calendar opens or closes.":
    "Se llama cuando el calendario se abre o se cierra.",
  'A BCP 47 language tag for the day as the field writes it, and for the calendar. Defaults to `"en-US"`, so that a server and a browser write the same.':
    'Una etiqueta de idioma BCP 47 para el día tal como lo escribe el campo, y para el calendario. Por defecto, `"en-US"`, para que un servidor y un navegador escriban lo mismo.',
  "Writes the picked day your own way, from its `YYYY-MM-DD`. Defaults to the locale's long form: `March 14, 2026`.":
    "Escribe el día elegido a tu manera, a partir de su `YYYY-MM-DD`. Por defecto, la forma larga del idioma: `March 14, 2026`.",
  "The behaviour of a `DatePicker` with no markup: the day that is picked, how it is written, and a calendar that closes once a day is chosen. Use it to put a `Calendar` behind a trigger of your own.":
    "El comportamiento de un `DatePicker` sin marcado: el día que está elegido, cómo se escribe, y un calendario que se cierra en cuanto se elige un día. Úsalo para poner un `Calendar` detrás de un disparador propio.",
};
