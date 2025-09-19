<script setup lang="ts">
import { ref } from 'vue';
import VaporComponent from './components/VaporComponent.vue';
import VanillaComponent from './components/VanillaComponent.vue';

const displayVapor = ref(true)
</script>

<template>
  <div class="container">
    <div>
      <button type="button" class="btn btn-primary btn-block" @click="displayVapor = !displayVapor">
        {{ displayVapor ? 'See Vanilla Vue App' : 'See Vapor Vue App' }}
      </button>
    </div>
    <component :is="displayVapor ? VaporComponent : VanillaComponent" />
  </div>
</template>
<style>
  .container {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
  }
</style>
