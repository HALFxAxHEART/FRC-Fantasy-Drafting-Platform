import { HomeIcon, SearchXIcon } from "lucide-react";
import { Link } from "react-router";

import { PageHeader } from "@/components/app/route-shell";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="404"
        title="That draft room is not on the board."
        description="The route shell could not match the page you requested. Return home or browse the draft directory."
        icon={SearchXIcon}
        actions={
          <>
            <Button render={<Link to="/" />}>
              <HomeIcon data-icon="inline-start" />
              Home
            </Button>
            <Button variant="outline" render={<Link to="/drafts" />}>
              Browse drafts
            </Button>
          </>
        }
      />

      <div className="rounded-lg border bg-card p-6">
        <p className="text-sm text-muted-foreground">
          This placeholder is ready to be installed as the catch-all route once
          the app router is integrated.
        </p>
      </div>
    </div>
  );
}
