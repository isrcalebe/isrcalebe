<script setup lang="ts">
import { FlickeringGrid } from "~/components/ui/flickering-grid";
</script>

<template>
  <div class="min-h-screen bg-background font-sans antialised relative">
    <div class="absolute inset-0 top-0 left-0 right-0 h-25 overflow-hidden z-0">
      <FlickeringGrid
        class="h-full w-full mask-[linear-gradient(to_bottom,black,transparent)]"
        :square-size="4"
        :grid-gap="6"
        color="#60A5FA"
      />
    </div>
    <div class="relative z-10 max-w-2xl mx-auto py-12 pb-24 sm:py-24 px-6">
      <slot />
    </div>
  </div>
</template>
