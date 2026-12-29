
let sizeY = 5
let sizeX = 5

let emptySymbol = "[_]"
let userSymbol = "[X]"
let botSymbol = "[0]"

function CreatePole() {
    let pole = []

    for (let i = 0; i < sizeY; i++) {
        pole.push([])

        for (let j = 0; j < sizeX; j++) {
            pole[i].push(emptySymbol)
        }
    }

    return pole
}

function ShowPole(pole) {
    console.log(pole)
}

function User(pole) {
    while (true) {
        let userY = Number(prompt("userY: "))
        let userX = Number(prompt("userX: "))

        if (userY >= 0 && userY < sizeY &&
            userX >= 0 && userX < sizeX &&
            pole[userY][userX] == emptySymbol) {

            pole[userY][userX] = userSymbol
            break
        }

        alert("Неверные координаты или клетка занята")
    }
}

function Bot(pole) {
    while (true) {
        let botY = Math.floor(Math.random() * sizeY)
        let botX = Math.floor(Math.random() * sizeX)

        if (pole[botY][botX] == emptySymbol) {
            pole[botY][botX] = botSymbol
            break
        }
    }
}

function Win(pole, symbol) {
    for (let i = 0; i < sizeY; i++) {
        for (let j = 0; j < sizeX; j++) {

            if (pole[i][j] == symbol) {

                if (j + 2 < sizeX &&
                    pole[i][j + 1] == symbol &&
                    pole[i][j + 2] == symbol) {
                    return true
                }

                if (i + 2 < sizeY &&
                    pole[i + 1][j] == symbol &&
                    pole[i + 2][j] == symbol) {
                    return true
                }

                if (i + 2 < sizeY && j + 2 < sizeX &&
                    pole[i + 1][j + 1] == symbol &&
                    pole[i + 2][j + 2] == symbol) {
                    return true
                }

                if (i + 2 < sizeY && j - 2 >= 0 &&
                    pole[i + 1][j - 1] == symbol &&
                    pole[i + 2][j - 2] == symbol) {
                    return true
                }
            }
        }
    }

    return false
}

function Draw(pole) {
    for (let i = 0; i < sizeY; i++) {
        for (let j = 0; j < sizeX; j++) {
            if (pole[i][j] == emptySymbol) {
                return false
            }
        }
    }

    return true
}

let pole = CreatePole()

while (true) {
    ShowPole(pole)

    User(pole)

    if (Win(pole, userSymbol)) {
        ShowPole(pole)
        console.log("User WIN")
        break
    }

    if (Draw(pole)) {
        ShowPole(pole)
        console.log("DRAW")
        break
    }

    Bot(pole)

    if (Win(pole, botSymbol)) {
        ShowPole(pole)
        console.log("Bot WIN")
        break
    }

    if (Draw(pole)) {
        ShowPole(pole)
        console.log("DRAW")
        break
    }
}
