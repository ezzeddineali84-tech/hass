input.onButtonPressed(Button.AB, function () {
    music.play(music.stringPlayable("C5 D E F C5 F D A ", 123), music.PlaybackMode.InBackground)
})
basic.forever(function () {
    basic.showString("Beyblade")
})
