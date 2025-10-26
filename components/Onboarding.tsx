import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Globe, Leaf } from "lucide-react";
import desertBg from "@/assets/desert-hero-bg.jpg";

const translations = {
  en: {
    title: "Welcome to Namaa",
    subtitle: "Your trusted partner for digital financial growth",
    uaePassLogin: "Login with UAE Pass",
    explore: "Explore Namaa",
    secureAuth: "Secure government authentication",
    discover: "Discover without signing in",
  },
  ar: {
    title: "مرحباً بك في نماء",
    subtitle: "شريكك الموثوق للنمو المالي الرقمي",
    uaePassLogin: "تسجيل الدخول عبر الهوية الرقمية",
    explore: "استكشف نماء",
    secureAuth: "مصادقة حكومية آمنة",
    discover: "اكتشف بدون تسجيل الدخول",
  },
};

export const Onboarding = () => {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const t = translations[language];
  const isRTL = language === "ar";

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${desertBg})` }}
      >
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
        {/* Language Toggle */}
        <div className="flex justify-end mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="gap-2 bg-card/80 backdrop-blur-sm hover:bg-card"
          >
            <Globe className="h-4 w-4" />
            <span>{language === "en" ? "العربية" : "English"}</span>
          </Button>
        </div>

        {/* Main Card */}
        <Card className="p-8 backdrop-blur-md bg-card/95 border-2 shadow-2xl">
          {/* Logo/Brand */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[var(--shadow-elegant)]">
              <Leaf className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-center mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {t.title}
          </h1>
          
          {/* Subtitle */}
          <p className="text-center text-muted-foreground mb-8 text-sm">
            {t.subtitle}
          </p>

          {/* Action Buttons */}
          <div className="space-y-4">
            {/* UAE Pass Login */}
            <div>
              <Button
                variant="uaepass"
                size="xl"
                className="w-full"
                onClick={() => console.log("UAE Pass login clicked")}
              >
                {t.uaePassLogin}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-2">
                {t.secureAuth}
              </p>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  {language === "en" ? "or" : "أو"}
                </span>
              </div>
            </div>

            {/* Explore Button */}
            <div>
              <Button
                variant="explore"
                size="xl"
                className="w-full"
                onClick={() => console.log("Explore clicked")}
              >
                {t.explore}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-2">
                {t.discover}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-xs text-center text-muted-foreground">
              {language === "en" 
                ? "Powered by UAE Pass • Secured & Regulated" 
                : "مدعوم من الهوية الرقمية • آمن ومنظم"}
            </p>
          </div>
        </Card>

        {/* Bottom tagline */}
        <p className="text-center mt-6 text-sm text-card-foreground/70 drop-shadow-lg">
          {language === "en" 
            ? "Growing together towards financial prosperity" 
            : "ننمو معاً نحو الازدهار المالي"}
        </p>
      </div>
    </div>
  );
};
