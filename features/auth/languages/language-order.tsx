import {
  closestCenter,
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { useId } from "react";
import type { Schemas } from "@/shared/api/client";
import { Button } from "@/shared/ui/button";

type Language = Schemas["LanguageSummary"];

type LanguageOrderProps = {
  languages: Language[];
  onReorder: (slugs: string[]) => void;
};

function LanguageRow({ language, rank }: { language: Language; rank: number }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: language.slug });

  return (
    <li
      ref={setNodeRef}
      data-dragging={isDragging}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className="relative flex items-center gap-3 bg-card p-1.5 data-[dragging=true]:z-10 data-[dragging=true]:shadow-md"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        {...attributes}
        {...listeners}
        aria-label={`Reorder ${language.name}`}
        className="cursor-grab touch-none text-muted-foreground active:cursor-grabbing"
      >
        <GripVertical />
      </Button>
      <span className="w-5 text-muted-foreground tabular-nums">{rank}</span>
      <span>{language.name}</span>
    </li>
  );
}

export function LanguageOrder({ languages, onReorder }: LanguageOrderProps) {
  const id = useId();
  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  const slugs = languages.map(({ slug }) => slug);

  function finishDrag({ active, over }: DragEndEvent) {
    if (over && over.id !== active.id) {
      onReorder(
        arrayMove(
          slugs,
          slugs.indexOf(String(active.id)),
          slugs.indexOf(String(over.id)),
        ),
      );
    }
  }

  return (
    <DndContext
      id={id}
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis]}
      onDragEnd={finishDrag}
    >
      <SortableContext items={slugs} strategy={verticalListSortingStrategy}>
        <ol
          aria-label="Languages, best first"
          className="divide-y overflow-hidden rounded-lg border text-sm"
        >
          {languages.map((language, index) => (
            <LanguageRow
              key={language.slug}
              language={language}
              rank={index + 1}
            />
          ))}
        </ol>
      </SortableContext>
    </DndContext>
  );
}
