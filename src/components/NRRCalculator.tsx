import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calculator } from "lucide-react";
import { Keyboard } from "@/components/ui/keyboard";

interface MatchData {
  runsScored: number;
  oversFaced: number;
  runsConceded: number;
  oversBowled: number;
}

const NRRCalculator = () => {
  const [matchData, setMatchData] = useState<MatchData>({
    runsScored: 0,
    oversFaced: 0,
    runsConceded: 0,
    oversBowled: 0,
  });
  const [nrr, setNrr] = useState<number | null>(null);
  const [activeInput, setActiveInput] = useState<keyof MatchData | null>(null);
  const inputRefs = {
    runsScored: useRef<HTMLInputElement>(null),
    oversFaced: useRef<HTMLInputElement>(null),
    runsConceded: useRef<HTMLInputElement>(null),
    oversBowled: useRef<HTMLInputElement>(null),
  };

  const calculateNRR = () => {
    const runRate = matchData.oversFaced > 0 ? matchData.runsScored / matchData.oversFaced : 0;
    const concededRate = matchData.oversBowled > 0 ? matchData.runsConceded / matchData.oversBowled : 0;
    const calculatedNRR = runRate - concededRate;
    setNrr(calculatedNRR);
  };

  const handleKeyboardInput = (key: string) => {
    if (activeInput) {
      const currentValue = matchData[activeInput].toString();
      const newValue = currentValue === "0" ? key : currentValue + key;
      setMatchData({ ...matchData, [activeInput]: parseFloat(newValue) || 0 });
    }
  };

  const handleKeyboardDelete = () => {
    if (activeInput) {
      const currentValue = matchData[activeInput].toString();
      const newValue = currentValue.slice(0, -1);
      setMatchData({ ...matchData, [activeInput]: parseFloat(newValue) || 0 });
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Net Run Rate Calculator
          </CardTitle>
          <CardDescription>
            Calculate your team's net run rate across matches
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="runsScored">Runs Scored</Label>
              <Input
                ref={inputRefs.runsScored}
                id="runsScored"
                type="number"
                value={matchData.runsScored || ""}
                onChange={(e) => setMatchData({ ...matchData, runsScored: parseFloat(e.target.value) || 0 })}
                onFocus={() => setActiveInput("runsScored")}
                placeholder="0"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="oversFaced">Overs Faced</Label>
              <Input
                ref={inputRefs.oversFaced}
                id="oversFaced"
                type="number"
                step="0.1"
                value={matchData.oversFaced || ""}
                onChange={(e) => setMatchData({ ...matchData, oversFaced: parseFloat(e.target.value) || 0 })}
                onFocus={() => setActiveInput("oversFaced")}
                placeholder="0.0"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="runsConceded">Runs Conceded</Label>
              <Input
                ref={inputRefs.runsConceded}
                id="runsConceded"
                type="number"
                value={matchData.runsConceded || ""}
                onChange={(e) => setMatchData({ ...matchData, runsConceded: parseFloat(e.target.value) || 0 })}
                onFocus={() => setActiveInput("runsConceded")}
                placeholder="0"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="oversBowled">Overs Bowled</Label>
              <Input
                ref={inputRefs.oversBowled}
                id="oversBowled"
                type="number"
                step="0.1"
                value={matchData.oversBowled || ""}
                onChange={(e) => setMatchData({ ...matchData, oversBowled: parseFloat(e.target.value) || 0 })}
                onFocus={() => setActiveInput("oversBowled")}
                placeholder="0.0"
              />
            </div>
          </div>

          <Button onClick={calculateNRR} className="w-full">
            Calculate NRR
          </Button>

          {nrr !== null && (
            <Card className="bg-primary/5">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">Net Run Rate</p>
                  <p className="text-4xl font-bold text-primary">
                    {nrr >= 0 ? "+" : ""}{nrr.toFixed(3)}
                  </p>
                </div>
                <div className="mt-4 text-xs text-muted-foreground">
                  <p className="font-semibold mb-1">Formula:</p>
                  <p>(Runs Scored / Overs Faced) - (Runs Conceded / Overs Bowled)</p>
                  <p className="mt-2">
                    = ({matchData.runsScored} / {matchData.oversFaced}) - ({matchData.runsConceded} / {matchData.oversBowled})
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
        <Keyboard
          type="numeric"
          onKeyPress={handleKeyboardInput}
          onDelete={handleKeyboardDelete}
        />
      </Card>
    </div>
  );
};

export default NRRCalculator;
