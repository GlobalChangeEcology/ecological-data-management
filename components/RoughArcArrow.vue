<template>
  <div class="arc-container" :style="containerStyle">
    <canvas ref="canvas"></canvas>
    <div
      v-if="text"
      class="arc-text"
      :style="textStyle"
    >
      {{ text }}
    </div>
  </div>
</template>

<script>
import rough from "roughjs/bundled/rough.esm.js";

export default {
  name: 'RoughArcArrow',
  props: {
    cx: { type: Number, required: true },
    cy: { type: Number, required: true },
    radius: { type: Number, required: true },
    // angles in radians
    startAngle: { type: Number, required: true },
    endAngle: { type: Number, required: true },
    clockwise: { type: Boolean, default: true },
    stroke: { type: String, default: '#0F172A' },
    strokeWidth: { type: Number, default: 1.2 },
    roughness: { type: Number, default: 1.0 },
    arrowheadSize: { type: Number, default: 12 },
    padding: { type: Number, default: 12 },
    text: {
      type: String,
      default: null, // Text label for the arc arrow
    },
    textPosition: {
      type: String,
      default: "on", // "on", "left" (inside arc), "right" (outside arc)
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
    this.drawArc();
  },
  methods: {
    drawArc() {
      const canvas = this.$refs.canvas;
      const ctx = canvas.getContext('2d');
      const roughCanvas = rough.canvas(canvas);
      const pad = this.padding;

      // Full circle canvas to simplify bounds
      const size = this.radius * 2 + pad * 2;
      canvas.width = size;
      canvas.height = size;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const localCx = this.radius + pad;
      const localCy = this.radius + pad;

      // Normalize angles so arc travels in the intended direction (CW = decreasing angles, CCW = increasing)
      let a0 = this.startAngle;
      let a1 = this.endAngle;
      const TAU = Math.PI * 2;
      const dir = this.clockwise ? -1 : 1; // CW negative, CCW positive
      let delta = a1 - a0;
      while (dir * delta <= 0) delta += dir * TAU; // ensure delta has correct sign
      while (dir * delta > TAU) delta -= dir * TAU; // clamp magnitude to one revolution
      // Sample points along the arc
      const steps = Math.max(8, Math.round(Math.abs(delta) / (Math.PI / 36))); // ~5° resolution min
      const pts = [];
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const ang = a0 + t * delta;
        const x = localCx + this.radius * Math.cos(ang);
        const y = localCy + this.radius * Math.sin(ang);
        pts.push([x, y]);
      }

      roughCanvas.linearPath(pts, {
        stroke: this.stroke,
        strokeWidth: this.strokeWidth,
        roughness: this.roughness,
      });

      // Arrowhead at arc end, tangent to the direction of travel
  const angleEnd = a0 + delta;
      const ex = localCx + this.radius * Math.cos(angleEnd);
      const ey = localCy + this.radius * Math.sin(angleEnd);
  // Tangent direction along the arc: sign depends on delta (CCW vs CW)
  const tangentAngle = angleEnd + (delta > 0 ? Math.PI / 2 : -Math.PI / 2);
      const ah = this.arrowheadSize;
      const p1 = [ex, ey];
      const p2 = [
        ex - ah * Math.cos(tangentAngle - Math.PI / 6),
        ey - ah * Math.sin(tangentAngle - Math.PI / 6),
      ];
      const p3 = [
        ex - ah * Math.cos(tangentAngle + Math.PI / 6),
        ey - ah * Math.sin(tangentAngle + Math.PI / 6),
      ];
      roughCanvas.polygon([p1, p2, p3], {
        stroke: this.stroke,
        strokeWidth: this.strokeWidth,
        roughness: this.roughness,
        fill: this.stroke,
      });
    },
  },
  computed: {
    containerStyle() {
      const pad = this.padding;
      return {
        position: 'absolute',
        top: `${this.cy - this.radius - pad}px`,
        left: `${this.cx - this.radius - pad}px`,
      };
    },
    textStyle() {
      if (!this.text) return {};
      
      const pad = this.padding;
      
      // Calculate midpoint angle
      let a0 = this.startAngle;
      let a1 = this.endAngle;
      const TAU = Math.PI * 2;
      const dir = this.clockwise ? -1 : 1;
      let delta = a1 - a0;
      while (dir * delta <= 0) delta += dir * TAU;
      while (dir * delta > TAU) delta -= dir * TAU;
      
      const midAngle = a0 + delta / 2;
      
      // Base position on the arc
      const baseRadius = this.radius;
      let textRadius = baseRadius;
      
      // Adjust radius based on text position
      const offset = 15;
      if (this.textPosition === "left") {
        textRadius = baseRadius - offset; // Inside the arc
      } else if (this.textPosition === "right") {
        textRadius = baseRadius + offset; // Outside the arc
      }
      
      // Calculate position relative to local canvas center
      const localCx = this.radius + pad;
      const localCy = this.radius + pad;
      const textX = localCx + textRadius * Math.cos(midAngle);
      const textY = localCy + textRadius * Math.sin(midAngle);
      
      const style = {
        position: "absolute",
        left: `${textX}px`,
        top: `${textY}px`,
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
.arc-container { position: relative; }
.arc-text {
  user-select: none;
}
</style>
