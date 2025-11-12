import { Badge } from "@/components/ui/badge";

interface Category {
  name: string;
  count: number;
  active?: boolean;
}

const categories: Category[] = [
  { name: "Frames", count: 32, active: true },
  { name: "Front Wheel", count: 2 },
  { name: "Back Wheel", count: 2 },
  { name: "Supporters in Front", count: 5 },
  { name: "Supporters in Back", count: 5 },
  { name: "Handlebars", count: 10 },
  { name: "Saddles", count: 10 },
];

export const CategorySidebar = () => {
  return (
    <aside className="w-80 bg-sidebar border-r border-sidebar-border p-6">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1 h-5 bg-primary rounded-full" />
          <h2 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
            Categories
          </h2>
        </div>
      </div>

      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.name}
            className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${
              category.active
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                : "bg-secondary/50 text-foreground hover:bg-secondary"
            }`}
          >
            <span className="font-semibold">{category.name}</span>
            <Badge
              variant={category.active ? "secondary" : "outline"}
              className={category.active ? "bg-white/20 text-white border-none" : ""}
            >
              {category.count}
            </Badge>
          </button>
        ))}
      </div>
    </aside>
  );
};
