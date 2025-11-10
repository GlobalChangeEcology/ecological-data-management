<template>
  <div :style="wrapperStyle">
    <!-- curved arc arrows around the circle (arrowhead at end) -->
    <template v-for="(arc, i) in arcs" :key="'arc-' + i">
      <RoughArcArrow
        :cx="cx"
        :cy="cy"
        :radius="arcRadius"
        :startAngle="arc.start"
        :endAngle="arc.end"
        :clockwise="clockwise"
        :stroke="stroke"
        :strokeWidth="strokeWidth"
        :roughness="roughness"
        :arrowheadSize="arrowheadSize"
      />
    </template>

    <!-- connectors removed per request -->

    <!-- boxes around the circle -->
    <RoughRectangle
      v-for="(b, i) in boxes"
      :key="'box-' + i"
      :x="b.x"
      :y="b.y"
      :width="boxWidth"
      :height="boxHeight"
      :color="boxColor"
      :fillStyle="fillStyle"
      :text="b.label"
      :textColor="textColor"
      :fontSize="fontSize"
      :fontWeight="fontWeight"
      :fontFamily="fontFamily"
    />
  </div>
</template>

<script>
import RoughRectangle from './RoughRectangle.vue'
import RoughArrow from './RoughArrow.vue'
import RoughArcArrow from './RoughArcArrow.vue'

export default {
  name: 'LifecycleCircleRough',
  components: { RoughRectangle, RoughArrow, RoughArcArrow },
  props: {
    width: { type: Number, default: 540 },
    height: { type: Number, default: 520 },
    cx: { type: Number, default: 270 },
    cy: { type: Number, default: 260 },
    radius: { type: Number, default: 180 },
    labels: {
      type: Array,
      default: () => [
        'Plan & Design',
        'Collect & Process',
        'Document & Describe',
        'Store & Backup',
        'Share & Publish',
        'Reuse & Integrate',
      ],
    },
    boxWidth: { type: Number, default: 140 },
    boxHeight: { type: Number, default: 48 },
    boxColor: { type: String, default: '#FDF6E3' },
    fillStyle: { type: String, default: 'hachure' },
    textColor: { type: String, default: '#0F172A' },
    fontSize: { type: String, default: '13px' },
    fontWeight: { type: String, default: 'bold' },
    fontFamily: { type: String, default: "'Patrick Hand', cursive" },
    stroke: { type: String, default: '#0F172A' },
    strokeWidth: { type: Number, default: 1.2 },
    roughness: { type: Number, default: 1.0 },
    arrowheadSize: { type: Number, default: 12 },
    // angle at which the first box is placed (degrees, -90 = top)
    startAngleDeg: { type: Number, default: -90 },
    // gap from box outer edge to arc ring
    arrowRingGap: { type: Number, default: 12 },
    // extra offset to push arcs farther from boxes
    arrowRadiusOffset: { type: Number, default: 0 },
    // number of points used for polyline arcs if needed (not used with RoughArcArrow)
    arrowSteps: { type: Number, default: 18 },
    // angular padding (degrees) so arcs don't intersect boxes
    arcPadDeg: { type: Number, default: 10 },
    // how far inside the next box the connector enters
    endInside: { type: Number, default: 2 },
    // direction of the lifecycle
    clockwise: { type: Boolean, default: true },
    // where to draw arcs relative to boxes: 'inside' (between boxes) or 'outside' (around boxes)
    arcPosition: {
      type: String,
      default: 'inside',
      validator: (v) => ['inside', 'outside'].includes(v),
    },
  },
  computed: {
    wrapperStyle() {
      return { position: 'relative', width: this.width + 'px', height: this.height + 'px', margin: '0 auto' }
    },
    startAngleRad() {
      return (this.startAngleDeg * Math.PI) / 180
    },
    stepAngle() {
      const n = this.labels.length > 0 ? this.labels.length : 1
      const step = (2 * Math.PI) / n
      // Clockwise means decreasing angle values around the circle
      return this.clockwise ? -step : step
    },
    arcRadius() {
      const half = Math.max(this.boxWidth, this.boxHeight) / 2
      let base
      if (this.arcPosition === 'inside') {
        base = this.radius - half - this.arrowRingGap - this.arrowRadiusOffset
      } else {
        base = this.radius + half + this.arrowRingGap + this.arrowRadiusOffset
      }
      // ensure positive radius to avoid rendering issues
      return Math.max(10, base)
    },
    boxes() {
      const res = []
      for (let i = 0; i < this.labels.length; i++) {
        const theta = this.startAngleRad + i * this.stepAngle
        const cx = this.cx + this.radius * Math.cos(theta)
        const cy = this.cy + this.radius * Math.sin(theta)
        res.push({
          x: cx - this.boxWidth / 2,
          y: cy - this.boxHeight / 2,
          center: [cx, cy],
          angle: theta,
          label: this.labels[i],
        })
      }
      return res
    },
    arcs() {
      const arr = []
      const n = this.labels.length
      if (n <= 1) return arr
      const padMag = (this.arcPadDeg * Math.PI) / 180
      const dir = this.clockwise ? -1 : 1
      for (let i = 0; i < n; i++) {
        const theta0 = this.startAngleRad + i * this.stepAngle
        const theta1 = this.startAngleRad + ((i + 1) % n) * this.stepAngle
        // Nudge start forward and end backward along direction of travel
        arr.push({ start: theta0 + dir * padMag, end: theta1 - dir * padMag })
      }
      return arr
    },
    // connectors removed per request
  },
  methods: {
    _edgeDistanceAlong(vx, vy) {
      const ax = Math.abs(vx)
      const ay = Math.abs(vy)
      const sx = ax > 1e-6 ? (this.boxWidth / 2) / ax : Infinity
      const sy = ay > 1e-6 ? (this.boxHeight / 2) / ay : Infinity
      return Math.min(sx, sy)
    },
  },
}
</script>

<style scoped>
</style>
