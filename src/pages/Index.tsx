import { useState, useCallback } from "react";
import { Download, Upload, Wifi, Activity } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import SpeedGauge from "@/components/SpeedGauge";
import TestButton from "@/components/TestButton";
import StatCard from "@/components/StatCard";
import {
  startConcurrentTest,
  testDownloadSpeed,
} from "@/services/internetSpeed";

const Index = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [testComplete, setTestComplete] = useState(false);
  const [downloadSpeed, setDownloadSpeed] = useState(0);
  const [uploadSpeed, setUploadSpeed] = useState(0);
  const [ping, setPing] = useState(0);
  const [jitter, setJitter] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<
    "idle" | "download" | "upload"
  >("idle");

  const simulateTest = useCallback(async () => {
    setIsRunning(true);
    setTestComplete(false);
    setCurrentPhase("download");

    // Simulate download test
    setTimeout(async () => {
      const download = await startConcurrentTest();
      setDownloadSpeed(Number(download ?? 0));
      setCurrentPhase("upload");

      // Simulate upload test
      setTimeout(() => {
        const upload = Math.floor(Math.random() * 200) + 50;
        setUploadSpeed(upload);
        setPing(Math.floor(Math.random() * 30) + 5);
        setJitter(Math.floor(Math.random() * 10) + 1);
        setIsRunning(false);
        setTestComplete(true);
        setCurrentPhase("idle");
      }, 2500);
    }, 2500);
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(var(--neon-cyan)/0.1)_0%,_transparent_50%)]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl" />

      <ThemeToggle />

      <main className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Wifi className="w-8 h-8 text-primary" />
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Speed<span className="text-primary text-glow">Test</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-sm tracking-wide">
            Test your internet connection speed
          </p>
        </div>

        {/* Speed Gauges */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-12">
          <SpeedGauge
            speed={downloadSpeed}
            maxSpeed={500}
            isAnimating={isRunning && currentPhase === "download"}
            label="Download"
          />
          <SpeedGauge
            speed={uploadSpeed}
            maxSpeed={250}
            isAnimating={isRunning && currentPhase === "upload"}
            label="Upload"
          />
        </div>
        <div className="mb-12">
          <TestButton onClick={simulateTest} isRunning={isRunning} />
        </div>
        {testComplete && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl w-full">
            <StatCard
              icon={Download}
              label="Download"
              value={downloadSpeed}
              unit="Mbps"
              delay={0}
            />
            <StatCard
              icon={Upload}
              label="Upload"
              value={uploadSpeed}
              unit="Mbps"
              delay={100}
            />
            <StatCard
              icon={Activity}
              label="Ping"
              value={ping}
              unit="ms"
              delay={200}
            />
            <StatCard
              icon={Wifi}
              label="Jitter"
              value={jitter}
              unit="ms"
              delay={300}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
