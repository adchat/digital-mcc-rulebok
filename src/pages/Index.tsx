import { useState } from "react";
import Header from "@/components/Header";
import LawCard from "@/components/LawCard";
import LawDetail from "@/components/LawDetail";
import CricketAI from "@/components/CricketAI";
import NRRCalculator from "@/components/NRRCalculator";
import DLSCalculator from "@/components/DLSCalculator";
import SituationAnalyzer from "@/components/SituationAnalyzer";
import CalculatorAI from "@/components/CalculatorAI";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cricketLaws } from "@/data/cricketLaws";
import { Users, Flag, Target, Shield, Trophy, AlertCircle, Ruler, Circle } from "lucide-react";
import heroImage from "@/assets/cricket-hero.jpg";

const lawIcons: { [key: number]: React.ReactNode } = {
  1: <Users className="h-6 w-6" />,
  2: <Flag className="h-6 w-6" />,
  3: <Target className="h-6 w-6" />,
  4: <Circle className="h-6 w-6" />,
  5: <Ruler className="h-6 w-6" />,
  6: <Shield className="h-6 w-6" />,
  7: <Ruler className="h-6 w-6" />,
  8: <Trophy className="h-6 w-6" />,
};

const oldLaws = [
  {
    number: 1,
    title: "The Players",
    description: "Regulations concerning team composition, substitutes, and player conduct during the match.",
    icon: <Users className="h-6 w-6" />
  },
  {
    number: 2,
    title: "The Umpires",
    description: "Powers, duties, and responsibilities of on-field umpires and match officials.",
    icon: <Flag className="h-6 w-6" />
  },
  {
    number: 3,
    title: "The Scorers",
    description: "Guidelines for recording runs, dismissals, and maintaining accurate match records.",
    icon: <Target className="h-6 w-6" />
  },
  {
    number: 4,
    title: "The Ball",
    description: "Specifications for cricket ball weight, size, condition, and replacement protocols.",
    icon: <Circle className="h-6 w-6" />
  },
  {
    number: 5,
    title: "The Bat",
    description: "Regulations governing bat dimensions, materials, and permissible modifications.",
    icon: <Ruler className="h-6 w-6" />
  },
  {
    number: 6,
    title: "The Pitch",
    description: "Standards for pitch preparation, dimensions, and maintenance during play.",
    icon: <Shield className="h-6 w-6" />
  },
  {
    number: 7,
    title: "The Creases",
    description: "Specifications for batting, bowling, and return crease markings and dimensions.",
    icon: <Ruler className="h-6 w-6" />
  },
  {
    number: 8,
    title: "The Wickets",
    description: "Regulations for stump and bail dimensions, placement, and putting down protocols.",
    icon: <Trophy className="h-6 w-6" />
  },
  {
    number: 16,
    title: "The Result",
    description: "Determining match outcomes including wins, ties, draws, and no results.",
    icon: <Trophy className="h-6 w-6" />
  },
  {
    number: 24,
    title: "No Ball",
    description: "Circumstances constituting a no ball and associated penalties and procedures.",
    icon: <AlertCircle className="h-6 w-6" />
  },
  {
    number: 28,
    title: "The Fielder",
    description: "Restrictions on fielder positioning, conduct, and protective equipment usage.",
    icon: <Shield className="h-6 w-6" />
  },
  {
    number: 42,
    title: "Fair and Unfair Play",
    description: "Standards of conduct, spirit of cricket, and penalties for unfair play.",
    icon: <Flag className="h-6 w-6" />
  }
];

const Index = () => {
  const [selectedLaw, setSelectedLaw] = useState<typeof cricketLaws[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleLawClick = (law: typeof cricketLaws[0]) => {
    setSelectedLaw(law);
    setIsDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Cricket pitch and stumps" 
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 to-background"></div>
        </div>
        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary md:text-6xl">
              The Laws of Cricket
            </h1>
            <p className="mb-8 text-lg text-foreground/90 md:text-xl">
              The official rulebook maintained by the Marylebone Cricket Club (MCC), 
              governing the game of cricket worldwide since 1788.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="rounded-full bg-card px-6 py-2 text-sm font-medium shadow-md">
                42 Official Laws
              </span>
              <span className="rounded-full bg-card px-6 py-2 text-sm font-medium shadow-md">
                Updated 2024
              </span>
              <span className="rounded-full bg-card px-6 py-2 text-sm font-medium shadow-md">
                Global Standard
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-16">
        <Tabs defaultValue="laws" className="w-full">
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-6 mb-8">
            <TabsTrigger value="laws">📖 Laws</TabsTrigger>
            <TabsTrigger value="ai">🤖 AI</TabsTrigger>
            <TabsTrigger value="nrr">📊 NRR</TabsTrigger>
            <TabsTrigger value="dls">📈 DLS</TabsTrigger>
            <TabsTrigger value="analyzer">🎯 Analyzer</TabsTrigger>
            <TabsTrigger value="calculator">🧮 Calc</TabsTrigger>
          </TabsList>

          <TabsContent value="laws">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-primary">All 42 Laws of Cricket</h2>
              <p className="text-muted-foreground">Comprehensive regulations covering every aspect of the game</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cricketLaws.map((law) => (
                <LawCard
                  key={law.number}
                  number={law.number}
                  title={law.title}
                  description={law.description}
                  icon={lawIcons[law.number] || <Shield className="h-6 w-6" />}
                  onClick={() => handleLawClick(law)}
                />
              ))}
            </div>
            <LawDetail 
              law={selectedLaw} 
              open={isDialogOpen} 
              onOpenChange={setIsDialogOpen} 
            />
          </TabsContent>

          <TabsContent value="ai">
            <CricketAI />
          </TabsContent>

          <TabsContent value="nrr">
            <NRRCalculator />
          </TabsContent>

          <TabsContent value="dls">
            <DLSCalculator />
          </TabsContent>

          <TabsContent value="analyzer">
            <SituationAnalyzer />
          </TabsContent>

          <TabsContent value="calculator">
            <CalculatorAI />
          </TabsContent>
        </Tabs>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 MCC Cricket Rulebook. All rights reserved.</p>
          <p className="mt-2">Marylebone Cricket Club - Lords Cricket Ground, London</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
