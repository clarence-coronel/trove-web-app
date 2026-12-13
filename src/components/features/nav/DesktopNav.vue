<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { LINKS } from './nav.links'

const route = useRoute()

const activePath = computed(() => LINKS.find((links) => links.path === route.path)?.path)
</script>

<template>
  <div class="min-w-52 flex flex-col gap-4 p-4 bg-cyan-950 h-full text-white">
    <div class="text-xl font-bold">Trove</div>
    <div class="flex flex-col gap-1">
      <RouterLink
        v-for="link in LINKS"
        :to="link.path"
        :key="link.path"
        class="flex gap-3 items-center text-left px-3 py-2 duration-200 rounded-md"
        :class="{
          'bg-cyan-700 hover:bg-cyan-700 font-semibold': activePath === link.path,
          'hover:bg-cyan-900 ': activePath !== link.path,
        }"
      >
        <component :is="link.icon" class="w-5 h-5 shrink-0" />
        {{ link.name }}</RouterLink
      >
    </div>
  </div>
</template>
