import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface TestimonialProps {
  image: string;
  name: string;
  userName: string;
  comment: string;
}

const testimonials: TestimonialProps[] = [
  {
    image: "https://api.dicebear.com/7.x/personas/svg?seed=Alex",
    name: "Alex Morgan",
    userName: "@alexmorgan",
    comment:
      "AutomateFlow helped us automate repetitive tasks and save hours every week. The interface is clean, fast, and extremely intuitive.",
  },
  {
    image: "https://api.dicebear.com/7.x/personas/svg?seed=Sarah",
    name: "Sarah Chen",
    userName: "@sarahchen.dev",
    comment:
      "Setup was incredibly smooth. We integrated our APIs and workflows within one day. Highly recommended for startups.",
  },
  {
    image: "https://api.dicebear.com/7.x/personas/svg?seed=Daniel",
    name: "Daniel Roberts",
    userName: "@daniel.roberts",
    comment:
      "This platform completely transformed how our team handles operations. Productivity increased almost instantly.",
  },
  {
    image: "https://api.dicebear.com/7.x/personas/svg?seed=Priya",
    name: "Priya Patel",
    userName: "@priyapatel.tech",
    comment:
      "The automation builder is powerful yet easy to use. Even non-technical team members were able to build workflows.",
  },
  {
    image: "https://api.dicebear.com/7.x/personas/svg?seed=Michael",
    name: "Michael Johnson",
    userName: "@mjohnson",
    comment:
      "Excellent performance, reliable uptime, and great support team. One of the best SaaS tools we use daily.",
  },
  {
    image: "https://api.dicebear.com/7.x/personas/svg?seed=Emma",
    name: "Emma Wilson",
    userName: "@emmawilson",
    comment:
      "AutomateFlow simplified our entire workflow system. Everything is now centralized and easy to manage.",
  },
];


export const Testimonials = () => {
  return (
    <section id="testimonials" className="container py-24 sm:py-32">
      <h2 className="text-3xl md:text-4xl font-bold">
        Discover Why
        <span className="bg-gradient-to-b from-primary/60 to-primary text-transparent bg-clip-text">
          {" "}
          People Love{" "}
        </span>
        This Landing Page
      </h2>

      <p className="text-xl text-muted-foreground pt-4 pb-8">
        Thousands of founders, developers, and teams trust AutomateFlow to
        automate their workflows and scale faster.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 sm:block columns-2  lg:columns-3 lg:gap-6 mx-auto space-y-4 lg:space-y-6">
        {testimonials.map(
          ({ image, name, userName, comment }: TestimonialProps) => (
            <Card
              key={userName}
              className="max-w-md md:break-inside-avoid overflow-hidden"
            >
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Avatar>
                  <AvatarImage alt="" src={image} />
                  <AvatarFallback>OM</AvatarFallback>
                </Avatar>

                <div className="flex flex-col">
                  <CardTitle className="text-lg">{name}</CardTitle>
                  <CardDescription>{userName}</CardDescription>
                </div>
              </CardHeader>

              <CardContent>{comment}</CardContent>
            </Card>
          ),
        )}
      </div>
    </section>
  );
};
