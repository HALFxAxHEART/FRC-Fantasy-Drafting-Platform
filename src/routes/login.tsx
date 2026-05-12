import { useAuthActions } from "@convex-dev/auth/react";
import {
  Disc3Icon,
  LogInIcon,
  MailIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { useState } from "react";

import { PageHeader, Panel } from "@/components/app/route-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { convex } from "@/lib/convex";
import { useDemoAdminStore, type DemoUserRole } from "@/stores/use-demo-admin-store";

const demoRoles: Array<{ role: DemoUserRole; label: string; description: string }> = [
  {
    role: "system_admin",
    label: "System Admin",
    description: "Can open /admin and edit every demo draft.",
  },
  {
    role: "commissioner",
    label: "Draft Commissioner",
    description: "Can edit the league they created.",
  },
  {
    role: "manager",
    label: "League Manager",
    description: "Can view drafts, rosters, teams, and rules.",
  },
];

export function LoginPage() {
  const actions = useAuthActions();
  const currentRole = useDemoAdminStore((state) => state.currentRole);
  const setCurrentRole = useDemoAdminStore((state) => state.setCurrentRole);
  const [email, setEmail] = useState("manager@example.com");
  const [password, setPassword] = useState("demo-password");
  const [message, setMessage] = useState<string | null>(null);

  const signInWithOAuth = async (provider: "discord" | "google") => {
    if (!convex || !actions) {
      setMessage("Run Convex setup first, then this button will start OAuth.");
      return;
    }

    try {
      const result = await actions.signIn(provider, {
        redirectTo: window.location.origin,
      });

      if (result.redirect) {
        window.location.href = result.redirect.toString();
      }
    } catch (error) {
      setMessage(
        error instanceof Error && error.message.toLowerCase().includes("oauth")
          ? `${provider} OAuth needs its client ID and secret set in Convex env.`
          : error instanceof Error
            ? error.message
            : "Unable to start OAuth sign-in.",
      );
    }
  };

  const signInWithPassword = async (flow: "signIn" | "signUp") => {
    if (!convex || !actions) {
      setMessage("Run Convex setup first, then email accounts can be created.");
      return;
    }

    try {
      await actions.signIn("password", {
        flow,
        email,
        password,
      });
      setMessage(flow === "signUp" ? "Account created." : "Signed in.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Email sign-in failed.");
    }
  };

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Login"
        title="Sign in with Discord, Google, or email."
        description="Convex Auth is wired for Discord OAuth, Google OAuth, and email/password accounts. The public demo remains available without signing in."
        icon={LogInIcon}
      />

      <Panel
        title="Authentication"
        description={
          convex
            ? "Convex is connected. Choose an authentication method."
            : "Convex deployment URL is not set yet. The buttons show the finished flow and become active after `bun run codex:run` creates VITE_CONVEX_URL."
        }
      >
        <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-lg border bg-card p-5">
            <div className="flex items-start gap-3">
              <ShieldCheckIcon className="mt-0.5 size-5 text-muted-foreground" />
              <div className="space-y-3">
                <div>
                  <p className="font-medium">
                    {convex ? "Convex Auth connected" : "Convex Auth ready"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Discord and Google redirect through Convex Auth. Email
                    accounts use the password provider for create-account and
                    sign-in flows.
                  </p>
                </div>
                {message ? (
                  <p className="rounded-md bg-muted px-3 py-2 text-sm">{message}</p>
                ) : null}
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-card p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <Button onClick={() => void signInWithOAuth("discord")}>
                <Disc3Icon data-icon="inline-start" />
                Continue with Discord
              </Button>
              <Button variant="outline" onClick={() => void signInWithOAuth("google")}>
                <SearchIcon data-icon="inline-start" />
                Continue with Google
              </Button>
            </div>

            <div className="mt-5 grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => void signInWithPassword("signUp")}>
                  <MailIcon data-icon="inline-start" />
                  Create account
                </Button>
                <Button
                  variant="outline"
                  onClick={() => void signInWithPassword("signIn")}
                >
                  Sign in with email
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="Provider setup" description="Environment variables required for live auth.">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border bg-card p-4">
            <h3 className="font-medium">Discord</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Set `DISCORD_CLIENT_ID` and `DISCORD_CLIENT_SECRET` in Convex env.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <h3 className="font-medium">Google</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in Convex env.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <h3 className="font-medium">Email</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Email/password account creation is handled by the Convex Auth
              password provider.
            </p>
          </div>
        </div>
      </Panel>

      <Panel title="Demo access role" description="Local role controls prove the admin and commissioner gates before real users are connected.">
        <div className="grid gap-3 md:grid-cols-3">
          {demoRoles.map((role) => (
            <button
              key={role.role}
              type="button"
              className={`rounded-lg border bg-card p-4 text-left transition-colors hover:bg-muted ${
                currentRole === role.role ? "border-primary ring-2 ring-ring/30" : ""
              }`}
              onClick={() => setCurrentRole(role.role)}
            >
              <h3 className="font-medium">{role.label}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{role.description}</p>
            </button>
          ))}
        </div>
      </Panel>
    </div>
  );
}
