/**
 * The Spanish of every sentence the site lists: page titles and summaries, example
 * titles and descriptions. Keyed by the sentence as it is written in English —
 * `content.ts`, `examples/manifest.ts` and the first sentence of each component's JSDoc —
 * so the lists stay written once.
 *
 * `Site/Consistency` reads those lists and fails on a sentence with no entry here, and
 * on an entry here that no list uses any more. Names of components, props and code stay
 * as they are.
 */
export const TEXT_ES: Readonly<Record<string, string>> = {
  /* The site */
  "Accessible React components on Base UI and Tailwind CSS v4.":
    "Componentes React accesibles sobre Base UI y Tailwind CSS v4.",

  /* Guides */
  "Getting started": "Primeros pasos",
  "Install the package, set up the styles and render a first component.":
    "Instala el paquete, configura los estilos y dibuja tu primer componente.",
  Theming: "Temas",
  "Three brands and two colour schemes, on the document or on any subtree.":
    "Tres marcas y dos esquemas de color, en el documento o en cualquier subárbol.",
  Customization: "Personalización",
  "Restate the --ui-* properties and watch every component follow.":
    "Redefine las propiedades --ui-* y mira cómo las sigue cada componente.",
  "Tokens and contrast": "Tokens y contraste",
  "Every colour pair, measured against WCAG AA in your own browser.":
    "Cada par de colores, medido contra WCAG AA en tu propio navegador.",
  Sizing: "Tamaños",
  "One height per size step, so controls line up in a row.":
    "Una altura por cada tamaño, para que los controles se alineen en una fila.",
  "Right-to-left": "De derecha a izquierda",
  "Logical CSS throughout: the layout follows the document's direction.":
    "CSS lógico en todo el kit: la disposición sigue la dirección del documento.",
  Accessibility: "Accesibilidad",
  "What is tested on every component, and what stays yours.":
    "Qué se prueba en cada componente y qué sigue siendo tarea tuya.",
  "Adopting in an existing app": "Adopción en una app existente",
  "Bridge the kit to a design system you already have.":
    "Conecta el kit con el sistema de diseño que ya tienes.",

  /* Templates */
  Dashboard: "Panel",
  "A collapsible sidebar, ⌘K search, the month's numbers and recent activity.":
    "Barra lateral plegable, búsqueda con ⌘K, las cifras del mes y la actividad reciente.",
  "CRUD list": "Listado CRUD",
  "Search, pages, a dialog to create and edit, a confirmation before deleting.":
    "Búsqueda, páginas, un diálogo para crear y editar, y una confirmación antes de borrar.",
  Settings: "Configuración",
  "Tabs and cards of fields, with a bar to save or discard what changed.":
    "Pestañas y tarjetas de campos, con una barra para guardar o descartar los cambios.",
  "Sign in": "Iniciar sesión",
  "Email and password, then a six-digit code, with every error state.":
    "Correo y contraseña, luego un código de seis dígitos, con cada estado de error.",
  "Sign up": "Crear cuenta",
  "Name, email, password and the terms, then the email to confirm, with a resend.":
    "Nombre, correo, contraseña y términos; luego el correo de confirmación, con reenvío.",
  "Forgot password": "Recuperar contraseña",
  "Ask for a reset link without revealing who has an account, and retry a failure.":
    "Pide un enlace de recuperación sin revelar quién tiene cuenta, y reintenta si falla.",
  "Reset password": "Restablecer contraseña",
  "The link is checked, the rules are marked as they are met, an expired link says so.":
    "Se verifica el enlace, las reglas se marcan al cumplirse y un enlace vencido lo dice.",
  "Record detail": "Detalle de un registro",
  "One customer: numbers, details, a timeline of activity, edit, suspend and delete.":
    "Un cliente: cifras, datos, línea de tiempo de actividad, editar, suspender y eliminar.",
  "Team and roles": "Equipo y roles",
  "Members in a table, roles changed in place, invitations, and the last owner kept.":
    "Miembros en una tabla, roles que se cambian en el lugar, invitaciones y el último propietario protegido.",
  "Billing and plans": "Facturación y planes",
  "Plan and usage, plans by month or year, the card on file, details and invoices.":
    "Plan y uso, planes por mes o por año, la tarjeta registrada, los datos y las facturas.",

  /* Components: the first sentence of each one's JSDoc */
  "Collapsible sections.": "Secciones que se pliegan.",
  "A persistent message about the state of the page or a form.":
    "Un mensaje que permanece, sobre el estado de la página o de un formulario.",
  "A dialog that requires an answer before anything else can happen.":
    "Un diálogo que exige una respuesta antes de que pase cualquier otra cosa.",
  "The frame of an application: a sidebar of navigation beside a header and the page.":
    "El marco de una aplicación: una barra lateral de navegación junto a una cabecera y la página.",
  "A text input that suggests as you type.":
    "Un campo de texto que sugiere mientras escribes.",
  "Person or entity image with a fallback.":
    "Imagen de una persona o entidad, con una alternativa si no carga.",
  "Short, non-interactive status label.":
    "Etiqueta de estado corta y no interactiva.",
  "Where the current page sits in the hierarchy, as a `<nav>` landmark around an ordered list.":
    "Dónde está la página actual en la jerarquía, como una región `<nav>` sobre una lista ordenada.",
  "Trigger for an action.": "Dispara una acción.",
  "Surface container for a single unit of content.":
    "Superficie que contiene una sola unidad de contenido.",
  "Binary choice.": "Elección binaria.",
  "Several checkboxes that submit as one value: an array of the checked names.":
    "Varias casillas que se envían como un solo valor: la lista de los nombres marcados.",
  "One section that shows and hides.":
    "Una sección que se muestra y se oculta.",
  "A `Select` you can type into.": "Un `Select` en el que se puede escribir.",
  "A palette of everything the application can do, opened with ⌘K / Ctrl+K from anywhere.":
    "Una paleta con todo lo que la aplicación puede hacer, que se abre con ⌘K / Ctrl+K desde cualquier parte.",
  'Turns "are you sure?" into one `await`.':
    "Convierte el «¿estás seguro?» en un solo `await`.",
  "A menu that opens where the pointer is, on right click or long press.":
    "Un menú que se abre donde está el puntero, con clic derecho o pulsación larga.",
  "A table that sorts, searches, paginates and selects, configured by an array of column definitions rather than by hand-written markup.":
    "Una tabla que ordena, busca, pagina y selecciona, configurada con una lista de definiciones de columna en vez de marcado escrito a mano.",
  "The facts about one record, as pairs of a name and a value: a customer's email and plan, an invoice's number and due date.":
    "Los datos de un registro, como pares de nombre y valor: el correo y el plan de un cliente, el número y el vencimiento de una factura.",
  "Modal dialog.": "Diálogo modal.",
  "A panel that slides in from an edge and can be swiped away.":
    "Un panel que entra desde un borde y se puede cerrar deslizándolo.",
  "A list of actions triggered by a button.":
    "Una lista de acciones que se abre desde un botón.",
  "What a list, a search or a whole page shows when there is nothing in it yet — and what to do about it.":
    "Lo que muestra una lista, una búsqueda o una página entera cuando todavía no tiene nada, y qué hacer al respecto.",
  "Groups a label, control, description and error message into one accessible unit.":
    "Agrupa etiqueta, control, descripción y mensaje de error en una sola unidad accesible.",
  "Groups related fields under one shared legend.":
    "Agrupa campos relacionados bajo una leyenda común.",
  "Form root that collects the validation state of every `Field` inside it.":
    "La raíz del formulario, que reúne el estado de validación de cada `Field` que contiene.",
  "Single-line text input.": "Campo de texto de una línea.",
  "A key the reader presses, as a `<kbd>`.":
    "Una tecla que el lector pulsa, como un `<kbd>`.",
  "A row of menus, as in a desktop application: File, Edit, View.":
    "Una fila de menús, como en una aplicación de escritorio: Archivo, Editar, Ver.",
  "A static measurement inside a known range: disk used, seats taken, budget spent.":
    "Una medida estática dentro de un rango conocido: disco usado, cupos ocupados, presupuesto gastado.",
  "A site's top navigation, where some entries open a panel of links.":
    "La navegación superior de un sitio, donde algunas entradas abren un panel de enlaces.",
  "Numeric input with stepper buttons.":
    "Campo numérico con botones para subir y bajar.",
  "One-time code entry: one box per character, with paste, backspace and arrow keys behaving the way people expect from a code field rather than from six inputs in a row.":
    "Ingreso de un código de un solo uso: una casilla por carácter, donde pegar, borrar y las flechas se comportan como se espera de un campo de código y no de seis campos en fila.",
  "The top of a page: where it sits, what it is called, what it is for, and its main actions.":
    "La parte superior de una página: dónde está, cómo se llama, para qué sirve y sus acciones principales.",
  "Page navigation.": "Navegación entre páginas.",
  "Floating panel anchored to a trigger, for content you can interact with — a form, a set of links, a colour picker.":
    "Panel flotante anclado a un disparador, para contenido con el que se interactúa: un formulario, un grupo de enlaces, un selector de color.",
  "A preview of where a link leads, shown when the pointer rests on it — a profile, an article, a repository.":
    "Una vista previa de adónde lleva un enlace, que aparece cuando el puntero se detiene sobre él: un perfil, un artículo, un repositorio.",
  "Determinate progress towards a known total.":
    "Avance determinado hacia un total conocido.",
  "Groups radios into one choice.":
    "Agrupa botones de opción en una sola elección.",
  "A scrollable region with scrollbars that look the same on every platform, instead of macOS overlay bars in one place and thick Windows bars in another.":
    "Una región con desplazamiento cuyas barras se ven igual en todas las plataformas, en vez de las barras superpuestas de macOS en un lado y las gruesas de Windows en otro.",
  "Choose one option from a list.": "Elige una opción de una lista.",
  'A visible divider between groups of content, exposed with `role="separator"` so the grouping it implies is not purely visual.':
    'Un divisor visible entre grupos de contenido, expuesto con `role="separator"` para que la agrupación que sugiere no sea solo visual.',
  "Placeholder for content that is still loading.":
    "Marcador de posición para contenido que todavía está cargando.",
  "Pick a number from a range by dragging.":
    "Elige un número de un rango arrastrando.",
  "Something is in progress and you cannot say how far along it is.":
    "Algo está en curso y no se puede decir cuánto falta.",
  "One number that matters, with what it measures and how it moved: revenue this month, seats in use, time to first response.":
    "Una cifra que importa, con lo que mide y cómo se movió: ingresos del mes, cupos en uso, tiempo hasta la primera respuesta.",
  "Toggles a setting that takes effect immediately.":
    "Activa o desactiva un ajuste que se aplica de inmediato.",
  "Styled wrappers around the native table elements.":
    "Envoltorios con estilo sobre los elementos nativos de tabla.",
  "Switches between panels of related content.":
    "Cambia entre paneles de contenido relacionado.",
  "Multi-line text input.": "Campo de texto de varias líneas.",
  "What happened to a record, in order: created, paid, refunded.":
    "Lo que le pasó a un registro, en orden: creado, pagado, reembolsado.",
  "Announces something that already happened, without interrupting the user.":
    "Anuncia algo que ya ocurrió, sin interrumpir a la persona.",
  "A button that stays pressed.": "Un botón que queda presionado.",
  "A set of related `Toggle`s sharing one value.":
    "Un conjunto de `Toggle` relacionados que comparten un valor.",
  "A row of controls that behaves as one tab stop: arrow keys move between the items and focus wraps at the ends.":
    "Una fila de controles que se comporta como una sola parada de tabulación: las flechas mueven entre los elementos y el foco da la vuelta en los extremos.",
  "A short hint shown on hover or focus.":
    "Una pista breve que aparece al pasar el puntero o al enfocar.",

  /* Example titles */
  Autosize: "Altura automática",
  "Both directions": "En ambas direcciones",
  "Built from parts": "Armado por partes",
  "Card placeholder": "Marcador de una tarjeta",
  Checked: "Marcada",
  Collapsed: "Plegado",
  "Collapsible groups": "Grupos plegables",
  Compact: "Compacto",
  Currency: "Moneda",
  Default: "Básico",
  Disabled: "Deshabilitado",
  Dismissible: "Descartable",
  Empty: "Vacío",
  Formatted: "Con formato",
  "From a promise": "Desde una promesa",
  "From the right": "Desde la derecha",
  "Fully loaded": "Con todo activado",
  Group: "Grupo",
  Grouped: "Agrupado",
  "Heading level": "Nivel de encabezado",
  "Icon only": "Solo icono",
  "In cards": "En tarjetas",
  "In text": "Dentro de un texto",
  Link: "Enlace",
  Indeterminate: "Indeterminado",
  Loading: "Cargando",
  "Many pages": "Muchas páginas",
  Masked: "Enmascarado",
  Multiple: "Múltiple",
  "Nearly full": "Casi lleno",
  "No delay": "Sin espera",
  "No results": "Sin resultados",
  On: "Activado",
  "Open by default": "Abierto al inicio",
  "Opens beside the trigger": "Se abre junto al disparador",
  Pressed: "Presionado",
  Range: "Rango",
  "Select all": "Seleccionar todo",
  "Server errors": "Errores del servidor",
  Shortcut: "Atajo",
  Single: "Una a la vez",
  Sizes: "Tamaños",
  Soft: "Suave",
  Stepped: "Por pasos",
  Variants: "Variantes",
  Vertical: "Vertical",
  "Wide table scrolls from the keyboard":
    "Una tabla ancha se desplaza con el teclado",
  "With a router link": "Con el enlace de un router",
  "With clear button": "Con botón para limpiar",
  "With default value": "Con valor inicial",
  "With disabled option": "Con una opción deshabilitada",
  Segmented: "Segmentado",
  '`variant="segmented"` on the list draws a box as tall as an `md` control, with the selected tab filled: for two or three short views that sit in a row of controls.':
    '`variant="segmented"` en la lista dibuja una caja tan alta como un control `md`, con la pestaña elegida rellena: para dos o tres vistas cortas que van en una fila de controles.',
  "Status screen": "Pantalla de estado",
  "A screen that reports how something went: `tone` tints the disc, and the title says it in words. When the state is the whole page, its title takes `level={1}`.":
    "Una pantalla que informa cómo salió algo: `tone` tiñe el disco, y el título lo dice con palabras. Cuando el estado es la página entera, su título recibe `level={1}`.",
  Cards: "Tarjetas",
  "`RadioCard` is the option as a card: the whole card is the target, and what it holds names the radio. The group's `className` lays the cards out.":
    "`RadioCard` es la opción como tarjeta: toda la tarjeta es el objetivo, y lo que contiene le da nombre al radio. El `className` del grupo acomoda las tarjetas.",
  Password: "Contraseña",
  "`revealable` adds a button that shows what was typed and hides it again. It is a toggle with one name, and `revealLabel` is where you translate it.":
    "`revealable` agrega un botón que muestra lo escrito y lo vuelve a ocultar. Es un conmutador con un solo nombre, y `revealLabel` es donde lo traduces.",
  "In a sentence": "Dentro de una frase",
  "It takes the size of the words around it. For one word or one line: a block of code is your own `<pre>`.":
    "Toma el tamaño de las palabras que lo rodean. Para una palabra o una línea: un bloque de código es tu propio `<pre>`.",
  "A word of code inside a sentence, as a `<code>`: a file name, a command, a value to type.":
    "Una palabra de código dentro de una frase, como un `<code>`: un nombre de archivo, un comando, un valor para escribir.",
  "With disabled tab": "Con una pestaña deshabilitada",
  "With edges": "Con primera y última",
  "With form": "Con un formulario",
  "With header and close button": "Con cabecera y botón de cierre",
  "With icons": "Con iconos",
  "With labels": "Con etiquetas",
  "With validation": "Con validación",
  "With value": "Con valor",

  /* Example descriptions */
  "Only one section open at a time.": "Solo una sección abierta a la vez.",
  "Starts on the rail. Rest on or focus an icon to read its label.":
    "Empieza en el riel. Detén el puntero sobre un icono, o enfócalo, para leer su etiqueta.",
  "With `collapsible`, a group's label is a button that folds its items. `defaultOpen` says how it starts; `open` and `onOpenChange` let the application remember it. On the rail every item stays reachable, whatever was folded.":
    "Con `collapsible`, la etiqueta de un grupo es un botón que pliega sus elementos. `defaultOpen` dice cómo empieza; `open` y `onOpenChange` permiten que la aplicación lo recuerde. En el riel todos los elementos siguen al alcance, sin importar lo que se haya plegado.",
  "A URL that never resolves, so the fallback is what you see.":
    "Una URL que nunca responde, así que lo que ves es la alternativa.",
  "Overlapping stack with the overflow collapsed into a count. The group is named as a whole, because a screen reader reading six avatars in a row tells you nothing.":
    "Una pila superpuesta donde el excedente se resume en un número. El grupo se nombra como un todo, porque un lector de pantalla que lee seis avatares seguidos no dice nada.",
  "A tint instead of a fill, for a status that sits in a dense table.":
    "Un tinte en vez de un relleno, para un estado que va dentro de una tabla densa.",
  "A deep trail collapses its middle levels into an ellipsis.":
    "Una ruta profunda resume sus niveles intermedios en puntos suspensivos.",
  "`render` swaps in your router's link. Here a plain `<a>` with a `data-router` attribute stands in for `NextLink`; the breadcrumb's slot and styling land on it.":
    "`render` pone en su lugar el enlace de tu router. Aquí un `<a>` simple con un atributo `data-router` hace de `NextLink`; el slot y los estilos del breadcrumb caen sobre él.",
  "An action that reads as a link. In a row it keeps the height of its size; inside a sentence, `h-auto px-0` sets it flush with the words. What goes to another page is an `<a>`, not this.":
    "Una acción que se lee como un enlace. En una fila conserva la altura de su tamaño; dentro de una frase, `h-auto px-0` la deja a ras de las palabras. Lo que lleva a otra página es un `<a>`, no esto.",
  "A glyph-only button. The square matches the height of the same step, so it lines up with text buttons in a row; the `aria-label` is what names it.":
    "Un botón que solo lleva un glifo. El cuadrado tiene la altura del mismo tamaño, así que se alinea con los botones de texto en una fila; el `aria-label` es lo que le da nombre.",
  "`CardTitle` is an `h3` by default, which suits a card inside a section with its own `h2`. A card that is itself a section of the page takes `level={2}`, so the outline never skips a level — axe's `heading-order` checks exactly that.":
    "`CardTitle` es un `h3` por defecto, lo que sirve para una tarjeta dentro de una sección con su propio `h2`. Una tarjeta que es en sí una sección de la página recibe `level={2}`, así el esquema nunca se salta un nivel: es justo lo que revisa `heading-order` de axe.",
  "For a parent checkbox whose children are only partly selected.":
    "Para una casilla madre cuyas hijas están seleccionadas solo en parte.",
  "With `multiple`, each selection becomes a chip that can be removed on its own.":
    "Con `multiple`, cada selección se vuelve una ficha que se puede quitar por separado.",
  "Groups with a label, and an item that keeps its own on/off state.":
    "Grupos con etiqueta, y un elemento que guarda su propio estado activado o desactivado.",
  "Everything switched on: search, selection and a rows-per-page picker.":
    "Todo activado: búsqueda, selección y un selector de filas por página.",
  "Stacked at every width: for a narrow column, or values that run long.":
    "Apilado en cualquier ancho: para una columna angosta o valores que se alargan.",
  'A dialog that is read rather than answered: a header, the corner X and no footer. `size="lg"` gives the content more room than the default `md`.':
    'Un diálogo que se lee en vez de responderse: una cabecera, la X de la esquina y sin pie. `size="lg"` le da al contenido más espacio que el `md` por defecto.',
  'The trigger shows the raw value by default, so `value="pro"` displays as `pro`. Pass `items` to map each value to the label you want shown — needed whenever the stored value is an id or a code rather than something readable.':
    'El disparador muestra el valor tal cual por defecto, así que `value="pro"` se ve como `pro`. Pasa `items` para asociar cada valor con la etiqueta que quieres mostrar: hace falta siempre que el valor guardado sea un id o un código y no algo legible.',
  "From the side, for a detail panel that sits next to the list it belongs to.":
    "Desde el costado, para un panel de detalle que va junto a la lista a la que pertenece.",
  "Nothing here yet: say so, and offer the first step.":
    "Todavía no hay nada: dilo, y ofrece el primer paso.",
  "Nothing matched: name the query, and offer the way back.":
    "Nada coincidió: nombra la búsqueda y ofrece el camino de vuelta.",
  "Standalone. Inside a `Field` the label wiring is automatic — see the Field page.":
    "Por sí solo. Dentro de un `Field` la etiqueta se conecta sola: mira la página de Field.",
  "A shortcut is a group. Give a glyph the name a screen reader should say.":
    "Un atajo es un grupo. Dale a cada glifo el nombre que debe decir un lector de pantalla.",
  "Each menu is a `DropdownMenu` whose trigger is a `MenubarTrigger`.":
    "Cada menú es un `DropdownMenu` cuyo disparador es un `MenubarTrigger`.",
  "Compose it inside a `Field`. The input carries no label of its own, and an unlabelled form control is unusable with a screen reader.":
    "Compónlo dentro de un `Field`. El campo no trae etiqueta propia, y un control de formulario sin etiqueta no se puede usar con un lector de pantalla.",
  "`format` takes the options of `Intl.NumberFormat`.":
    "`format` recibe las opciones de `Intl.NumberFormat`.",
  "With more pages than fit, the middle collapses into gaps. The first and last page always stay reachable in one click.":
    "Con más páginas de las que caben, el centro se resume en saltos. La primera y la última página siempre quedan a un clic.",
  "For a narrow container. The numbers give way to a status, and the arrows keep working exactly as they do in the full layout.":
    "Para un contenedor angosto. Los números dan paso a un estado, y las flechas siguen funcionando igual que en la versión completa.",
  "Unlike a tooltip, a popover can hold controls the user reaches with the keyboard.":
    "A diferencia de un tooltip, un popover puede contener controles a los que se llega con el teclado.",
  "Rest the pointer on the link. Everything in the card is also on the linked page.":
    "Detén el puntero sobre el enlace. Todo lo que está en la tarjeta también está en la página enlazada.",
  "`value={null}` for work whose length is unknown, rather than faking a percentage.":
    "`value={null}` para un trabajo cuya duración se desconoce, en vez de inventar un porcentaje.",
  "Compose it inside a `Field`. The trigger has no label of its own, and an unlabelled combobox is unusable with a screen reader.":
    "Compónlo dentro de un `Field`. El disparador no trae etiqueta propia, y un combobox sin etiqueta no se puede usar con un lector de pantalla.",
  "By default the list opens over the trigger, with the selected item on the trigger's text. Pass `alignItemWithTrigger={false}` to open it beside the trigger as a dropdown, and `side`, `align` and `sideOffset` to say where.":
    "Por defecto la lista se abre sobre el disparador, con el elemento elegido encima de su texto. Pasa `alignItemWithTrigger={false}` para abrirla junto al disparador como un desplegable, y `side`, `align` y `sideOffset` para decir dónde.",
  "Match the shape of what will replace it, so the layout does not jump.":
    "Imita la forma de lo que lo va a reemplazar, para que la página no salte.",
  "Two thumbs over one track. Each needs its own `index` and accessible name.":
    "Dos tiradores sobre una misma pista. Cada uno necesita su propio `index` y su nombre accesible.",
  "It takes the colour of the text around it.":
    "Toma el color del texto que lo rodea.",
  "Up is not always good: `trend` draws the arrow and `tone` the colour.":
    "Subir no siempre es bueno: `trend` dibuja la flecha y `tone` el color.",
  "A table wider than its container, with nothing focusable in its cells, scrolls sideways — and Safari gives a keyboard user no way into that scroll. `containerProps` makes the scroll box one named tab stop: Tab reaches it, the arrow keys scroll it, and a screen reader announces it as a region.":
    "Una tabla más ancha que su contenedor, sin nada enfocable en sus celdas, se desplaza de lado, y Safari no le da a quien usa teclado forma de entrar a ese desplazamiento. `containerProps` convierte la caja en una parada de tabulación con nombre: Tab llega a ella, las flechas la desplazan y un lector de pantalla la anuncia como una región.",
  "Grows with its content. Done in CSS with `field-sizing`, so there is no measuring and no layout thrash per keystroke — and where the browser lacks it, the field simply stays fixed-height.":
    "Crece con su contenido. Se hace en CSS con `field-sizing`, así que no hay mediciones ni recálculos por cada tecla; donde el navegador no lo tiene, el campo simplemente conserva su altura.",
  "A glyph in the marker says what kind of event it was before the title is read.":
    "Un glifo en el marcador dice qué tipo de evento fue antes de leer el título.",
  "One toast that follows a promise through loading, success and failure.":
    "Un solo toast que sigue a una promesa por la carga, el éxito y el fallo.",
  "`viewport={false}` leaves the stack to the product: here one pinned to the other corner, with an action, raised by a manager that lives outside React.":
    "`viewport={false}` le deja la pila al producto: aquí una fijada en la otra esquina, con una acción, y levantada por un gestor que vive fuera de React.",
  "With `multiple`, formatting options stack instead of replacing each other.":
    "Con `multiple`, las opciones de formato se suman en vez de reemplazarse.",
  "Grouped, with a link and the kit's `Button` composed through `render`.":
    "Agrupada, con un enlace y el `Button` del kit compuesto mediante `render`.",
  "The delay lives on the provider, not on the tooltip. Wrapping a group in one also makes neighbouring tooltips skip the wait once the first has opened.":
    "La espera vive en el proveedor, no en el tooltip. Envolver un grupo en uno también hace que los tooltips vecinos se salten la espera una vez que se abrió el primero.",
  "Choose files by dropping them or from the system's picker, and see what was chosen.":
    "Elige archivos soltándolos o desde el selector del sistema, y mira lo que se eligió.",
  "Where someone is in a process with a known number of steps: a checkout, an onboarding, an import.":
    "En qué punto está alguien de un proceso con un número conocido de pasos: una compra, una bienvenida, una importación.",
  "With limits": "Con límites",
  "`accept` and `maxSize` say what is taken, and `onReject` tells you what was refused and why. Saying it to the user is yours: here, under the field.":
    "`accept` y `maxSize` dicen qué se acepta, y `onReject` te avisa qué se rechazó y por qué. Decírselo a la persona te toca a ti: aquí, bajo el campo.",
  'Which step is current is yours to say: here two buttons move it. `orientation="vertical"` stacks the steps, with room for a sentence under each title.':
    'Cuál es el paso actual lo dices tú: aquí lo mueven dos botones. `orientation="vertical"` apila los pasos, con espacio para una frase bajo cada título.',
  "A row of slides shown one stop at a time: screenshots, testimonials, a strip of cards.":
    "Una fila de diapositivas que se muestra de parada en parada: capturas, testimonios, una tira de tarjetas.",
  "Several in view": "Varias a la vista",
  "A narrower `CarouselSlide` shows several at once, and the buttons can sit anywhere inside the `Carousel`: here, beside a heading.":
    "Un `CarouselSlide` más angosto muestra varias a la vez, y los botones pueden ir en cualquier lugar dentro del `Carousel`: aquí, junto a un encabezado.",
  "Compares amounts across categories: revenue by month, tickets by team.":
    "Compara cantidades entre categorías: ingresos por mes, tickets por equipo.",
  "How one whole splits into a few parts: plan mix, storage by kind, traffic by source.":
    "Cómo se reparte un todo en unas pocas partes: mezcla de planes, almacenamiento por tipo, tráfico por origen.",
  "Shows how a number moved over time: sign-ups per week, response time per day.":
    "Muestra cómo se movió un número en el tiempo: registros por semana, tiempo de respuesta por día.",
  "The shape of a number over time, small enough to sit beside the number itself: in a `Stat`, a table cell, a list row.":
    "La forma de un número en el tiempo, lo bastante pequeña para ir junto al número mismo: en un `Stat`, una celda de tabla, una fila de lista.",
  "Two series share each category, and a legend names them. Hover a month, or focus the plot and press the arrow keys, to read both values.":
    "Dos series comparten cada categoría, y una leyenda las nombra. Pasa el puntero por un mes, o enfoca el gráfico y usa las flechas, para leer ambos valores.",
  "With an area": "Con un área",
  "`area` washes under the line, down to zero. For one series, read by its height.":
    "`area` tiñe bajo la línea, hasta el cero. Para una sola serie, que se lee por su altura.",
  "A fitted axis": "Un eje ajustado",
  "`fitDomain` lets the axis leave zero, to show a small movement of a large number.":
    "`fitDomain` deja que el eje no parta de cero, para mostrar un movimiento pequeño de un número grande.",
  "In a stat": "En una estadística",
  "Beside the number it is the shape of. `area` adds a faint wash under the line.":
    "Junto al número del que es la forma. `area` añade un tinte suave bajo la línea.",
  'A month of days to pick one from, or a first and a last with `mode="range"`.':
    'Un mes de días para elegir uno, o un primero y un último con `mode="range"`.',
  "A field that opens a `Calendar` to pick one day, and closes once it is picked.":
    "Un campo que abre un `Calendar` para elegir un día, y se cierra en cuanto se elige.",
  "A span of days": "Un rango de días",
  'With `mode="range"` two picks make a span. It is reported once both ends are picked, earliest first, and drawn under the pointer in between.':
    'Con `mode="range"` dos elecciones forman un rango. Se informa cuando ambos extremos están elegidos, el más temprano primero, y entre una y otra se dibuja bajo el puntero.',
  "Limits and days off": "Límites y días no disponibles",
  "`min` and `max` bound what can be picked, and the calendar does not turn past them. `isDateDisabled` refuses single days — here, weekends — which the keyboard still reaches.":
    "`min` y `max` acotan lo que se puede elegir, y el calendario no pasa de ellos. `isDateDisabled` rechaza días sueltos —aquí, los fines de semana—, a los que el teclado igual llega.",
  "In a form": "En un formulario",
  "With a `name`, the picked day goes with the form written `YYYY-MM-DD`, whatever the field shows.":
    "Con un `name`, el día elegido viaja con el formulario escrito `YYYY-MM-DD`, muestre lo que muestre el campo.",
};
