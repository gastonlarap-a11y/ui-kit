import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Declaration, Node } from "@typescript/native/ast";
import {
  isArrowFunction,
  isFunctionDeclaration,
  isFunctionExpression,
  isObjectBindingPattern,
  isVariableDeclaration,
} from "@typescript/native/ast/is";
import {
  API,
  type Checker,
  type NodeHandle,
  SignatureKind,
  SymbolFlags,
  type Symbol as TsSymbol,
  TypeFormatFlags,
} from "@typescript/native/sync";

/**
 * The reference tables of the docs site, read from the package's own types.
 *
 * `@typescript/native` is TypeScript 7, the compiler that runs `typecheck` and emits the
 * published `.d.ts`: the tables are read by the checker that decides what ships. Its API
 * talks to the native compiler in a child process, so `extractApi` closes it when done.
 * Nothing is described by hand, so a prop cannot be documented and missing, or present
 * and undocumented, without the page showing it.
 */

export interface ApiProp {
  name: string;
  type: string;
  required: boolean;
  default?: string;
  description: string;
}

export interface ApiPart {
  name: string;
  description: string;
  props: ApiProp[];
  /** The `data-slot` values this part renders: the hooks for styling it from outside. */
  slots: string[];
  /** The DOM element whose attributes the part also accepts, when it accepts them. */
  element?: string;
}

export interface ApiValue {
  name: string;
  signature: string;
  description: string;
}

export interface ApiComponent {
  /** The folder under `src/components/`, and the page's path. */
  slug: string;
  name: string;
  category: "Atoms" | "Molecules" | "Organisms";
  /** First sentence of the root part's JSDoc. */
  summary: string;
  parts: ApiPart[];
  /** Hooks, variant functions and helpers exported beside the parts. */
  values: ApiValue[];
}

export interface Api {
  version: string;
  components: ApiComponent[];
  /** Exports that belong to no single component, such as `cn`. */
  shared: ApiValue[];
}

/* A variant comes from the mapped `VariantProps<…>`, which has no JSDoc to read, and
   `className` is declared by React or Base UI in words that say nothing about merging. */
const FALLBACK_DESCRIPTION: Record<string, string> = {
  variant: "The visual style.",
  size: "The step on the shared control scale.",
  className:
    "Extra classes, merged with `tailwind-merge`: a conflicting utility replaces the component's own.",
};

const CATEGORIES = ["Atoms", "Molecules", "Organisms"] as const;

function docOf(symbol: TsSymbol, checker: Checker): string {
  return symbol.getDocumentationComment(checker);
}

function firstSentence(text: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  const end = flat.search(/\.(\s|$)/);
  return end === -1 ? flat : flat.slice(0, end + 1);
}

/* Read off the handle: resolving the node would fetch React's and the DOM's own files
   for every attribute of every part. */
function isForeign(declaration: NodeHandle<Declaration>): boolean {
  const file = String(declaration.path);
  return file.includes("/@types/react/") || /\/lib\.[\w.]+\.d\.ts$/.test(file);
}

function destructuredDefaults(declaration: Node): Map<string, string> {
  const defaults = new Map<string, string>();
  const fn =
    isFunctionDeclaration(declaration) ||
    isArrowFunction(declaration) ||
    isFunctionExpression(declaration)
      ? declaration
      : undefined;
  const pattern = fn?.parameters[0]?.name;
  if (!pattern || !isObjectBindingPattern(pattern)) return defaults;
  for (const element of pattern.elements) {
    const name = element.propertyName ?? element.name;
    if (!element.initializer || !name) continue;
    const key = name.getText();
    const text = element.initializer.getText();
    // An object or a function as a default says nothing a reader can use.
    if (text.length <= 24 && !text.includes("{")) defaults.set(key, text);
  }
  return defaults;
}

function variantDefaults(source: string): Map<string, string> {
  const blocks = [...source.matchAll(/defaultVariants:\s*\{([^}]*)\}/g)];
  const defaults = new Map<string, string>();
  // With two `tv()` in a file there is no telling whose default a `size` is.
  if (blocks.length !== 1) return defaults;
  for (const [, key, value] of (blocks[0]?.[1] ?? "").matchAll(
    /(\w+):\s*("[^"]*"|\w+)/g,
  )) {
    if (key && value) defaults.set(key, value);
  }
  return defaults;
}

export function extractApi(root: string): Api {
  const api = new API({ cwd: root });
  try {
    return readApi(api, root);
  } finally {
    // The compiler is a child process: left open, it keeps the build from exiting.
    api.close();
  }
}

function readApi(api: API, root: string): Api {
  const config = api.parseConfigFile(path.join(root, "tsconfig.json"));
  const entry = path.join(root, "src/index.ts");
  const program = api.createProgram([entry], config.options);
  const checker = program.getProject().checker;
  const moduleSymbol = checker.getSymbolOfSourceFile(entry);
  if (!moduleSymbol) throw new Error(`${entry} exports nothing`);

  const componentsDir = path.join(root, "src/components");
  const components = new Map<string, ApiComponent>();
  for (const slug of readdirSync(componentsDir).sort()) {
    const stories = path.join(componentsDir, slug, `${slug}.stories.tsx`);
    if (!existsSync(stories)) continue;
    const title = /title:\s*"([^"/]+)\/([^"]+)"/.exec(
      readFileSync(stories, "utf8"),
    );
    const category = CATEGORIES.find((name) => name === title?.[1]);
    if (!title?.[2] || !category) {
      throw new Error(
        `${stories}: no "Atoms|Molecules|Organisms/<Name>" title`,
      );
    }
    components.set(slug, {
      slug,
      name: title[2],
      category,
      summary: "",
      parts: [],
      values: [],
    });
  }

  /* A hook in `src/lib/` belongs to the one component that imports it. */
  const ownerOfLib = new Map<string, string | null>();
  for (const slug of components.keys()) {
    const file = path.join(componentsDir, slug, `${slug}.tsx`);
    for (const [, lib] of readFileSync(file, "utf8").matchAll(
      /from "\.\.\/\.\.\/lib\/([\w-]+)\.js"/g,
    )) {
      if (!lib) continue;
      ownerOfLib.set(lib, ownerOfLib.has(lib) ? null : slug);
    }
  }

  const shared: ApiValue[] = [];

  for (const exported of checker.getExportsOfModule(moduleSymbol)) {
    const symbol =
      exported.flags & SymbolFlags.Alias
        ? checker.getAliasedSymbol(exported)
        : exported;
    const declaration = symbol.valueDeclaration?.resolve();
    // Types have no value declaration; they show up as the type of a prop.
    if (!declaration) continue;

    const file = declaration.getSourceFile();
    const relative = path.relative(root, file.fileName).split(path.sep);
    const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
    const signature = checker.getSignaturesOfType(type, SignatureKind.Call)[0];
    const description = docOf(symbol, checker);

    let owner: ApiComponent | undefined;
    if (relative[1] === "components" && relative[2]) {
      owner = components.get(relative[2]);
    } else if (relative[1] === "lib") {
      const lib = path.basename(file.fileName).replace(/\.tsx?$/, "");
      const slug = ownerOfLib.get(lib);
      owner = slug ? components.get(slug) : undefined;
    }

    const isComponent =
      /^[A-Z]/.test(exported.name) &&
      signature !== undefined &&
      relative[1] === "components";

    if (!owner || !isComponent) {
      const value: ApiValue = {
        name: exported.name,
        signature: checker
          .typeToString(type, declaration, TypeFormatFlags.NoTruncation)
          .replace(/\s+/g, " "),
        description,
      };
      (owner ? owner.values : shared).push(value);
      continue;
    }

    const source = file.getFullText();
    /* A component declared as `const X = (…) => …` has its function one level in. */
    const body =
      isVariableDeclaration(declaration) && declaration.initializer
        ? declaration.initializer
        : declaration;
    const defaults = destructuredDefaults(body);
    const variants = variantDefaults(source);

    const parameter = signature.getParameters()[0];
    const propsType = parameter
      ? checker.getApparentType(
          checker.getTypeOfSymbolAtLocation(parameter, declaration),
        )
      : undefined;
    const all = propsType ? checker.getPropertiesOfType(propsType) : [];
    const props: ApiProp[] = [];
    let element: string | undefined;

    for (const prop of all) {
      const declarations = prop.declarations ?? [];
      const propType = checker
        .typeToString(
          checker.getTypeOfSymbolAtLocation(prop, declaration),
          declaration,
          TypeFormatFlags.NoTruncation,
        )
        .replace(/\s+/g, " ")
        .replace(/ \| undefined$/, "");

      if (prop.name === "ref") {
        element = /Ref<(\w+)>/.exec(propType)?.[1];
        continue;
      }
      // A mapped variant prop has no declaration at all, and it is the kit's own.
      const own =
        declarations.length === 0 || declarations.some((d) => !isForeign(d));
      if (!own && prop.name !== "className") continue;

      const tagged = prop
        .getJsDocTags(checker)
        .find((tag) => tag.name === "default");
      const fallback = defaults.get(prop.name) ?? variants.get(prop.name);
      props.push({
        name: prop.name,
        type: propType,
        required: !(prop.flags & SymbolFlags.Optional),
        default: tagged ? (tagged.text ?? "") : fallback,
        description:
          docOf(prop, checker) || (FALLBACK_DESCRIPTION[prop.name] ?? ""),
      });
    }

    const slots = [
      ...new Set(
        [
          ...body
            .getText()
            .matchAll(/["']?data-slot["']?\s*[:=]\s*"([a-z0-9-]+)"/g),
        ].map((match) => match[1] ?? ""),
      ),
    ];

    owner.parts.push({
      name: exported.name,
      description,
      props,
      slots,
      // Only when the DOM attributes really are accepted, not for every forwarded ref.
      element: all.length - props.length > 40 ? element : undefined,
    });
  }

  for (const component of components.values()) {
    /* The root is the part named after the component; it leads, the rest keep the
       order the barrel exports them in. */
    const leads = (part: ApiPart) =>
      part.name === component.name ||
      // A component with no part of its own name is entered through its provider.
      part.name === `${component.name}Provider`;
    component.parts.sort((a, b) => Number(leads(b)) - Number(leads(a)));
    component.summary = firstSentence(
      component.parts.find((part) => part.description)?.description ?? "",
    );
  }

  const pkg = JSON.parse(
    readFileSync(path.join(root, "package.json"), "utf8"),
  ) as { version: string };

  return { version: pkg.version, components: [...components.values()], shared };
}
