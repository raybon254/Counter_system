input.onGesture(Gesture.ScreenDown, function () {
    basic.showNumber(counter)
    basic.pause(1000)
    counter = 0
})
input.onGesture(Gesture.Shake, function () {
    counter += 1
    basic.showNumber(counter)
})
let counter = 0
basic.showNumber(counter)
