import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

export interface DrawingCanvasHandle {
  clear: () => void;
  toDataURL: () => string;
}

interface DrawingCanvasProps {
  color: string;
  brushSize: number;
  tool: "pen" | "eraser";
  disabled?: boolean;
}

function getClientXY(e: MouseEvent | Touch): {
  clientX: number;
  clientY: number;
} {
  return { clientX: e.clientX, clientY: e.clientY };
}

const DrawingCanvas = forwardRef<DrawingCanvasHandle, DrawingCanvasProps>(
  ({ color, brushSize, tool, disabled = false }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isDrawing = useRef(false);
    const lastPos = useRef({ x: 0, y: 0 });

    useImperativeHandle(ref, () => ({
      clear: () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      },
      toDataURL: () => {
        return canvasRef.current?.toDataURL() ?? "";
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }, []);

    const getPosFromClient = useCallback(
      (clientX: number, clientY: number, canvas: HTMLCanvasElement) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        return {
          x: (clientX - rect.left) * scaleX,
          y: (clientY - rect.top) * scaleY,
        };
      },
      [],
    );

    const startDraw = useCallback(
      (x: number, y: number) => {
        if (disabled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        isDrawing.current = true;
        lastPos.current = { x, y };
        ctx.beginPath();
        ctx.arc(
          x,
          y,
          (tool === "eraser" ? brushSize * 2 : brushSize) / 2,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = tool === "eraser" ? "white" : color;
        ctx.fill();
      },
      [color, brushSize, tool, disabled],
    );

    const draw = useCallback(
      (x: number, y: number) => {
        if (!isDrawing.current || disabled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.beginPath();
        ctx.moveTo(lastPos.current.x, lastPos.current.y);
        ctx.lineTo(x, y);
        ctx.strokeStyle = tool === "eraser" ? "white" : color;
        ctx.lineWidth = tool === "eraser" ? brushSize * 2 : brushSize;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
        lastPos.current = { x, y };
      },
      [color, brushSize, tool, disabled],
    );

    const stopDraw = useCallback(() => {
      isDrawing.current = false;
    }, []);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const onMouseDown = (e: MouseEvent) => {
        const { clientX, clientY } = getClientXY(e);
        const pos = getPosFromClient(clientX, clientY, canvas);
        startDraw(pos.x, pos.y);
      };
      const onMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = getClientXY(e);
        const pos = getPosFromClient(clientX, clientY, canvas);
        draw(pos.x, pos.y);
      };
      const onTouchStart = (e: TouchEvent) => {
        e.preventDefault();
        const touch = e.touches[0];
        const { clientX, clientY } = getClientXY(touch);
        const pos = getPosFromClient(clientX, clientY, canvas);
        startDraw(pos.x, pos.y);
      };
      const onTouchMove = (e: TouchEvent) => {
        e.preventDefault();
        const touch = e.touches[0];
        const { clientX, clientY } = getClientXY(touch);
        const pos = getPosFromClient(clientX, clientY, canvas);
        draw(pos.x, pos.y);
      };

      canvas.addEventListener("mousedown", onMouseDown);
      canvas.addEventListener("mousemove", onMouseMove);
      canvas.addEventListener("mouseup", stopDraw);
      canvas.addEventListener("mouseleave", stopDraw);
      canvas.addEventListener("touchstart", onTouchStart, { passive: false });
      canvas.addEventListener("touchmove", onTouchMove, { passive: false });
      canvas.addEventListener("touchend", stopDraw);

      return () => {
        canvas.removeEventListener("mousedown", onMouseDown);
        canvas.removeEventListener("mousemove", onMouseMove);
        canvas.removeEventListener("mouseup", stopDraw);
        canvas.removeEventListener("mouseleave", stopDraw);
        canvas.removeEventListener("touchstart", onTouchStart);
        canvas.removeEventListener("touchmove", onTouchMove);
        canvas.removeEventListener("touchend", stopDraw);
      };
    }, [startDraw, draw, stopDraw, getPosFromClient]);

    return (
      <canvas
        ref={canvasRef}
        width={600}
        height={420}
        className={`w-full h-full rounded-xl ${tool === "eraser" ? "canvas-eraser" : "canvas-pen"} ${disabled ? "opacity-60" : ""}`}
        style={{ touchAction: "none", display: "block" }}
        data-ocid="canvas_target"
      />
    );
  },
);

DrawingCanvas.displayName = "DrawingCanvas";
export default DrawingCanvas;
