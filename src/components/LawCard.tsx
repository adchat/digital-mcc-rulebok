import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

interface LawCardProps {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const LawCard = ({ number, title, description, icon, onClick }: LawCardProps) => {
  return (
    <Card className="group cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02]" onClick={onClick}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-3 text-primary">
              {icon}
            </div>
            <div>
              <CardTitle className="text-xl">Law {number}</CardTitle>
              <CardDescription className="mt-1 font-semibold text-foreground">{title}</CardDescription>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default LawCard;
