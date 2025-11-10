<template>
    <div
      class="arrow-container"
      :style="containerStyle"
    >
      <canvas ref="canvas"></canvas>
      <div
        v-if="text"
        class="arrow-text"
        :style="textStyle"
      >
        {{ text }}
      </div>
    </div>
  </template>
  
  <script>
  import rough from "roughjs/bundled/rough.esm.js";
  
  export default {
    name: "RoughArrow",
    props: {
      // Optional polyline points. If provided, x1/y1/x2/y2 are ignored.
      points: {
        type: Array,
        default: null, // e.g., [[x,y],[x,y],...]
      },
      x1: {
        type: Number,
        required: true, // Starting x-coordinate
      },
      y1: {
        type: Number,
        required: true, // Starting y-coordinate
      },
      x2: {
        type: Number,
        required: true, // Ending x-coordinate
      },
      y2: {
        type: Number,
        required: true, // Ending y-coordinate
      },
      stroke: {
        type: String,
        default: "var(--slidev-theme-accent, #6BA368)", // Bind by default to theme accent
      },
      strokeWidth: {
        type: Number,
        default: 2, // Arrow stroke width
      },
      roughness: {
        type: Number,
        default: 1, // Roughness of the arrow
      },
      arrowheadSize: {
        type: Number,
        default: 12, // Size of the arrowhead triangle
      },
      showArrowhead: {
        type: Boolean,
        default: true,
      },
      text: {
        type: String,
        default: null, // Text label for the arrow
      },
      textPosition: {
        type: String,
        default: "on", // "on", "left", "right"
        validator: (val) => ["on", "left", "right"].includes(val),
      },
      textColor: {
        type: String,
        default: null, // If null, uses stroke color
      },
      textSize: {
        type: String,
        default: "12px",
      },
      textBgColor: {
        type: String,
        default: null, // Background color for text
      },
      textPadding: {
        type: String,
        default: "2px 6px",
      },
    },
    mounted() {
      this.drawArrow();
    },
    methods: {
      drawArrow() {
        const canvas = this.$refs.canvas;
        const ctx = canvas.getContext("2d");
        const roughCanvas = rough.canvas(canvas);
        const P = this.allPoints;
        const b = this.bounds;
        const padding = 10;

        // Set canvas size dynamically based on bounds
        canvas.width = (b.maxX - b.minX) + padding * 2;
        canvas.height = (b.maxY - b.minY) + padding * 2;

        // Offset to ensure the path fits
        const offsetX = b.minX - padding;
        const offsetY = b.minY - padding;
  
        // Clear the canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
  
        // Draw the rough path
        const localPoints = P.map(([x, y]) => [x - offsetX, y - offsetY]);
        roughCanvas.linearPath(localPoints, {
          stroke: this.stroke,
          strokeWidth: this.strokeWidth,
          roughness: this.roughness,
        });
  
        if (this.showArrowhead && localPoints.length >= 2) {
          const arrowheadSize = this.arrowheadSize;
          const n = localPoints.length;
          const [xEnd, yEnd] = localPoints[n - 1];
          const [xPrev, yPrev] = localPoints[n - 2];
          const angle = Math.atan2(yEnd - yPrev, xEnd - xPrev);
          roughCanvas.polygon(
            [
              [xEnd, yEnd],
              [xEnd - arrowheadSize * Math.cos(angle - Math.PI / 6), yEnd - arrowheadSize * Math.sin(angle - Math.PI / 6)],
              [xEnd - arrowheadSize * Math.cos(angle + Math.PI / 6), yEnd - arrowheadSize * Math.sin(angle + Math.PI / 6)],
            ],
            {
              stroke: this.stroke,
              strokeWidth: this.strokeWidth,
              roughness: this.roughness,
              fill: this.stroke,
            }
          );
        }
      },
    },
    computed: {
      allPoints() {
        if (this.points && this.points.length >= 2) return this.points;
        return [ [this.x1, this.y1], [this.x2, this.y2] ];
      },
      bounds() {
        const xs = this.allPoints.map(p => p[0]);
        const ys = this.allPoints.map(p => p[1]);
        return {
          minX: Math.min(...xs),
          minY: Math.min(...ys),
          maxX: Math.max(...xs),
          maxY: Math.max(...ys),
        };
      },
      containerStyle() {
        return {
          position: "absolute",
          top: `${this.bounds.minY}px`,
          left: `${this.bounds.minX}px`,
        };
      },
      textStyle() {
        if (!this.text) return {};
        
        const P = this.allPoints;
        const b = this.bounds;
        const padding = 10;
        
        // Calculate midpoint of the arrow path
        const midIdx = Math.floor(P.length / 2);
        const [xMid, yMid] = P[midIdx];
        
        // Calculate angle at midpoint for perpendicular offset
        let angle = 0;
        if (P.length >= 2) {
          const idx1 = Math.max(0, midIdx - 1);
          const idx2 = Math.min(P.length - 1, midIdx + 1);
          const [x1, y1] = P[idx1];
          const [x2, y2] = P[idx2];
          angle = Math.atan2(y2 - y1, x2 - x1);
        }
        
        // Position relative to container
        let offsetX = xMid - b.minX;
        let offsetY = yMid - b.minY;
        
        // Apply perpendicular offset for left/right positioning
        const offset = 15; // Distance from arrow line
        if (this.textPosition === "left") {
          offsetX += offset * Math.sin(angle);
          offsetY -= offset * Math.cos(angle);
        } else if (this.textPosition === "right") {
          offsetX -= offset * Math.sin(angle);
          offsetY += offset * Math.cos(angle);
        }
        
        const style = {
          position: "absolute",
          left: `${offsetX}px`,
          top: `${offsetY}px`,
          transform: "translate(-50%, -50%)",
          fontSize: this.textSize,
          color: this.textColor || this.stroke,
          whiteSpace: "nowrap",
          pointerEvents: "none",
          fontWeight: "500",
        };
        
        if (this.textBgColor) {
          style.backgroundColor = this.textBgColor;
          style.padding = this.textPadding;
          style.borderRadius = "4px";
        }
        
        return style;
      },
    },
  };
  </script>
  
  <style scoped>
  .arrow-container {
    position: relative;
  }
  .arrow-container:hover { transform: scale(1.02); transition: transform 0.2s ease; }
  .arrow-text {
    user-select: none;
  }
  </style>