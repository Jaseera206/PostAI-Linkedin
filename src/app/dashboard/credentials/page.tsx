import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { KeyRound } from "lucide-react"

export default function CredentialsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Credentials</h1>
        <p className="text-muted-foreground">Manage your LinkedIn API credentials securely.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2"><KeyRound className="w-5 h-5"/> LinkedIn API Keys</CardTitle>
          <CardDescription>
            Enter your LinkedIn access token and organization ID to post directly.
            Your credentials are encrypted and stored securely.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="accessToken">Access Token</Label>
              <Input id="accessToken" type="password" placeholder="••••••••••••••••••••••" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="orgId">Organization / Page ID</Label>
              <Input id="orgId" placeholder="e.g., 12345678" />
            </div>
          </form>
        </CardContent>
        <CardFooter className="border-t px-6 py-4">
          <Button>Save Credentials</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
