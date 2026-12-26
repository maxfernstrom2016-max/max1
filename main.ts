input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . . . # #
        . # # # .
        # # # . .
        # # . # .
        # . . . #
        `)
    music.play(music.stringPlayable("B A G A G F A C5 ", 119), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.LogoUp, function () {
    basic.showLeds(`
        # # # # #
        # # . . #
        # . # . #
        # . . # #
        # # # # #
        `)
    music.play(music.stringPlayable("E B C5 A B G A F ", 1), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . # . .
        . . # . .
        # # # # #
        . . # . .
        . . # . .
        `)
    music.play(music.stringPlayable("G E G G F E D C ", 120), music.PlaybackMode.UntilDone)
})
input.onGesture(Gesture.Shake, function () {
    basic.showLeds(`
        . # # # .
        . # . # .
        . # # # .
        . # . # .
        . # # # .
        `)
    music.play(music.stringPlayable("C C C C D E G C ", 120), music.PlaybackMode.UntilDone)
})
