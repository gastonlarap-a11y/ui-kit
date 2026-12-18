import { Tabs, TabsList, TabsPanel, TabsTab } from "@galarap/ui";

export function TabsWithDisabledTabExample() {
  return (
    <Tabs defaultValue="overview" className="max-w-md">
      <TabsList>
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="audit" disabled>
          Audit log
        </TabsTab>
      </TabsList>
      <TabsPanel value="overview">Available on every plan.</TabsPanel>
      <TabsPanel value="audit">Enterprise only.</TabsPanel>
    </Tabs>
  );
}
