<script setup lang="ts">
import GitHubMe from "./graphql/me.gql";
import type { GitHubResponse } from "./types/github";
const { data, pending, error } = await useAsyncGqlPulse<GitHubResponse>({
  document: GitHubMe,
});
</script>

<template>
  <main>
    <div v-if="error">Error: {{ error.message }}</div>
    <div v-else-if="pending">Loading episodes...</div>
    <div v-else>
      <p>Hello, {{ data.viewer.login }}!</p>
    </div>
  </main>
</template>
