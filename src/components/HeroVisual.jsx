import { motion, useReducedMotion } from "framer-motion";

export default function HeroVisual() {
  const reduce = useReducedMotion();
  const float = reduce ? undefined : { y: [0, -14, 0] };

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[28rem] overflow-hidden" aria-hidden="true">
      <div className="absolute inset-[12%] rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute inset-[20%] rounded-full bg-violet/15 blur-3xl" />

      <motion.div
        className="absolute top-1/2 left-1/2 size-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #f4f7ff 0%, #9eb6ff 16%, #7aa2ff 34%, #6d5cff 58%, #161326 78%, #08090d 100%)",
          boxShadow: "0 30px 80px rgba(90, 110, 255, 0.28), inset -18px -24px 40px rgba(5, 6, 12, 0.55)",
        }}
        animate={float}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-[18%] right-[14%] size-[22%] rounded-full"
        style={{
          background: "radial-gradient(circle at 40% 35%, #e8fffb 0%, #7ef0dc 42%, rgba(126, 240, 220, 0) 72%)",
          filter: "blur(0.5px)",
        }}
        animate={reduce ? undefined : { y: [0, 10, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
      />

      <div className="absolute top-1/2 left-1/2 size-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div className="absolute top-1/2 left-1/2 size-[96%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/10" />
    </div>
  );
}
