import { links } from "@/shared/links";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

export function JoinCard() {
  return (
    <Card className="rounded">
      <CardHeader>
        <CardTitle>Join the Stack Duel community</CardTitle>
        <CardDescription>
          Sign up to track progress and solve problems.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        <Button asChild variant="outline">
          <a href={links.logIn}>Log In</a>
        </Button>
        <Button asChild>
          <a href={links.signUp}>Sign Up</a>
        </Button>
      </CardContent>
    </Card>
  );
}
