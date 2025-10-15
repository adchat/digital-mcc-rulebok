import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Law {
  number: number;
  title: string;
  description: string;
  details?: string[];
}

interface LawDetailProps {
  law: Law | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LawDetail = ({ law, open, onOpenChange }: LawDetailProps) => {
  if (!law) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            Law {law.number}: {law.title}
          </DialogTitle>
          <DialogDescription className="text-base">
            {law.description}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-4">
          <div className="space-y-4">
            {law.details && law.details.length > 0 ? (
              law.details.map((detail, index) => (
                <div key={index} className="text-sm">
                  <p className="leading-relaxed">{detail}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                Full details for this law are available in the official MCC Laws of Cricket handbook.
              </p>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default LawDetail;
