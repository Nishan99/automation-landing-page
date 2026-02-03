import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { MedalIcon, MapIcon, PlaneIcon, GiftIcon } from "../components/Icons";

interface FeatureProps {
  icon: JSX.Element;
  title: string;
  description: string;
}

const features: FeatureProps[] = [
  {
    icon: <MedalIcon />,
    title: "Easy Setup for Everyone",
    description:
      "Get started instantly with a clean interface and intuitive onboarding. No complex configuration or steep learning curve required.",
  },
  {
    icon: <GiftIcon />,
    title: "Built with Collaboration in Mind",
    description:
      "Join a growing community of builders and founders. Share templates, workflows, and best practices to accelerate your automation journey.",
  },
  {
    icon: <MapIcon />,
    title: "Grow Without Limits",
    description:
      "Scale from small automations to enterprise-level workflows effortlessly. Our cloud infrastructure handles growth automatically.",
  },
  {
    icon: <PlaneIcon />,
    title: "Track Progress and Stay Motivated",
    description:
      "Monitor performance metrics, earn usage milestones, and visualize workflow success with engaging dashboards.S",
  },
  
];

export const HowItWorks = () => {
  return (
    <section id="howItWorks" className="container text-center py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold ">
        How It{" "}
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          Works{" "}
        </span>
        Step-by-Step Guide
      </h2>
      <p className="md:w-3/4 mx-auto mt-4 mb-8 text-xl text-muted-foreground">
       Launch powerful automations in minutes using our simple and scalable workflow system.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map(({ icon, title, description }: FeatureProps) => (
          <Card key={title} className="bg-muted/50">
            <CardHeader>
              <CardTitle className="grid gap-4 place-items-center">
                {icon}
                {title}
              </CardTitle>
            </CardHeader>
            <CardContent>{description}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
