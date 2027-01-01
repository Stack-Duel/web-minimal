import { FileCode2, Swords, Trophy } from "lucide-react";
import { Card, CardContent } from "@/shared/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { PlayerSection } from "./player-section";
import { PlayerSubmissions } from "./player-submissions";
import { SubmissionActivity } from "./submission-activity";

type PlayerActivityProps = { username: string; isMe: boolean };

export function PlayerActivity({ username, isMe }: PlayerActivityProps) {
  return (
    <>
      <SubmissionActivity username={username} isMe={isMe} />
      <PlayerSection title="Achievements" icon={Trophy}>
        <p className="text-muted-foreground">No achievements yet.</p>
      </PlayerSection>
      <Card>
        <CardContent>
          <Tabs defaultValue="games" className="gap-4">
            <TabsList>
              <TabsTrigger value="games">
                <Swords />
                Recent games
              </TabsTrigger>
              <TabsTrigger value="submissions">
                <FileCode2 />
                Recent submissions
              </TabsTrigger>
            </TabsList>
            <TabsContent value="games" className="text-muted-foreground">
              No completed games yet.
            </TabsContent>
            <TabsContent value="submissions">
              <PlayerSubmissions username={username} isMe={isMe} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </>
  );
}
