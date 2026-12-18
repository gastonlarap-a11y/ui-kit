import { Button, Tabs, TabsList, TabsPanel, TabsTab } from "@galarap/ui";

export function TabsSegmentedExample() {
  return (
    <Tabs defaultValue="list" className="max-w-md">
      <div className="flex items-center gap-2">
        <TabsList variant="segmented" aria-label="View">
          <TabsTab value="list">List</TabsTab>
          <TabsTab value="board">Board</TabsTab>
          <TabsTab value="calendar">Calendar</TabsTab>
        </TabsList>
        <Button variant="outline">Filter</Button>
      </div>
      <TabsPanel value="list">Every task, one per row.</TabsPanel>
      <TabsPanel value="board">The same tasks, by status.</TabsPanel>
      <TabsPanel value="calendar">The same tasks, by due date.</TabsPanel>
    </Tabs>
  );
}
