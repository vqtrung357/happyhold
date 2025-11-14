import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ImageWithFallback } from "@/components/ImageWithFallback";

interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QrModal: React.FC<QrModalProps> = ({ isOpen, onClose }) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black/50 backdrop-blur-md border-orange-500/50 max-w-xs p-8">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-white">Download Happy Hold</DialogTitle>
        </DialogHeader>
        <div className="mt-4 flex flex-col items-center gap-4">
          <ImageWithFallback
            src="/assets/qr/qr-download.png"
            alt="Download QR Code"
            fallbackText="QR not provided yet"
            className="w-64 h-64 rounded-lg object-cover"
          />
          <p className="text-gray-400 text-center">Scan to install Happy Hold.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};