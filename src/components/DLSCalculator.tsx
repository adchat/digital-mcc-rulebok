import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";
import { Keyboard } from "@/components/ui/keyboard";

type InputField = "team1Runs" | "team1Overs" | "team2Overs" | "wicketsLost";

const DLSCalculator = () => {
  const [team1Runs, setTeam1Runs] = useState(250);
  const [team1Overs, setTeam1Overs] = useState(50);
  const [team2Overs, setTeam2Overs] = useState(40);
  const [wicketsLost, setWickletsLost] = useState(3);
  const [revisedTarget, setRevisedTarget] = useState<number | null>(null);
  const [activeInput, setActiveInput] = useState<InputField | null>(null);
  const inputRefs = {
    team1Runs: useRef<HTMLInputElement>(null),
    team1Overs: useRef<HTMLInputElement>(null),
    team2Overs: useRef<HTMLInputElement>(null),
    wicketsLost: useRef<HTMLInputElement>(null),
  };

  const calculateDLS = () => {
    const resourcePercentage = ((team2Overs / 50) * (1 - (wicketsLost / 10))) * 100;
    const target = Math.floor((team1Runs * resourcePercentage) / 100) + 1;
    setRevisedTarget(target);
  };

  const handleKeyboardInput = (key: string) => {
    if (!activeInput) return;
    const setters = {
      team1Runs: setTeam1Runs,
      team1Overs: setTeam1Overs,
      team2Overs: setTeam2Overs,
      wicketsLost: setWickletsLost,
    };
    const getters = { team1Runs, team1Overs, team2Overs, wicketsLost };
    const currentValue = getters[activeInput].toString();
    const newValue = currentValue === "0" ? key : currentValue + key;
    setters[activeInput](parseFloat(newValue) || 0);
  };

  const handleKeyboardDelete = () => {
    if (!activeInput) return;
    const setters = {
      team1Runs: setTeam1Runs,
      team1Overs: setTeam1Overs,
      team2Overs: setTeam2Overs,
      wicketsLost: setWickletsLost,
    };
    const getters = { team1Runs, team1Overs, team2Overs, wicketsLost };
    const currentValue = getters[activeInput].toString();
    const newValue = currentValue.slice(0, -1);
    setters[activeInput](parseFloat(newValue) || 0);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          DLS Calculator
        </CardTitle>
        <CardDescription>
          Calculate revised targets using Duckworth-Lewis-Stern method
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Team 1 Runs</Label>
            <Input 
              ref={inputRefs.team1Runs}
              type="number" 
              value={team1Runs} 
              onChange={(e) => setTeam1Runs(Number(e.target.value))}
              onFocus={() => setActiveInput("team1Runs")}
            />
          </div>
          <div className="space-y-2">
            <Label>Team 1 Overs</Label>
            <Input 
              ref={inputRefs.team1Overs}
              type="number" 
              value={team1Overs} 
              onChange={(e) => setTeam1Overs(Number(e.target.value))}
              onFocus={() => setActiveInput("team1Overs")}
            />
          </div>
          <div className="space-y-2">
            <Label>Team 2 Overs Available</Label>
            <Input 
              ref={inputRefs.team2Overs}
              type="number" 
              value={team2Overs} 
              onChange={(e) => setTeam2Overs(Number(e.target.value))}
              onFocus={() => setActiveInput("team2Overs")}
            />
          </div>
          <div className="space-y-2">
            <Label>Wickets Lost</Label>
            <Input 
              ref={inputRefs.wicketsLost}
              type="number" 
              value={wicketsLost} 
              onChange={(e) => setWickletsLost(Number(e.target.value))}
              onFocus={() => setActiveInput("wicketsLost")}
            />
          </div>
        </div>
        <Button onClick={calculateDLS} className="w-full">Calculate Target</Button>
        {revisedTarget && (
          <Card className="bg-primary/5">
            <CardContent className="pt-6 text-center">
              <p className="text-sm text-muted-foreground mb-2">Revised Target</p>
              <p className="text-4xl font-bold text-primary">{revisedTarget}</p>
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
  );
};

export default DLSCalculator;
