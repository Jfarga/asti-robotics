input.onButtonPressed(Button.A, function () {
    MODE = 1
    basic.showString("AU")
})
input.onButtonPressed(Button.B, function () {
    MODE = 2
    basic.showString("MA")
})
let MODE = 0
gamepad.startGamepadService()
bluetooth.startButtonService()
bluetooth.startIOPinService()
bluetooth.startLEDService()
basic.forever(function () {
    if (MODE == 1) {
        if (cuteBot.tracking(cuteBot.TrackingState.L_R_line)) {
            cuteBot.motors(70, 70)
        } else if (cuteBot.tracking(cuteBot.TrackingState.L_line_R_unline)) {
            cuteBot.motors(0, 70)
        } else if (cuteBot.tracking(cuteBot.TrackingState.L_unline_R_line)) {
            cuteBot.motors(70, 0)
        } else if (cuteBot.tracking(cuteBot.TrackingState.L_R_unline)) {
            cuteBot.stopcar()
        }
    } else {
        if (MODE == 2) {
            if (pins.digitalReadPin(DigitalPin.P14) == 1) {
                cuteBot.stopcar()
            } else if (pins.digitalReadPin(DigitalPin.P8) == 1) {
                cuteBot.forward()
            } else if (pins.digitalReadPin(DigitalPin.P10) == 1) {
                cuteBot.motors(-70, -70)
            } else if (pins.digitalReadPin(DigitalPin.P12) == 1) {
                cuteBot.motors(0, 70)
            } else if (pins.digitalReadPin(DigitalPin.P16) == 1) {
                cuteBot.motors(0, 70)
            } else {
                cuteBot.stopcar()
            }
        }
    }
})
