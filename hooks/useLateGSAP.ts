import { useGSAP } from "@gsap/react";
import { queueSetup } from "@/lib/setupQueue";

type Setup = () => void | (() => void);

// useGSAP for a section below the first screen: its setup waits its turn
// (lib/setupQueue) instead of running with the page's first render. What it
// creates still belongs to the hook's context and is reverted with it; a
// cleanup it returns runs then too.
export function useLateGSAP(setup: Setup, config: Parameters<typeof useGSAP>[1]) {
  useGSAP((context) => {
    let cleanup: void | (() => void);
    // A block body: a function returned to add() would also be called on revert.
    const cancel = queueSetup(() =>
      context.add(() => {
        cleanup = setup();
      }),
    );
    return () => {
      cancel();
      cleanup?.();
    };
  }, config);
}
