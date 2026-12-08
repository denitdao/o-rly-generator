import React, { useEffect, useRef, useState } from "react";
import Draggable from "react-draggable";
import Image from "next/image";
import { Resizable } from "re-resizable";
import { cn } from "~/lib/utils";

interface DraggableImageProps {
  src: string;
  alt: string;
  baseDimension: number;
  maxDimension: number;
  style?: React.CSSProperties;
  isGeneratingImage: boolean;
  scale: number;
}

const DraggableImage = ({
  src,
  alt,
  baseDimension,
  maxDimension,
  style,
  isGeneratingImage,
  scale,
}: DraggableImageProps) => {
  // Start square (most animal images are) so the image is in the static HTML; the effect below fixes the aspect ratio.
  const [imageDimensions, setImageDimensions] = useState({
    width: baseDimension,
    height: baseDimension,
  });

  // Load the image to get its natural dimensions
  useEffect(() => {
    const img = new window.Image();
    img.src = src;
    img.onload = () => {
      const ar = img.naturalWidth / img.naturalHeight;

      // Set initial dimensions based on aspect ratio
      let width, height;
      if (ar >= 1) {
        width = baseDimension;
        height = baseDimension / ar;
      } else {
        width = baseDimension * ar;
        height = baseDimension;
      }

      setImageDimensions({
        width,
        height,
      });
    };
  }, [src, baseDimension]);

  // Initial position for the image
  const defaultPosition = { x: 80, y: 40 };
  // React 19 has no findDOMNode, so react-draggable needs the node it moves.
  const nodeRef = useRef<HTMLDivElement>(null);

  return (
    <Draggable
      nodeRef={nodeRef as React.RefObject<HTMLElement>}
      bounds="parent"
      // Resize handles resize only; without this a handle press also drags the image.
      cancel=".resize-handles"
      scale={scale}
      defaultPosition={defaultPosition}
      defaultClassName="cursor-grab"
      defaultClassNameDragging="cursor-grabbing"
    >
      <div ref={nodeRef} style={style}>
        <Resizable
          size={{
            width: imageDimensions.width,
            height: imageDimensions.height,
          }}
          onResizeStop={(_e, _direction, _ref, delta) => {
            setImageDimensions({
              width: imageDimensions.width + delta.width,
              height: imageDimensions.height + delta.height,
            });
          }}
          maxWidth={maxDimension}
          maxHeight={maxDimension}
          lockAspectRatio={true}
          handleWrapperClass="resize-handles"
          scale={scale}
          className={cn(
            "relative border border-transparent",
            isGeneratingImage ? "" : "border-dashed hover:border-gray-500",
          )}
        >
          <Image
            src={src}
            alt={alt}
            width={imageDimensions.width}
            height={imageDimensions.height}
            draggable={false}
            loading="eager"
            fetchPriority="high"
            style={{
              width: "100%",
              height: "100%",
            }}
          />
        </Resizable>
      </div>
    </Draggable>
  );
};

export default DraggableImage;
