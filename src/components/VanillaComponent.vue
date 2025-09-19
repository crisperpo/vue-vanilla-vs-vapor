<script setup lang="ts">
import { ref, shallowRef, nextTick } from 'vue'
import type { ShallowRef } from 'vue'
import { generateRandomFruits } from '../utils/index'

const timer = ref(0)
const items = shallowRef<Array<{ id: number; label: ShallowRef<string, string>; }>>([])

const create1000Rows = () => {
    const startTime = performance.now()
    items.value = generateRandomFruits(1000)
    nextTick(() => {
    timer.value = performance.now() - startTime
    })
}

const create10000Rows = () => {}

const append1000Rows = () => {}

const updateEvery10thRow = () => {}

const clear = () => {}

const swapRows = () => {}
</script>

<template>
  <header>
    <h1>Vanilla Vue component</h1>
    <small class="timer">Timer: {{ timer }} ms</small>
    <div class="actions">
        <button type="button" id="create1000Rows" @click="create1000Rows">Create 1,000 rows</button>
        <button type="button" id="create10000Rows" @click="create10000Rows">Create 10,000 rows</button>
        <button type="button" id="append1000Rows" @click="append1000Rows">Append 1,000 rows</button>
        <button type="button" id="updateEvery10thRow" @click="updateEvery10thRow">Update every 10th row</button>
        <button type="button" id="clear" @click="clear">Clear</button>
        <button type="button" id="swapRows" @click="swapRows">Swap Rows</button>
    </div>
  </header>
  <main>
    <table>
        <tbody>
            <tr
                v-for="item in items"
                :key="item.id"
                :data-label="item.label.value"
            >
                <td>{{ item.id }}</td>
                <td>{{ item.label.value }}</td>
            </tr>
        </tbody>
    </table>
  </main>
</template>
