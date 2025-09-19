<template>
  <header>
    <h1>Vanilla Vue component</h1>
    <h2 class="timer">{{ timer }}</h2>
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
