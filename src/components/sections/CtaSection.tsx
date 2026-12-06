import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Magnet } from "@/components/ui/Magnet";
import TrueFocus from "@/components/ui/TrueFocus";

export default function CtaSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 relative z-10">
      <Card className="bg-zinc-900/80 border-zinc-800 overflow-hidden">
        <CardContent className="p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-50 tracking-tight">
              <TrueFocus
                sentence="Let's Build Something Amazing Together"
                manualMode={false}
                focusStyle="brackets"
                easing="smooth"
                order="sequential"
                blurAmount={3}
                focusScale={1.04}
                unfocusedOpacity={0.75}
                borderColor="#f59e0b"
                glowColor="rgba(245, 158, 11, 0.35)"
                cornerSize={14}
                borderWidth={2}
                animationDuration={0.5}
                pauseBetweenAnimations={1}
                className="justify-center md:justify-start"
              />
            </h2>
            <p className="text-zinc-400 text-base">
              Turning ideas into scalable, production-ready products.
            </p>
          </div>
          <Magnet>
            <Link
              href="#contact"
              className={buttonVariants({
                size: "lg",
                className: "bg-amber-500 text-zinc-950 hover:bg-amber-400 font-semibold rounded-full px-8 shrink-0",
              })}
            >
              Let&apos;s Connect <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Magnet>
        </CardContent>
      </Card>
    </section>
  );
}
