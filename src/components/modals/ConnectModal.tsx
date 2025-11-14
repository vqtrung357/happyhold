import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectModal: React.FC<ConnectModalProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black/50 backdrop-blur-md border-orange-500/50 max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-white">Connect Wallet</DialogTitle>
          <DialogDescription className="text-center text-gray-400 pt-2">
            Demo only — no real connections will be made.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4 flex flex-col gap-4">
          <Button variant="outline" className="w-full bg-transparent border-orange-500/50 hover:bg-orange-500/10 text-white">Connect Wallet</Button>
          <Button variant="outline" className="w-full bg-transparent border-orange-500/50 hover:bg-orange-500/10 text-white">Connect X</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};