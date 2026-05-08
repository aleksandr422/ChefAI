import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function PhoneFrame({ children }: Props) {
  return (
    <main className="phone" aria-label="ChefAI phone mockup">
      <section className="screen-viewport" role="group" aria-label="ChefAI App">
        <div className="notch" aria-hidden="true" />
        {children}
      </section>
    </main>
  );
}
