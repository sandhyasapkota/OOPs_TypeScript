"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Printer {
    print() {
        console.log("Printing a document.");
    }
}
class ColorPrinter extends Printer {
    print() {
        console.log("Printing in color.");
    }
}
class BlackAndWhitePrinter extends Printer {
    print() {
        console.log("Printing in black and white.");
    }
}
new ColorPrinter().print();
new BlackAndWhitePrinter().print();
//# sourceMappingURL=qsn23.js.map