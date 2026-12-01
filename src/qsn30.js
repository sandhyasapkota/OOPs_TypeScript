"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Appliance {
    turnOff() {
        console.log("Appliance turned off.");
    }
}
class Fan extends Appliance {
    operate() {
        console.log("Fan is spinning.");
    }
}
class WashingMachine extends Appliance {
    operate() {
        console.log("Washing machine is washing clothes.");
    }
}
const fan = new Fan();
fan.operate();
fan.turnOff();
const washingMachine = new WashingMachine();
washingMachine.operate();
washingMachine.turnOff();
//# sourceMappingURL=qsn30.js.map