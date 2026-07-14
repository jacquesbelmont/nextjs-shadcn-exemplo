import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Next.js + Shadcn/UI</h1>
          <p className="text-muted-foreground">Projeto de exemplo com componentes Shadcn</p>
          <div className="flex gap-2 justify-center">
            <Badge>Next.js 15</Badge>
            <Badge variant="secondary">Shadcn/UI</Badge>
            <Badge variant="outline">TypeScript</Badge>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Entrar na conta</CardTitle>
            <CardDescription>Digite seu e-mail e senha para acessar</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" placeholder="voce@exemplo.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-2">
            <Button className="w-full">Entrar</Button>
            <Button variant="outline" className="w-full">Criar conta</Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  )
}
