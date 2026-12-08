import React, { useEffect, useState } from "react";
import BookCover from "./BookCover";
import { Label } from "~/components/ui/label";
import { Input } from "~/components/ui/input";
import { ToggleGroup, ToggleGroupItem } from "~/components/ui/toggle-group";
import {
  SquareArrowDownLeft,
  SquareArrowDownRight,
  SquareArrowUpLeft,
  SquareArrowUpRight,
} from "lucide-react";
import ItemsSelect from "~/components/ItemsSelect";
import { Button } from "~/components/ui/button";
import ColorPicker from "~/components/ColorPicker";

const CoverEditor = () => {
  // State variables
  const [topText, setTopText] = useState<string>(
    "Using funny cover to convince your colleagues",
  );
  const [title, setTitle] = useState<string>("Winning Arguments");
  const [subtitle, setSubtitle] = useState<string>("Pocket Reference");
  const [author, setAuthor] = useState<string>("@denitdao");
  const [subtitlePlacement, setSubtitlePlacement] = useState<
    "top_left" | "top_right" | "bottom_left" | "bottom_right"
  >("bottom_right");
  const [color, setColor] = useState<string>("#0a79b5");
  const [animalImage, setAnimalImage] = useState<string>("69.webp");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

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
  const animalImages = [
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
    // TODO: Add more animals here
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
            width: 500,
            height: 700,
            scale: 2,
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

  return (
    <div className="flex flex-col md:flex-row md:space-x-4">
      <div className="w-full font-mono md:w-1/2">
        <h1 className="mb-8 font-sans text-3xl font-extrabold">
          O&apos;RLY Book Cover Generator
        </h1>
        <div className="space-y-4">
          <div>
            <Label htmlFor="top-text">Top Text:</Label>
            <Input
              type="text"
              id="top-text"
              placeholder="Enter top text"
              value={topText}
              onChange={(e) => setTopText(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="title">Title:</Label>
            <Input
              type="text"
              id="title"
              placeholder="Enter book title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="subtitle">Subtitle:</Label>
            <Input
              type="text"
              id="subtitle"
              placeholder="Enter subtitle"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="author">Author:</Label>
            <Input
              type="text"
              id="author"
              placeholder="Enter author name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="guide-text-placement">Subtitle Placement:</Label>
            <ToggleGroup
              id="guide-text-placement"
              size={"sm"}
              type="single"
              value={subtitlePlacement}
              onValueChange={(value) =>
                setSubtitlePlacement(
                  value as
                    "top_left" | "top_right" | "bottom_left" | "bottom_right",
                )
              }
              className="justify-start"
            >
              <ToggleGroupItem value="bottom_left" aria-label="Bottom left">
                <SquareArrowDownLeft />
              </ToggleGroupItem>
              <ToggleGroupItem value="bottom_right" aria-label="Bottom right">
                <SquareArrowDownRight />
              </ToggleGroupItem>
              <ToggleGroupItem value="top_left" aria-label="Top left">
                <SquareArrowUpLeft />
              </ToggleGroupItem>
              <ToggleGroupItem value="top_right" aria-label="Top right">
                <SquareArrowUpRight />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div>
            <Label htmlFor="color">Color:</Label>
            <ColorPicker
              colors={themeColors.map((c) => c.value)}
              color={color}
              setColor={(color) => setColor(color)}
              className="block"
            />
          </div>
          <div className="flex flex-col gap-4 lg:flex-row">
            <div>
              <Label htmlFor="animal-image">Animal Image:</Label>
              <ItemsSelect
                id="animal-image"
                value={animalImage}
                onValueChange={(value) => {
                  setAnimalImage(value);
                  setUploadedImage(null);
                }}
                items={animalImages}
                placeholder="Select an animal"
                label="Animal"
              />
            </div>
            <div className="w-full">
              <Label htmlFor="upload-image">Custom Image:</Label>
              <Input
                type="file"
                id="upload-image"
                accept="image/png"
                onChange={handleImageUpload}
              />
            </div>
          </div>
          <div className="pt-4">
            <Button
              onClick={handleSave}
              disabled={!title || isLoading}
              className="w-full"
            >
              {isLoading ? "Processing..." : "Save Cover"}
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-8 flex w-full items-start justify-center md:mt-0 md:w-1/2">
        <div
          style={{
            width: "100%",
            maxWidth: "500px",
            position: "relative",
            border: "1px solid #ccc",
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
          />
        </div>
      </div>
    </div>
  );
};

export default CoverEditor;
