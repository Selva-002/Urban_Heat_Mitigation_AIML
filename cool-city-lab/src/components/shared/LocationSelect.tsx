import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockLocations } from "@/data/mockLocations";
import { useAppStore } from "@/store/useAppStore";

export function LocationSelect({ className }: { className?: string }) {
  const selected = useAppStore((s) => s.selectedLocationId);
  const setLocation = useAppStore((s) => s.setLocation);

  return (
    <Select value={selected} onValueChange={setLocation}>
      <SelectTrigger className={className} aria-label="Select a Chennai location">
        <SelectValue placeholder="Search locations" />
      </SelectTrigger>
      <SelectContent className="z-[1200]">
        {mockLocations.map((l) => (
          <SelectItem key={l.id} value={l.id}>
            {l.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}