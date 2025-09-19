<script setup lang="ts">
import { ref, shallowRef, nextTick, triggerRef } from 'vue'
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

const create10000Rows = () => {
    const startTime = performance.now()
    items.value = generateRandomFruits(10000)
    nextTick(() => {
        timer.value = performance.now() - startTime
    })
}

const append1000Rows = () => {
    const startTime = performance.now()
    items.value.push(...generateRandomFruits(1000))
    triggerRef(items)
    nextTick(() => {
        timer.value = performance.now() - startTime
    })
}

const updateEvery10thRow = () => {
    const startTime = performance.now();
    const _items = items.value;
    for (let i = 0, len = _items.length; i < len; i += 10) {
        _items[i]!.label.value += " !!!";
    }
    nextTick(() => {
        timer.value = performance.now() - startTime;
    });
}

const clear = () => {
    const startTime = performance.now();
    items.value = []
    nextTick(() => {
        timer.value = performance.now() - startTime;
    });
}

const swapRows = () => {
    const startTime = performance.now();
    const _items = items.value;
    if (_items.length > 998) {
        const d1 = _items[1];
        const d998 = _items[998];
        _items[1] = d998!;
        _items[998] = d1!;
        triggerRef(items);
    }
    nextTick(() => {
        timer.value = performance.now() - startTime;
    });
}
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

<style scoped>
    header {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }
    .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        justify-content: center;
    }
    table {
        width: 100%;
        border-collapse: collapse;
    }
    td {
        padding: 0.25rem 0.5rem;
        border-bottom: 1px dotted #ccc;
    }
</style>
