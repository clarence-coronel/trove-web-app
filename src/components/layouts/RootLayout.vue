<script setup lang="ts"></script>

<template>
  <div class="flex w-screen h-screen">
    <div class="w-1/6">
      <slot name="desktop-nav" />
    </div>

    <div class="w-5/6">
      <slot name="content" />
    </div>

    <!-- <slot name="mobile-nav" /> -->
  </div>
</template>
