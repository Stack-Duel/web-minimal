import { ChevronRight, HomeIcon, MessageCircle, Puzzle } from "lucide-react";
import Link from "next/link";
import { links } from "@/shared/links";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/ui/collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/shared/ui/sidebar";
import { socialLinks } from "./social-links";

const routes = [
  { title: "Home", href: links.home, icon: HomeIcon },
  { title: "Problems", href: links.problems, icon: Puzzle },
];

export function SidebarNav() {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>
      <SidebarMenu>
        {routes.map(({ title, href, icon: Icon }) => (
          <SidebarMenuItem key={href}>
            <SidebarMenuButton asChild>
              <Link href={href}>
                <Icon />
                <span>{title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
        <Collapsible asChild className="group/community">
          <SidebarMenuItem>
            <CollapsibleTrigger asChild>
              <SidebarMenuButton>
                <MessageCircle />
                <span>Community</span>
                <ChevronRight className="ml-auto transition-transform group-data-[state=open]/community:rotate-90" />
              </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarMenuSub>
                {socialLinks.map(({ name, href, icon: Icon }) => (
                  <SidebarMenuSubItem key={name}>
                    <SidebarMenuSubButton asChild>
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        <Icon size={16} />
                        <span>{name}</span>
                      </a>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                ))}
              </SidebarMenuSub>
            </CollapsibleContent>
          </SidebarMenuItem>
        </Collapsible>
      </SidebarMenu>
    </SidebarGroup>
  );
}
