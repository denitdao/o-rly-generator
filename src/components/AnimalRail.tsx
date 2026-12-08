import Image from "next/image";
import { Plus } from "lucide-react";
import { cn } from "~/lib/utils";

export interface Animal {
  label: string;
  value: string;
}

interface AnimalRailProps {
  animals: Animal[];
  selected: string;
  uploadedImage: string | null;
  onSelect: (value: string) => void;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const tile =
  "flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-md lg:size-[72px]";
const selectedTile = "outline-2 outline-offset-2 outline-white";

/** Animal picker: an upload tile followed by thumbnails. A row on phones, a column on desktop. */
const AnimalRail = ({
  animals,
  selected,
  uploadedImage,
  onSelect,
  onUpload,
  className,
}: AnimalRailProps) => (
  <nav
    aria-label="Animal"
    className={cn(
      "flex gap-3 overflow-x-auto p-3 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto",
      className,
    )}
  >
    <label
      title="Upload PNG"
      className={cn(
        tile,
        "cursor-pointer border border-dashed border-input text-muted-foreground focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white hover:text-foreground",
        uploadedImage && "border-none bg-white " + selectedTile,
      )}
    >
      {uploadedImage ? (
        <Image
          src={uploadedImage}
          alt="Uploaded"
          width={72}
          height={72}
          className="size-[88%] object-contain"
        />
      ) : (
        <Plus className="size-5" />
      )}
      <input
        type="file"
        accept="image/png"
        className="sr-only"
        aria-label="Upload PNG"
        onChange={onUpload}
      />
    </label>
    {animals.map((animal) => (
      <button
        key={animal.value}
        type="button"
        title={animal.label}
        aria-label={animal.label}
        aria-pressed={!uploadedImage && selected === animal.value}
        onClick={() => onSelect(animal.value)}
        className={cn(
          tile,
          "cursor-pointer bg-white",
          !uploadedImage && selected === animal.value && selectedTile,
        )}
      >
        <Image
          src={`./images/thumbs/${animal.value}`}
          alt=""
          width={72}
          height={72}
          className="size-[88%] object-contain"
        />
      </button>
    ))}
  </nav>
);

export default AnimalRail;
