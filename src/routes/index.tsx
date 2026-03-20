import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { TerminalIcon, PackageIcon, UsersIcon, CheckSquareIcon, ArrowRightIcon, ZapIcon } from "lucide-react";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

const features = [
  {
    icon: <PackageIcon className="size-5" />,
    title: "Products",
    description: "Gerencie seu catálogo de produtos com estoque, preços e categorias em tempo real.",
    badge: "Catálogo",
    color: "from-orange-500/10 to-orange-500/5",
    accent: "bg-orange-500/10 text-orange-600",
  },
  {
    icon: <CheckSquareIcon className="size-5" />,
    title: "Todos",
    description: "Organize suas tarefas e acompanhe o progresso do seu time com clareza.",
    badge: "Produtividade",
    color: "from-blue-500/10 to-blue-500/5",
    accent: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: <UsersIcon className="size-5" />,
    title: "Usuários",
    description: "Visualize e gerencie todos os usuários da plataforma de forma centralizada.",
    badge: "Gestão",
    color: "from-emerald-500/10 to-emerald-500/5",
    accent: "bg-emerald-500/10 text-emerald-600",
  },
];

function RouteComponent() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">

      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-3xl" />
      </div>
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
        linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)
      `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <nav className="flex justify-between items-center px-8 py-4 border-b border-border/50 backdrop-blur-sm sticky top-0 z-10 bg-background/80">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
            <TerminalIcon className="size-4" />
          </div>
          <span className="font-bold  text-sm tracking-tight">pitang<span className="text-muted-foreground font-normal">.class</span></span>
        </div>
        <div className="flex gap-2 items-center ">
          <Button variant="default" size="sm" className="bg-orange-500 text-white: hover:bg-orange-700" asChild>
            <Link to="/login">Entrar</Link>
          </Button>
          <Button size="sm" className="shadow-sm" asChild>
            <Link to="/register">Cadastrar</Link>
          </Button>
        </div>
      </nav>


      <section className="flex flex-col items-center text-center px-8 py-24 gap-7 relative ">
        <Badge variant="outline" className="text-xs tracking-widest uppercase gap-1.5 px-3 py-1">
          <ZapIcon className="size-3 text-yellow-500" />
          Plataforma de aprendizado
        </Badge>

        <h1 className="text-6xl font-bold tracking-tight max-w-2xl leading-[1.1]">
          Gerencie tudo{" "}
          <span className="relative inline-block">
            <span className="relative z-10">em um só lugar</span>
            <span className="absolute bottom-1 left-0 right-0 h-3 bg-primary/15 -rotate-1 rounded" />
          </span>
        </h1>

        <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
          Acesse produtos, usuários e tarefas com uma interface moderna, rápida e intuitiva.
        </p>

        <div className="flex gap-3 mt-2">
          <Button size="lg" className="shadow-md gap-2 px-8 bg-orange-500 text-white: hover:bg-white-600 rounded-full" asChild>
            <Link to="/register">
              Começar agora<ArrowRightIcon className="size-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 rounded-full" asChild>
            <Link to="/login">Já tenho conta</Link>
          </Button>
        </div>


        <div className="flex gap-10 mt-8 pt-8 border-t border-border/50">
          {[
            { value: "100+", label: "Produtos" },
            { value: "30+", label: "Usuários" },
            { value: "150+", label: "Tarefas" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className="text-xs text-muted-foreground uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>


      <section className="px-8 py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">
              O que você encontra na plataforma
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Tudo que você precisa</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className={`flex flex-col bg-gradient-to-br ${feature.color} border-border/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`}
              >
                <CardHeader className="flex flex-row items-center gap-3 pb-2">
                  <div className={`flex size-9 items-center justify-center rounded-lg ${feature.accent}`}>
                    {feature.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{feature.title}</p>
                    <Badge variant="secondary" className="text-xs mt-1">
                      {feature.badge}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" size="sm" className="w-full group" asChild>
                    <Link to="/login">
                      Ver mais
                      <ArrowRightIcon className="size-3 ml-1 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>


      <section className="px-8 py-20 flex flex-col items-center text-center gap-5">
        <h2 className="text-3xl font-bold tracking-tight">Pronto para começar?</h2>
        <p className="text-muted-foreground max-w-sm">
          Crie sua conta agora e explore tudo que a plataforma tem a oferecer.
        </p>
        <Button size="lg" className="shadow-md gap-2 mt-2 px-8 bg-orange-500 text-white hover:bg-orange-700 rounded-full" asChild>
          <Link to="/register">
            Criar conta grátis <ArrowRightIcon className="size-4" />
          </Link>
        </Button>
      </section>


      <footer className="mt-auto px-8 py-6 border-t border-border/50 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="flex size-6 items-center justify-center rounded bg-primary text-primary-foreground">
            <TerminalIcon className="size-3" />
          </div>
          <span className="text-xs text-muted-foreground">© 2026 pitang.class</span>
        </div>
        <span className="text-xs text-muted-foreground">React + TanStack Router</span>
      </footer>
    </div>
  );
}