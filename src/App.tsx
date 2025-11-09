import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import SelectTab from '@/components/SelectTab'
import ModalDrawerTab from '@/components/ModalDrawerTab'

function App() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Tabs defaultValue="select" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="select">Select Component</TabsTrigger>
          <TabsTrigger value="modals">Modals & Drawers</TabsTrigger>
        </TabsList>

        <TabsContent value="select" className="mt-4">
          <SelectTab />
        </TabsContent>

        <TabsContent value="modals" className="mt-4">
          <ModalDrawerTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default App