import type { Localized } from "./lib/i18n.js";

/**
 * What the keyboard does in each component, for the "Keyboard" section of its page.
 *
 * Only what the component's own stories press and assert is listed, and
 * `Site/Consistency` holds that: a key written here that the stories never press fails
 * the run. A component that is missing has no row a test stands behind yet — it is not
 * a claim that the keyboard does nothing there.
 *
 * A key is written as the stories write it (`ArrowDown`, `Escape`), plus `Space`, `Tab`
 * and the two chords the kit binds: `Meta+B` / `Control+B` and `Meta+K` / `Control+K`.
 */
export interface KeyRow {
  keys: readonly string[];
  does: Localized;
}

export const KEYBOARD: Readonly<Record<string, readonly KeyRow[]>> = {
  "app-shell": [
    {
      keys: ["Meta+B", "Control+B"],
      does: {
        en: "Collapses the sidebar to a rail, or brings it back. Left alone while you type in a field, where it means bold.",
        es: "Pliega la barra lateral a un riel, o la trae de vuelta. No actúa mientras escribes en un campo, donde significa negrita.",
      },
    },
    {
      keys: ["Enter"],
      does: {
        en: "On the heading of a collapsible group, opens or closes the group.",
        es: "Sobre el encabezado de un grupo plegable, abre o cierra el grupo.",
      },
    },
    {
      keys: ["Escape"],
      does: {
        en: "Closes the navigation when it is open as a drawer on a phone.",
        es: "Cierra la navegación cuando está abierta como panel en un teléfono.",
      },
    },
  ],
  autocomplete: [
    {
      keys: ["Escape"],
      does: {
        en: "Closes the list of suggestions.",
        es: "Cierra la lista de sugerencias.",
      },
    },
  ],
  "bar-chart": [
    {
      keys: ["Tab"],
      does: {
        en: "Reaches the plot, which is one tab stop, and shows the values of the category it is on.",
        es: "Llega al gráfico, que es una sola parada de tabulación, y muestra los valores de la categoría en la que está.",
      },
    },
    {
      keys: ["ArrowRight", "ArrowLeft"],
      does: {
        en: "Reads the next or the previous category. Mirrored in a right-to-left document.",
        es: "Lee la categoría siguiente o la anterior. Se invierte en un documento de derecha a izquierda.",
      },
    },
    {
      keys: ["Home", "End"],
      does: {
        en: "Reads the first or the last category.",
        es: "Lee la primera o la última categoría.",
      },
    },
  ],
  calendar: [
    {
      keys: ["Tab"],
      does: {
        en: "Enters the days at the picked one, or at today. The whole month is one stop.",
        es: "Entra a los días por el elegido, o por hoy. Todo el mes es una sola parada.",
      },
    },
    {
      keys: ["ArrowRight", "ArrowLeft"],
      does: {
        en: "Moves to the next or the previous day, into another month when the days run out. Mirrored in a right-to-left document.",
        es: "Pasa al día siguiente o al anterior, y a otro mes cuando se acaban los días. Se invierte en un documento de derecha a izquierda.",
      },
    },
    {
      keys: ["ArrowDown", "ArrowUp"],
      does: {
        en: "Moves to the same weekday of the next or the previous week.",
        es: "Pasa al mismo día de la semana siguiente o de la anterior.",
      },
    },
    {
      keys: ["Home", "End"],
      does: {
        en: "Goes to the first or the last day of the week.",
        es: "Va al primer o al último día de la semana.",
      },
    },
    {
      keys: ["PageDown", "PageUp"],
      does: {
        en: "Moves to the same day of the next or the previous month, and of the next or the previous year with Shift.",
        es: "Pasa al mismo día del mes siguiente o del anterior, y del año siguiente o del anterior con Mayús.",
      },
    },
    {
      keys: ["Enter"],
      does: {
        en: "Picks the day. In a span, the first pick sets one end and the second the other.",
        es: "Elige el día. En un rango, la primera elección fija un extremo y la segunda el otro.",
      },
    },
  ],
  carousel: [
    {
      keys: ["ArrowRight", "ArrowLeft"],
      does: {
        en: "With the focus on the slides, moves to the next or the previous stop. Mirrored in a right-to-left document.",
        es: "Con el foco en las diapositivas, pasa a la parada siguiente o a la anterior. Se invierte en un documento de derecha a izquierda.",
      },
    },
    {
      keys: ["Home", "End"],
      does: {
        en: "Goes to the first or the last stop.",
        es: "Va a la primera o a la última parada.",
      },
    },
  ],
  checkbox: [
    {
      keys: ["Space"],
      does: { en: "Checks or unchecks it.", es: "La marca o la desmarca." },
    },
  ],
  combobox: [
    {
      keys: ["Escape"],
      does: { en: "Closes the list.", es: "Cierra la lista." },
    },
    {
      keys: ["ArrowLeft"],
      does: {
        en: "With `multiple`, moves from the input onto the last chip.",
        es: "Con `multiple`, pasa del campo a la última ficha.",
      },
    },
  ],
  "command-menu": [
    {
      keys: ["Meta+K", "Control+K"],
      does: {
        en: "Opens the menu from anywhere, with the search empty.",
        es: "Abre el menú desde cualquier parte, con la búsqueda vacía.",
      },
    },
    {
      keys: ["ArrowDown"],
      does: {
        en: "Moves to the next command.",
        es: "Pasa al comando siguiente.",
      },
    },
    {
      keys: ["Enter"],
      does: {
        en: "Runs the highlighted command and closes the menu.",
        es: "Ejecuta el comando resaltado y cierra el menú.",
      },
    },
    {
      keys: ["Escape"],
      does: { en: "Closes the menu.", es: "Cierra el menú." },
    },
  ],
  confirm: [
    {
      keys: ["Escape"],
      does: {
        en: "Closes the confirmation and answers no.",
        es: "Cierra la confirmación y responde que no.",
      },
    },
  ],
  "context-menu": [
    {
      keys: ["ArrowDown"],
      does: {
        en: "Moves to the next item.",
        es: "Pasa al elemento siguiente.",
      },
    },
    {
      keys: ["Enter"],
      does: {
        en: "Runs the focused item and closes the menu.",
        es: "Ejecuta el elemento enfocado y cierra el menú.",
      },
    },
    {
      keys: ["Escape"],
      does: { en: "Closes the menu.", es: "Cierra el menú." },
    },
  ],
  "date-picker": [
    {
      keys: ["Enter"],
      does: {
        en: "On the field, opens the calendar with the focus on the picked day, or on today. On a day, picks it, closes the calendar and hands the focus back to the field.",
        es: "En el campo, abre el calendario con el foco en el día elegido, o en hoy. En un día, lo elige, cierra el calendario y devuelve el foco al campo.",
      },
    },
    {
      keys: ["ArrowDown", "ArrowRight"],
      does: {
        en: "Move through the days, as every key of `Calendar` does.",
        es: "Recorren los días, como todas las teclas de `Calendar`.",
      },
    },
    {
      keys: ["Escape"],
      does: {
        en: "Closes the calendar and changes nothing.",
        es: "Cierra el calendario y no cambia nada.",
      },
    },
  ],
  dialog: [
    {
      keys: ["Escape"],
      does: { en: "Closes the dialog.", es: "Cierra el diálogo." },
    },
  ],
  drawer: [
    {
      keys: ["Escape"],
      does: { en: "Closes the drawer.", es: "Cierra el panel." },
    },
  ],
  "dropdown-menu": [
    {
      keys: ["ArrowDown"],
      does: {
        en: "Moves to the next item. A menu is one tab stop: arrows move inside it, not Tab.",
        es: "Pasa al elemento siguiente. Un menú es una sola parada de tabulación: dentro se mueve con flechas, no con Tab.",
      },
    },
    {
      keys: ["Escape"],
      does: { en: "Closes the menu.", es: "Cierra el menú." },
    },
  ],
  "line-chart": [
    {
      keys: ["Tab"],
      does: {
        en: "Reaches the plot, which is one tab stop, and shows the values of the category it is on.",
        es: "Llega al gráfico, que es una sola parada de tabulación, y muestra los valores de la categoría en la que está.",
      },
    },
    {
      keys: ["ArrowRight", "ArrowLeft"],
      does: {
        en: "Reads the next or the previous category. Mirrored in a right-to-left document.",
        es: "Lee la categoría siguiente o la anterior. Se invierte en un documento de derecha a izquierda.",
      },
    },
    {
      keys: ["Home", "End"],
      does: {
        en: "Reads the first or the last category.",
        es: "Lee la primera o la última categoría.",
      },
    },
  ],
  menubar: [
    {
      keys: ["Tab"],
      does: {
        en: "Moves focus onto the bar, at its first menu.",
        es: "Lleva el foco a la barra, en su primer menú.",
      },
    },
    {
      keys: ["ArrowRight"],
      does: { en: "Moves to the next menu.", es: "Pasa al menú siguiente." },
    },
    {
      keys: ["Enter"],
      does: { en: "Opens the focused menu.", es: "Abre el menú enfocado." },
    },
    {
      keys: ["Escape"],
      does: { en: "Closes the open menu.", es: "Cierra el menú abierto." },
    },
  ],
  "navigation-menu": [
    {
      keys: ["Escape"],
      does: {
        en: "Closes the open panel and returns focus to its trigger.",
        es: "Cierra el panel abierto y devuelve el foco a su disparador.",
      },
    },
  ],
  "number-field": [
    {
      keys: ["Tab"],
      does: {
        en: "Leaving the field corrects a typed value outside the range to the nearest limit.",
        es: "Al salir del campo, un valor escrito fuera del rango se corrige al límite más cercano.",
      },
    },
  ],
  "otp-field": [
    {
      keys: ["Backspace"],
      does: {
        en: "Clears a box and moves back to the one before it.",
        es: "Borra una casilla y vuelve a la anterior.",
      },
    },
  ],
  popover: [
    {
      keys: ["Escape"],
      does: { en: "Closes the popover.", es: "Cierra el popover." },
    },
  ],
  radio: [
    {
      keys: ["ArrowDown"],
      does: {
        en: "Moves to the next option and selects it. The group is one tab stop.",
        es: "Pasa a la opción siguiente y la selecciona. El grupo es una sola parada de tabulación.",
      },
    },
  ],
  select: [
    {
      keys: ["Escape"],
      does: { en: "Closes the list.", es: "Cierra la lista." },
    },
  ],
  slider: [
    {
      keys: ["ArrowRight"],
      does: {
        en: "Raises the value by one step. A thumb in a range stops at the other thumb.",
        es: "Sube el valor un paso. En un rango, un tirador se detiene en el otro.",
      },
    },
    {
      keys: ["Home"],
      does: { en: "Jumps to the minimum.", es: "Salta al mínimo." },
    },
    {
      keys: ["End"],
      does: { en: "Jumps to the maximum.", es: "Salta al máximo." },
    },
  ],
  table: [
    {
      keys: ["Tab"],
      does: {
        en: "With `containerProps`, reaches the scroll box of a table wider than its container.",
        es: "Con `containerProps`, llega a la caja de desplazamiento de una tabla más ancha que su contenedor.",
      },
    },
  ],
  tabs: [
    {
      keys: ["ArrowRight"],
      does: {
        en: "Moves focus to the next tab without selecting it.",
        es: "Lleva el foco a la pestaña siguiente sin seleccionarla.",
      },
    },
    {
      keys: ["Enter"],
      does: {
        en: "Selects the focused tab and shows its panel.",
        es: "Selecciona la pestaña enfocada y muestra su panel.",
      },
    },
  ],
  "toggle-group": [
    {
      keys: ["Tab"],
      does: {
        en: "Enters the group, which is one tab stop.",
        es: "Entra al grupo, que es una sola parada de tabulación.",
      },
    },
    {
      keys: ["ArrowRight"],
      does: {
        en: "Moves to the next toggle.",
        es: "Pasa al toggle siguiente.",
      },
    },
  ],
  toolbar: [
    {
      keys: ["Tab"],
      does: {
        en: "Enters the toolbar, which is one tab stop.",
        es: "Entra a la barra, que es una sola parada de tabulación.",
      },
    },
    {
      keys: ["ArrowRight"],
      does: {
        en: "Moves to the next item.",
        es: "Pasa al elemento siguiente.",
      },
    },
    {
      keys: ["ArrowLeft"],
      does: {
        en: "Moves to the previous item; from the first it wraps to the last.",
        es: "Pasa al elemento anterior; desde el primero da la vuelta al último.",
      },
    },
  ],
  tooltip: [
    {
      keys: ["Tab"],
      does: {
        en: "Focusing the trigger shows the tooltip, the same as resting the pointer on it.",
        es: "Enfocar el disparador muestra el tooltip, igual que detener el puntero sobre él.",
      },
    },
  ],
};
