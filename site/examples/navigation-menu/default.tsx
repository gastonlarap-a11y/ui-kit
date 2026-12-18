import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@galarap/ui";

const PRODUCTS = [
  {
    href: "#analytics",
    title: "Analytics",
    text: "Traffic and conversions at a glance.",
  },
  {
    href: "#automations",
    title: "Automations",
    text: "Run a workflow on any event.",
  },
  {
    href: "#reports",
    title: "Reports",
    text: "Scheduled exports for your team.",
  },
];

export function NavigationMenuExample() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent className="w-80">
            {PRODUCTS.map((product) => (
              <NavigationMenuLink key={product.href} href={product.href}>
                <span className="font-medium">{product.title}</span>
                <span className="text-fg-muted">{product.text}</span>
              </NavigationMenuLink>
            ))}
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="#docs">Documentation</NavigationMenuLink>
            <NavigationMenuLink href="#changelog">Changelog</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#pricing" active>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
