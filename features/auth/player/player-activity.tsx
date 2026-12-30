import { CalendarDays, FileCode2, Swords, Trophy } from "lucide-react";
import { Card, CardContent } from "@/shared/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { PlayerSection } from "./player-section";

export function PlayerActivity() {
  return (
    <>
      <PlayerSection title="Submission activity" icon={CalendarDays}>
        <p className="text-muted-foreground">No submission activity yet.</p>
      </PlayerSection>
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
            <TabsContent value="submissions" className="text-muted-foreground">
              No submissions yet.
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </>
  );
}
