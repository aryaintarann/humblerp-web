import { Section } from "@/components/ui/section";
import { steps } from "@/lib/site";

export function JoinSteps() {
  return (
    <Section id="cara-join" title="Cara join">
      <ol className="wrap section-body steps">
        {steps.map((step) => (
          <li key={step.title} className="reveal">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
