import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Plus, Minus, Play, Square, RotateCcw } from "lucide-react";

interface Profile {
  id: number;
  nom: string;
  age: number;
  profession: string;
  revenus: string;
  objectifs: string;
}

interface Product {
  id: number;
  nom: string;
  description: string;
  taux: string;
  avantages: string;
}

interface GameData {
  profiles: Profile[];
  products: Product[];
}

const Index = () => {
  const [gameData, setGameData] = useState<GameData>({ profiles: [], products: [] });
  const [currentProfile, setCurrentProfile] = useState<Profile | null>(null);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [teamAScore, setTeamAScore] = useState(0);
  const [teamBScore, setTeamBScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerProgress, setTimerProgress] = useState(100);

  // Charger les données depuis data.json
  useEffect(() => {
    fetch('/data.json')
      .then(response => response.json())
      .then((data: GameData) => {
        setGameData(data);
        // Charger un profil et produit initial
        if (data.profiles.length > 0 && data.products.length > 0) {
          setCurrentProfile(data.profiles[0]);
          setCurrentProduct(data.products[0]);
        }
      })
      .catch(error => console.error('Erreur lors du chargement des données:', error));
  }, []);

  // Gestion du timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          const newTime = prev - 1;
          setTimerProgress((newTime / 60) * 100);
          if (newTime === 0) {
            setIsTimerRunning(false);
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  const startTimer = () => {
    setIsTimerRunning(true);
  };

  const stopTimer = () => {
    setIsTimerRunning(false);
  };

  const resetTimer = () => {
    setTimeLeft(60);
    setTimerProgress(100);
    setIsTimerRunning(false);
  };

  const newRound = () => {
    if (gameData.profiles.length > 0 && gameData.products.length > 0) {
      const randomProfile = gameData.profiles[Math.floor(Math.random() * gameData.profiles.length)];
      const randomProduct = gameData.products[Math.floor(Math.random() * gameData.products.length)];
      setCurrentProfile(randomProfile);
      setCurrentProduct(randomProduct);
      resetTimer();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen gradient-horizon p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-white mb-2 animate-pulse-glow">
          🏦 BANK BATTLE
        </h1>
        <p className="text-white/80 text-lg">
          Battle entre conseillers bancaires - Qui trouvera la meilleure solution ?
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scoreboard Équipe A */}
        <div className="space-y-4">
          <Card className="gradient-orange shadow-orange">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-white">
                🔥 ÉQUIPE A
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="text-6xl font-bold text-white">
                {teamAScore}
              </div>
              <div className="flex justify-center gap-2">
                <Button
                  onClick={() => setTeamAScore(prev => Math.max(0, prev - 1))}
                  variant="outline"
                  size="sm"
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => setTeamAScore(prev => prev + 1)}
                  variant="outline"
                  size="sm"
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Timer */}
          <Card className="shadow-glow">
            <CardHeader className="text-center">
              <CardTitle className="text-xl font-bold">
                ⏱️ TIMER
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">
                  {formatTime(timeLeft)}
                </div>
                <Progress 
                  value={timerProgress} 
                  className="h-4 timer-bar"
                />
              </div>
              <div className="flex justify-center gap-2">
                <Button
                  onClick={startTimer}
                  disabled={isTimerRunning || timeLeft === 0}
                  className="bg-green-500 hover:bg-green-600"
                >
                  <Play className="h-4 w-4 mr-1" />
                  Start
                </Button>
                <Button
                  onClick={stopTimer}
                  disabled={!isTimerRunning && timeLeft > 0}
                  variant="destructive"
                >
                  <Square className="h-4 w-4 mr-1" />
                  Stop
                </Button>
                <Button
                  onClick={resetTimer}
                  variant="outline"
                >
                  <RotateCcw className="h-4 w-4 mr-1" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Zone Centrale - Profil Client et Produit */}
        <div className="space-y-6">
          {/* Profil Client */}
          {currentProfile && (
            <Card className="shadow-glow bg-white/95 backdrop-blur">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-gray-800">
                  👤 PROFIL CLIENT
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    {currentProfile.nom}
                  </h3>
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {currentProfile.age} ans
                  </Badge>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="font-semibold text-gray-700">Profession:</span>
                    <p className="text-gray-600">{currentProfile.profession}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Revenus:</span>
                    <p className="text-gray-600">{currentProfile.revenus}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Objectifs:</span>
                    <p className="text-gray-600">{currentProfile.objectifs}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Produit Bancaire */}
          {currentProduct && (
            <Card className="shadow-glow bg-white/95 backdrop-blur">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-gray-800">
                  🏛️ PRODUIT BANCAIRE
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-secondary mb-2">
                    {currentProduct.nom}
                  </h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="font-semibold text-gray-700">Description:</span>
                    <p className="text-gray-600">{currentProduct.description}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Taux:</span>
                    <p className="text-gray-600 font-bold text-green-600">{currentProduct.taux}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Avantages:</span>
                    <p className="text-gray-600">{currentProduct.avantages}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Bouton Nouvelle Manche */}
          <div className="text-center">
            <Button
              onClick={newRound}
              className="text-lg px-8 py-4 gradient-horizon text-white shadow-glow hover:scale-105 transition-smooth"
            >
              🎲 NOUVELLE MANCHE
            </Button>
          </div>
        </div>

        {/* Scoreboard Équipe B */}
        <div className="space-y-4">
          <Card className="gradient-blue shadow-blue">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-white">
                ⚡ ÉQUIPE B
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="text-6xl font-bold text-white">
                {teamBScore}
              </div>
              <div className="flex justify-center gap-2">
                <Button
                  onClick={() => setTeamBScore(prev => Math.max(0, prev - 1))}
                  variant="outline"
                  size="sm"
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => setTeamBScore(prev => prev + 1)}
                  variant="outline"
                  size="sm"
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Score Total */}
          <Card className="shadow-glow">
            <CardHeader className="text-center">
              <CardTitle className="text-xl font-bold">
                🏆 SCORE TOTAL
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-2xl font-bold">
                <span className="text-orange-500">{teamAScore}</span>
                <span className="mx-4">-</span>
                <span className="text-blue-500">{teamBScore}</span>
              </div>
              {teamAScore !== teamBScore && (
                <div className="mt-2">
                  <Badge 
                    variant={teamAScore > teamBScore ? "default" : "secondary"}
                    className={teamAScore > teamBScore ? "bg-orange-500" : "bg-blue-500"}
                  >
                    {teamAScore > teamBScore ? "🔥 Équipe A mène" : "⚡ Équipe B mène"}
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;