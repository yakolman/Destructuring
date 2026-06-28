import extractSpecial from "../index.js"

test ('testing result with description', () => {
    const character = {
        name: 'Лучник',
        type: 'Bowman',
        health: 50,
        level: 3,
        attack: 40,
        defence: 10,
        special: [
        {
            id: 8,
            name: 'Двойной выстрел',
            icon: 'http://...',
            description: 'Двойной выстрел наносит двойной урон'
        }, 
        {
            id: 9,
            name: 'Тройной удар',
            icon: 'http://...',
            description: 'Тройной удар наносит тройной урон'
        }
        ]	
    }

    expect(extractSpecial(character)).toEqual(
        [
        {
            id: 8,
            name: 'Двойной выстрел',
            icon: 'http://...',
            description: 'Двойной выстрел наносит двойной урон'
        },
        {
            id: 9,
            name: 'Тройной удар',
            icon: 'http://...',
            description: 'Тройной удар наносит тройной урон'
        }
        ]
    )
});

test ('testing result without description', () => {
    const character = {
        name: 'Лучник',
        type: 'Bowman',
        health: 50,
        level: 3,
        attack: 40,
        defence: 10,
        special: [
        {
            id: 8,
            name: 'Двойной выстрел',
            icon: 'http://...',
        }, 
        {
            id: 9,
            name: 'Тройной удар',
            icon: 'http://...',
        }
        ]	
    }
    expect(extractSpecial(character)).toEqual(
        [
        {
            id: 8,
            name: 'Двойной выстрел',
            icon: 'http://...',
            description: 'Описание недоступно'
        },
        {
            id: 9,
            name: 'Тройной удар',
            icon: 'http://...',
            description: 'Описание недоступно'
        }
        ]
    )
});

test ('testing result with empty special', () => {
    const character = {
        name: 'Лучник',
        type: 'Bowman',
        health: 50,
        level: 3,
        attack: 40,
        defence: 10,
        special: []	
    }

    expect(extractSpecial(character)).toEqual([])
});