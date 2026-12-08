<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import SidebarItem from '@/components/sidebar/SidebarItem.vue'
import { useTheme } from '@/lib/theme'

defineProps<{ collapsed?: boolean }>()

const { t } = useI18n()
const { choice, cycle } = useTheme()

const icon = computed(
  () => ({ light: 'sun', dark: 'moon-01', auto: 'monitor-01' })[choice.value] ?? 'monitor-01'
)
const label = computed(() => t(`components.sidebar.theme.${choice.value}`))
</script>

<template>
  <Tooltip>
    <TooltipTrigger as-child>
      <SidebarItem
        :icon="icon"
        :collapsed="collapsed"
        :aria-label="label"
        data-testid="theme-toggle"
        @click.prevent="cycle"
      />
    </TooltipTrigger>
    <TooltipContent side="right" :title="label" />
  </Tooltip>
</template>
