import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sun, Moon, Brain, TrendingDown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useThemeStore } from "@/store/themeStore";
import { useCountUp } from "@/hooks/useCountUp";

export const Landing = () => {
  const { isDark, toggleTheme } = useThemeStore();

  const wasteReduced = useCountUp(40);
  const accuracy = useCountUp(95);
  const users = useCountUp(2500);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Detection",
      description:
        "Advanced computer vision detects food items and evaluates freshness in real-time.",
    },
    {
      icon: TrendingDown,
      title: "Predictive Expiry Engine",
      description:
        "Get intelligent spoilage predictions and reduce waste before it happens.",
    },
    {
      icon: Zap,
      title: "Waste Intelligence",
      description:
        "Track savings, reduce CO₂ impact, and optimize your grocery decisions.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold tracking-tight">
            FreshLens
          </h1>

          <div className="flex items-center gap-4">
            <Link to="/auth">
              <Button variant="ghost">Login</Button>
            </Link>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-muted transition"
            >
              {isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative flex items-center justify-center min-h-[90vh] px-6 text-center overflow-hidden">
        
        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-emerald-500/10 blur-3xl" />

        <div className="max-w-4xl">

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight"
          >
            <span className="bg-gradient-to-r from-primary via-emerald-400 to-green-500 bg-clip-text text-transparent">
              FreshLens
            </span>
            <br />
            <span className="block mt-3 text-foreground">
              AI That Sees Freshness
            </span>
            <span className="block text-muted-foreground">
              Before It Spoils
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Reduce food waste by up to 40% using intelligent vision models that
            analyze, predict, and optimize your kitchen in real time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link to="/auth">
              <Button size="lg" className="px-8 py-6 text-lg shadow-lg">
                Start Free Trial
              </Button>
            </Link>

            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg"
            >
              View Demo
            </Button>
          </motion.div>
        </div>
      </section>

      {/* TRUST STATS */}
      <section className="py-20 border-t border-border bg-muted/30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center px-6">
          <div>
            <h3 className="text-4xl font-bold text-primary">
              {wasteReduced}%
            </h3>
            <p className="text-muted-foreground mt-2">
              Average Waste Reduction
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-primary">
              {accuracy}%
            </h3>
            <p className="text-muted-foreground mt-2">
              Detection Accuracy
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-primary">
              {users}+
            </h3>
            <p className="text-muted-foreground mt-2">
              Early Adopters
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-border hover:shadow-xl transition-all duration-300 rounded-2xl">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground">
                    {feature.description}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 text-center border-t border-border">
        <div className="max-w-3xl mx-auto px-6">
          <h3 className="text-4xl font-bold mb-4">
            Ready to eliminate food waste?
          </h3>
          <p className="text-muted-foreground mb-8">
            Join thousands building smarter kitchens with AI.
          </p>

          <Link to="/auth">
            <Button size="lg" className="px-8 py-6 text-lg shadow-lg">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-border text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} FreshLens. Built with AI.
      </footer>
    </div>
  );
};
