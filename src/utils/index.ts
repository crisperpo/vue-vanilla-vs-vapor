import { shallowRef } from 'vue'

const ADJECTIVES = [
    "juicy",
    "ripe",
    "sweet",
    "tart",
    "fresh",
    "zesty",
    "crisp",
    "luscious",
    "tangy",
    "succulent"
]
const COLOURS = [
    "red",
    "green",
    "yellow",
    "purple",
    "orange",
    "pink",
    "blue",
    "brown",
    "black",
    "white"
]
const FRUITS = [
    "apple",
    "banana",
    "cherry",
    "grape",
    "orange",
    "peach",
    "pear",
    "plum",
    "kiwi",
    "mango"
]
let ID = 1

const randomNumber = (max: number) => {
    return Math.floor(Math.random() * (max + 1))
}

export const generateRandomFruits = (count = 1000) => {
    const fruits = []

    for (let i = 0; i < count; i++) {
        const randomAdjective = ADJECTIVES[randomNumber(ADJECTIVES.length - 1)]
        const randomColour = COLOURS[randomNumber(COLOURS.length - 1)]
        const randomFruit = FRUITS[randomNumber(FRUITS.length - 1)]
        fruits.push({
            id: ID++,
            label: shallowRef(`${randomAdjective} ${randomColour} ${randomFruit}`)
        })
    }

    return fruits
};
