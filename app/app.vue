<script setup lang="ts">
import GitHubProfile from "~/graphql/me.gql";
import type { GitHubResponse } from "./types/github";
import { Skeleton } from "~/components/ui/skeleton";
import { Avatar, AvatarImage, AvatarFallback } from "~/components/ui/avatar";

const BLUR_REVEAL_DELAY = 0.04;

const { data, pending } = await useAsyncGqlPulse<GitHubResponse>({
  document: GitHubProfile,
});
</script>

<template>
  <NuxtLayout>
    <main class="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div class="mx-auto w-full max-w-3xl space-y-8">
          <div class="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div class="gap-2 flex flex-col order-2 md:order-1">
              <div v-if="pending">
                <Skeleton class="h-14 w-md rounded-3xl" />
              </div>
              <BlurReveal
                v-else
                class="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                :delay="Number(BLUR_REVEAL_DELAY)"
                :y-offset="8"
              >
                {{ $t("greetings").replace("[name]", data.viewer.name) }}
              </BlurReveal>
              <BlurReveal
                class="text-muted-foreground max-w-125 md:text-lg lg:text-xl"
                :delay="Number(BLUR_REVEAL_DELAY)"
              >
                {{ $t("description") }}
              </BlurReveal>
            </div>
            <BlurReveal
              class="order-1 md:order-2"
              :delay="Number(BLUR_REVEAL_DELAY)"
            >
              <Avatar
                class="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted"
              >
                <AvatarImage
                  :alt="data.viewer.login"
                  :src="data.viewer.avatarUrl"
                />
                <AvatarFallback>IC</AvatarFallback>
              </Avatar>
            </BlurReveal>
          </div>
        </div>
      </section>
      <section id="about">
        <div class="flex flex-col min-h-0 gap-y-4">
          <BlurReveal :delay="Number(BLUR_REVEAL_DELAY * 3)">
            <h2 class="text-xl font-bold">About</h2>
          </BlurReveal>
          <BlurReveal :delay="Number(BLUR_REVEAL_DELAY * 4)">
            <MDC
              :value="$t('summary')"
              class="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert"
            />
          </BlurReveal>
        </div>
      </section>
      <section id="wip">
        <BlurReveal :delay="Number(BLUR_REVEAL_DELAY * 3)">
          <h2 class="text-xl font-bold">Work in progress</h2>
        </BlurReveal>
        <BlurReveal :delay="Number(BLUR_REVEAL_DELAY * 4)">
          <p
            class="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert"
          >
            {{ $t("wip") }}
          </p>
        </BlurReveal>
      </section>
    </main>
  </NuxtLayout>
</template>
