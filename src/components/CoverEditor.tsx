import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDownLeft,
  ArrowDownRight,
  ArrowUpLeft,
  ArrowUpRight,
} from "lucide-react";
import BookCover from "./BookCover";
import AnimalRail, { type Animal } from "./AnimalRail";
import OrlyFooter from "./OrlyFooter";
import { Label } from "~/components/ui/label";
import { Input } from "~/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import { Button } from "~/components/ui/button";
import { cn } from "~/lib/utils";

type SubtitlePlacement =
  "top_left" | "top_right" | "bottom_left" | "bottom_right";

const COVER_WIDTH = 500;
const COVER_HEIGHT = 700;

const labelClass =
  "mb-1.5 block font-mono text-xs font-normal text-muted-foreground";
// 16px on phones so iOS Safari does not zoom in when a field is focused.
const inputClass = "font-mono text-base lg:text-sm";

/** The generator: header with Save, animal rail, cover canvas and an inspector with the text and color fields. */
const CoverEditor = () => {
  // State variables
  const [topText, setTopText] = useState<string>(
    "Using funny cover to convince your colleagues",
  );
  const [title, setTitle] = useState<string>("Winning Arguments");
  const [subtitle, setSubtitle] = useState<string>("Pocket Reference");
  const [author, setAuthor] = useState<string>("@denitdao");
  const [subtitlePlacement, setSubtitlePlacement] =
    useState<SubtitlePlacement>("bottom_right");
  const [color, setColor] = useState<string>("#0a79b5");
  const [animalImage, setAnimalImage] = useState<string>("69.webp");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // The cover is 500x700; scale it to fit the canvas box, which CSS sizes to the pane (width on phones, width and height on desktop).
  const canvasRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const box = canvasRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setScale(Math.min(1, entry.contentRect.width / COVER_WIDTH));
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Fetch the export library once idle, so Save clones the cover right away instead of after a network wait.
  useEffect(() => {
    const load = () => void import("html2canvas").catch(() => undefined); // Save retries and reports errors.
    if (typeof requestIdleCallback !== "function") {
      const id = window.setTimeout(load, 3000);
      return () => window.clearTimeout(id);
    }
    const id = requestIdleCallback(load, { timeout: 5000 });
    return () => cancelIdleCallback(id);
  }, []);

  // List of animal images
  const animalImages: Animal[] = [
    { label: "Bear", value: "1.webp" },
    { label: "Cat", value: "2.webp" },
    { label: "Wolf", value: "3.webp" },
    { label: "Cow", value: "4.webp" },
    { label: "Horse", value: "5.webp" },
    { label: "Deer", value: "6.webp" },
    { label: "Monkey", value: "7.webp" },
    { label: "Wombat", value: "8.webp" },
    { label: "Platypus", value: "9.webp" },
    { label: "Bat", value: "10.webp" },
    { label: "Crested Pelican", value: "11.webp" },
    { label: "Shoebill", value: "12.webp" },
    { label: "Charadrius", value: "13.webp" },
    { label: "Corvus", value: "14.webp" },
    { label: "Ostrich", value: "15.webp" },
    { label: "Chameleon", value: "16.webp" },
    { label: "Frog", value: "17.webp" },
    { label: "Axolotl", value: "18.webp" },
    { label: "Leopard Gecko", value: "19.webp" },
    { label: "Rattle Snake", value: "20.webp" },
    { label: "Sly Silurus", value: "21.webp" },
    { label: "Strange Fish", value: "22.webp" },
    { label: "Dory", value: "23.webp" },
    { label: "Butterfly", value: "26.webp" },
    { label: "Death Head Moth", value: "27.webp" },
    { label: "Mushroom", value: "40.webp" },
    { label: "Orangutan", value: "41.webp" },
    { label: "Bornean Orangutan", value: "42.webp" },
    { label: "AI Something", value: "43.webp" },
    { label: "Goat", value: "69.webp" },
  ];

  // List of predefined colors
  const themeColors = [
    { name: "Gray", value: "#6b7280" },
    { name: "Red", value: "#ff0000" },
    { name: "Orange", value: "#e66a21" },
    { name: "Yellow", value: "#f8b824" },
    { name: "Lime", value: "#8c9d1a" },
    { name: "Green", value: "#449429" },
    { name: "Teal", value: "#3a9e9f" },
    { name: "Cyan", value: "#06b6d4" },
    { name: "Sky", value: "#0ea5e9" },
    { name: "Blue", value: "#103fa4" },
    { name: "Indigo", value: "#6167b3" },
    { name: "Violet", value: "#480d71" },
    { name: "Fuchsia", value: "#b8459c" },
  ];

  // Function to handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Ensure the file is a PNG image
      if (file.type !== "image/png") {
        alert("Please upload a PNG image.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        // Clear the selected animal image
        setAnimalImage("");
      };
      reader.readAsDataURL(file);
    }
  };

  // Function to handle saving the book cover as an image
  const handleSave = () => {
    const element = document.getElementById("book-cover");
    if (element) {
      setIsGeneratingImage(true);
      setIsLoading(true);
      // Loaded on demand: only needed when the user downloads a cover.
      import("html2canvas")
        .then(({ default: html2canvas }) =>
          html2canvas(element, {
            width: COVER_WIDTH,
            height: COVER_HEIGHT,
            scale: 2,
            // Skip images outside the cover: Safari never loads the lazy rail thumbnails in the clone, which hangs the export.
            ignoreElements: (el) =>
              el instanceof HTMLImageElement && !element.contains(el),
            // Export at full size even when the cover is scaled down on a phone.
            onclone: (doc) => {
              const scaler = doc.getElementById("cover-scaler");
              if (scaler) scaler.style.transform = "none";
            },
          }),
        )
        .then((canvas) => {
          const link = document.createElement("a");
          link.download = "orly-book-cover.png";
          link.href = canvas.toDataURL("image/png");
          link.click();
        })
        .catch((error) => {
          console.error("Error generating image:", error);
          alert("An error occurred while generating the image.");
        })
        .finally(() => {
          setIsLoading(false);
          setIsGeneratingImage(false);
        });
    }
  };

  const placements = [
    { value: "bottom_left", label: "Bottom left", Icon: ArrowDownLeft },
    { value: "bottom_right", label: "Bottom right", Icon: ArrowDownRight },
    { value: "top_left", label: "Top left", Icon: ArrowUpLeft },
    { value: "top_right", label: "Top right", Icon: ArrowUpRight },
  ] as const;

  const textFields = [
    { id: "title", label: "Title", value: title, set: setTitle },
    { id: "top-text", label: "Top text", value: topText, set: setTopText },
    { id: "subtitle", label: "Subtitle", value: subtitle, set: setSubtitle },
    { id: "author", label: "Author", value: author, set: setAuthor },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b bg-background px-4">
        <span className="text-lg font-extrabold tracking-tight">
          O RLY<span className="align-super text-xs text-sky-400">?</span>
          <span className="ml-2 font-mono text-sm font-normal text-muted-foreground">
            make
          </span>
        </span>
        <div className="flex items-center gap-4 sm:gap-5">
          <a
            href="https://orlybooks.com"
            className="flex items-center gap-1 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="hidden sm:inline">Browse covers</span>
            <span className="sm:hidden">Covers</span>
            <ArrowUpRight className="size-4" />
          </a>
          <Button
            size="sm"
            onClick={handleSave}
            disabled={!title || isLoading}
            className="font-mono"
          >
            {isLoading ? "Saving..." : "Save cover"}
          </Button>
        </div>
      </header>

      <main className="flex flex-1 flex-col lg:grid lg:h-[calc(100dvh-3.5rem)] lg:flex-none lg:grid-cols-[96px_minmax(0,1fr)_340px] lg:grid-rows-1">
        <AnimalRail
          animals={animalImages}
          selected={animalImage}
          uploadedImage={uploadedImage}
          onSelect={(value) => {
            setAnimalImage(value);
            setUploadedImage(null);
          }}
          onUpload={handleImageUpload}
          className="order-2 border-b lg:order-1 lg:border-r lg:border-b-0"
        />

        <div className="order-1 flex justify-center overflow-hidden p-4 lg:[container-type:size] lg:order-2 lg:items-center">
          <div
            ref={canvasRef}
            className="aspect-[5/7] w-[min(500px,100%)] shrink-0 overflow-hidden lg:w-[min(500px,100cqw,100cqh*5/7)]"
          >
            <div
              id="cover-scaler"
              style={{
                width: COVER_WIDTH,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            >
              <BookCover
                topText={topText}
                title={title}
                subtitle={subtitle}
                author={author}
                color={color}
                animalImage={animalImage}
                uploadedImage={uploadedImage}
                subtitlePlacement={subtitlePlacement}
                isGeneratingImage={isGeneratingImage}
                scale={scale}
              />
            </div>
          </div>
        </div>

        <aside className="order-3 flex flex-col gap-4 p-4 lg:overflow-y-auto lg:border-l">
          {textFields.map((field) => (
            <div key={field.id}>
              <Label htmlFor={field.id} className={labelClass}>
                {field.label}
              </Label>
              <Input
                type="text"
                id={field.id}
                value={field.value}
                onChange={(e) => field.set(e.target.value)}
                className={inputClass}
              />
            </div>
          ))}
          <div>
            <Label htmlFor="subtitle-placement" className={labelClass}>
              Subtitle position
            </Label>
            <ToggleGroup
              id="subtitle-placement"
              type="single"
              value={subtitlePlacement}
              onValueChange={(value) => {
                if (value) setSubtitlePlacement(value as SubtitlePlacement);
              }}
              className="grid h-10 grid-cols-4 gap-0 divide-x overflow-hidden rounded-md border border-input"
            >
              {placements.map(({ value, label, Icon }) => (
                <ToggleGroupItem
                  key={value}
                  value={value}
                  aria-label={label}
                  className="h-full cursor-pointer rounded-none text-muted-foreground data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                >
                  <Icon className="size-4" />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <div>
            <Label htmlFor="color" className={labelClass}>
              Color
            </Label>
            <div className="flex flex-wrap gap-2.5">
              {themeColors.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  title={c.name}
                  aria-label={c.name}
                  aria-pressed={color === c.value}
                  onClick={() => setColor(c.value)}
                  style={{ background: c.value }}
                  className={cn(
                    "size-6 cursor-pointer rounded-md",
                    color === c.value &&
                      "outline-2 outline-offset-2 outline-white",
                  )}
                />
              ))}
            </div>
            <Input
              id="color"
              value={color}
              onChange={(e) => setColor(e.currentTarget.value)}
              className={cn(inputClass, "mt-3 h-9")}
            />
          </div>
          <OrlyFooter />
        </aside>
      </main>
    </div>
  );
};

export default CoverEditor;
