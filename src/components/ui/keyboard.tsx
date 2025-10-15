import { Button } from "@/components/ui/button";
import { Delete } from "lucide-react";

interface KeyboardProps {
  onKeyPress: (key: string) => void;
  onDelete: () => void;
  onEnter?: () => void;
  type?: "numeric" | "full";
}

export const Keyboard = ({ onKeyPress, onDelete, onEnter, type = "numeric" }: KeyboardProps) => {
  const numericKeys = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    [".", "0", "⌫"]
  ];

  const fullKeyboard = [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["z", "x", "c", "v", "b", "n", "m"],
    ["space", ".", ",", "?", "!"]
  ];

  const handleKeyClick = (key: string) => {
    if (key === "⌫") {
      onDelete();
    } else if (key === "↵" && onEnter) {
      onEnter();
    } else if (key === "space") {
      onKeyPress(" ");
    } else {
      onKeyPress(key);
    }
  };

  if (type === "numeric") {
    return (
      <div className="border-t bg-card p-4">
        <div className="mx-auto max-w-xs space-y-2">
          {numericKeys.map((row, rowIndex) => (
            <div key={rowIndex} className="flex gap-2 justify-center">
              {row.map((key) => (
                <Button
                  key={key}
                  variant={key === "⌫" ? "destructive" : "outline"}
                  className="h-12 flex-1 text-lg font-semibold"
                  onClick={() => handleKeyClick(key)}
                  type="button"
                >
                  {key === "⌫" ? <Delete className="h-5 w-5" /> : key}
                </Button>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="border-t bg-card p-2">
      <div className="mx-auto max-w-2xl space-y-1">
        {fullKeyboard.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1 justify-center">
            {row.map((key) => (
              <Button
                key={key}
                variant="outline"
                className={`h-10 text-sm font-medium ${
                  key === "space" ? "flex-[3]" : "flex-1"
                }`}
                onClick={() => handleKeyClick(key)}
                type="button"
              >
                {key === "space" ? "space" : key}
              </Button>
            ))}
          </div>
        ))}
        <div className="flex gap-1 justify-center">
          <Button
            variant="destructive"
            className="h-10 flex-1 text-sm"
            onClick={onDelete}
            type="button"
          >
            <Delete className="h-4 w-4" />
          </Button>
          {onEnter && (
            <Button
              variant="default"
              className="h-10 flex-[2] text-sm"
              onClick={onEnter}
              type="button"
            >
              Send ↵
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
