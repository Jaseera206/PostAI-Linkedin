'use client';

import { useActionState, useEffect, useState } from 'react';
import { useFormStatus } from 'react-dom';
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
import { KeyRound, Loader2 } from "lucide-react"
import { handleSaveCredentials } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

const initialState = { success: false, error: undefined, message: undefined };

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Credentials
        </Button>
    )
}

export default function CredentialsPage() {
  const [state, formAction] = useActionState(handleSaveCredentials, initialState);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (!isClient) return;
    if (state.error) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: state.error,
        });
    }
    if (state.success && state.message) {
        toast({
            title: 'Success!',
            description: state.message,
        });
    }
  }, [state, toast, isClient]);


  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold font-headline">Credentials</h1>
        <p className="text-muted-foreground">Manage your LinkedIn API credentials securely.</p>
      </header>
      <Card>
        <form action={formAction}>
            <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><KeyRound className="w-5 h-5"/> LinkedIn API Keys</CardTitle>
            <CardDescription>
                Enter your LinkedIn access token and organization ID to post directly.
                Your credentials are encrypted and stored securely.
            </CardDescription>
            </CardHeader>
            <CardContent>
            <div className="space-y-4">
                <div className="space-y-2">
                <Label htmlFor="accessToken">Access Token</Label>
                <Input id="accessToken" name="accessToken" type="password" placeholder="••••••••••••••••••••••" />
                </div>
                <div className="space-y-2">
                <Label htmlFor="orgId">Organization / Page ID</Label>
                <Input id="orgId" name="orgId" placeholder="e.g., 12345678" />
                </div>
            </div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
              {isClient ? <SubmitButton /> : <Button disabled>Save Credentials</Button>}
            </CardFooter>
        </form>
      </Card>
    </div>
  )
}
