import { defineAppSetup } from '@slidev/types'
import StickyNote from '../components/StickyNote.vue'
import Admonition from '../components/Admonition.vue'
import QuoteBlock from '../components/QuoteBlock.vue'
import Timeline from '../components/Timeline.vue'
import InteractivePoll from '../components/InteractivePoll.vue'
import CustomTable from '../components/CustomTable.vue'
import CustomImage from '../components/CustomImage.vue'
import FairProgress from '../components/FairProgress.vue'
import Badge from '../components/Badge.vue'
import StatCard from '../components/StatCard.vue'
import CodeTabs from '../components/CodeTabs.vue'
import LifecycleCircleRough from '../components/LifecycleCircleRough.vue'
import FancyArrow from 'slidev-addon-fancy-arrow/components/FancyArrow.vue'
import DesktopMess from '../components/DesktopMess.vue'



export default defineAppSetup(({ app }) => {
    app.component('StickyNote', StickyNote)
    app.component('Admonition', Admonition)
    app.component('QuoteBlock', QuoteBlock)
    app.component('Timeline', Timeline)
    app.component('InteractivePoll', InteractivePoll)
    app.component('CustomTable', CustomTable)
    app.component('CustomImage', CustomImage)
    app.component('FairProgress', FairProgress)
    app.component('Badge', Badge)
    app.component('StatCard', StatCard)
    app.component('CodeTabs', CodeTabs)
    app.component('LifecycleCircleRough', LifecycleCircleRough)
    app.component('RoughArrow', FancyArrow)
    app.component('DesktopMess', DesktopMess)
})