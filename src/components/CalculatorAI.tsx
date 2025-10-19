import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Calculator } from "lucide-react";
import { Keyboard } from "@/components/ui/keyboard";

const CalculatorAI = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);

  const calculate = async () => {
    if (!input.trim()) return;
    
    setLoading(true);
    const prompt = `Calculate this: ${input}. Provide only the numerical answer with a brief explanation.`;

    try {
      const { data, error } = await supabase.functions.invoke("cricket-assistant", {
        body: { messages: [{ role: "user", content: prompt }] }
      });

      if (error) throw error;
      setResult(data.response);
    } catch (error) {
      toast({ title: "Error", description: "Failed to calculate", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          Calculator AI
        </CardTitle>
        <CardDescription>
          Describe any calculation in natural language
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., What is 15% of 250?"
            onKeyDown={(e) => e.key === "Enter" && calculate()}
          />
          <Button onClick={calculate} disabled={loading} size="icon">
            <Calculator className="h-4 w-4" />
          </Button>
        </div>
        {result && (
          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <div className="whitespace-pre-wrap text-sm">{result}</div>
            </CardContent>
          </Card>
        )}
      </CardContent>
      <Keyboard
        type="full"
        onKeyPress={(key) => setInput(prev => prev + key)}
        onDelete={() => setInput(prev => prev.slice(0, -1))}
        onEnter={calculate}
      />
    </Card>
  );
};

export default CalculatorAI;
