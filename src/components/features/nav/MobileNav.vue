<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { LINKS } from './nav.links'

const route = useRoute()

const activePath = computed(() => LINKS.find((links) => links.path === route.path)?.path)
</script>

<template>
  <div class="w-full flex flex-col gap-4 p-4 bg-cyan-950 h-full text-white">
    <div class="w-full flex justify-between items-center gap-1 overflow-x-auto px-1">
      <RouterLink
        v-for="link in LINKS"
        :title="link.name"
        :to="link.path"
        :key="link.path"
        class="aspect-square flex justify-around items-center text-center px-2 py-0.5 duration-200 rounded-lg text-xs"
        :class="{
          'bg-cyan-700 hover:bg-cyan-700 font-semibold': activePath === link.path,
          'hover:bg-cyan-900 ': activePath !== link.path,
        }"
      >
        <component :is="link.icon" class="w-5 h-5 shrink-0" />
      </RouterLink>
    </div>
  </div>
</template>
