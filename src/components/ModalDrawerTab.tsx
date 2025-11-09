import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function ModalDrawerTab() {
  const [modalSelectValue, setModalSelectValue] = useState('');
  const [drawerSelectValue, setDrawerSelectValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const options = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
    { value: 'option4', label: 'Option 4' },
  ];

  return (
    <div className="p-4 border rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Modals & Drawers with Select</h2>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button variant="default">Open Modal</Button>
            </DialogTrigger>
            <DialogContent className="h-[50vh] min-h-[50vh]">
              <DialogHeader>
                <DialogTitle className="sr-only">Modal with Select</DialogTitle>
              </DialogHeader>
              <div className="py-4 h-full flex flex-col">
                <label className="block text-sm font-medium mb-2">
                  Select an option:
                </label>
                <Select value={modalSelectValue} onValueChange={setModalSelectValue}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="mt-2 text-sm text-gray-600">
                  Selected value: {modalSelectValue || 'None'}
                </p>
              </div>
            </DialogContent>
          </Dialog>

          <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
            <DrawerTrigger asChild>
              <Button variant="outline">Open Drawer</Button>
            </DrawerTrigger>
            <DrawerContent className="h-[50vh] min-h-[50vh]">
              <DrawerHeader>
                <DrawerTitle className="sr-only">Drawer with Select</DrawerTitle>
              </DrawerHeader>
              <div className="p-4 h-full flex flex-col">
                <label className="block text-sm font-medium mb-2">
                  Select an option:
                </label>
                <Select value={drawerSelectValue} onValueChange={setDrawerSelectValue}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="mt-2 text-sm text-gray-600">
                  Selected value: {drawerSelectValue || 'None'}
                </p>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </div>
  );
}