import { Tabs, TabsList, TabsPanel, TabsTab } from "@galarap/ui";

export function TabsExample() {
  return (
    <Tabs defaultValue="overview" className="max-w-md">
      <TabsList>
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="usage">Usage</TabsTab>
        <TabsTab value="billing">Billing</TabsTab>
      </TabsList>
      <TabsPanel value="overview">
        Everything at a glance for this project.
      </TabsPanel>
      <TabsPanel value="usage">
        Requests, bandwidth and build minutes this month.
      </TabsPanel>
      <TabsPanel value="billing">Invoices and payment method.</TabsPanel>
    </Tabs>
  );
}
