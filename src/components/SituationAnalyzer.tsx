import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Target } from "lucide-react";
import { Keyboard } from "@/components/ui/keyboard";

const SituationAnalyzer = () => {
  const [situation, setSituation] = useState("");
  const [currentScore, setCurrentScore] = useState("");
  const [overs, setOvers] = useState("");
  const [wickets, setWickets] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const analyzeSituation = async () => {
    if (!situation.trim() && !currentScore) {
      toast({ title: "Error", description: "Please provide match details", variant: "destructive" });
      return;
    }

    setLoading(true);
    const prompt = `
Match Situation:
${situation}
${currentScore ? `Current Score: ${currentScore}` : ''}
${overs ? `Overs: ${overs}` : ''}
${wickets ? `Wickets: ${wickets}` : ''}

Analyze this cricket match situation and provide strategic insights.`;

    try {
      const { data, error } = await supabase.functions.invoke("cricket-assistant", {
        body: { messages: [{ role: "user", content: prompt }] }
      });

      if (error) throw error;
      setAnalysis(data.response);
    } catch (error) {
      toast({ title: "Error", description: "Failed to analyze situation", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          Match Situation Analyzer
        </CardTitle>
        <CardDescription>
          Analyze cricket match situations and get strategic insights
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="situation">Describe the Match Situation</Label>
          <Textarea
            ref={textareaRef}
            id="situation"
            value={situation}
            onChange={(e) => setSituation(e.target.value)}
            placeholder="e.g., Chasing 280 in 50 overs, pitch offering turn..."
            rows={3}
          />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="score">Current Score</Label>
            <Input
              id="score"
              value={currentScore}
              onChange={(e) => setCurrentScore(e.target.value)}
              placeholder="e.g., 145/3"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="overs">Overs</Label>
            <Input
              id="overs"
              value={overs}
              onChange={(e) => setOvers(e.target.value)}
              placeholder="e.g., 25.4"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="wickets">Wickets Lost</Label>
            <Input
              id="wickets"
              value={wickets}
              onChange={(e) => setWickets(e.target.value)}
              placeholder="e.g., 3"
            />
          </div>
        </div>
        <Button onClick={analyzeSituation} disabled={loading} className="w-full">
          {loading ? "Analyzing..." : "Analyze Situation"}
        </Button>
        {analysis && (
          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <div className="whitespace-pre-wrap text-sm">{analysis}</div>
            </CardContent>
          </Card>
        )}
      </CardContent>
      <Keyboard
        type="full"
        onKeyPress={(key) => setSituation(prev => prev + key)}
        onDelete={() => setSituation(prev => prev.slice(0, -1))}
        onEnter={analyzeSituation}
      />
    </Card>
  );
};

export default SituationAnalyzer;
