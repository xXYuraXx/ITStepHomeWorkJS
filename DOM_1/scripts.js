class Car {
    constructor(producer, model, year, avgSpeed) {
        this._producer = producer;
        this._model = model;
        this._year = year;
        this._avgSpeed = avgSpeed;
    }

    set Producer(value) {
        this._producer = value;
    }
    get Producer() {
        return this._producer;
    }

    set Model(value) {
        this._model = value;
    }
    get Model() {
        return this._model;
    }

    set Year(value) {
        this._year = value;
    }
    get Year() {
        return this._year;
    }

    set AvgSpeed(value) {
        this._avgSpeed = value;
    }
    get AvgSpeed() {
        return this._avgSpeed;
    }

    PrintInfo() {
        console.log("Producer: " + this.Producer + "\n" +
                    "Model: " + this.Model + "\n" +
                    "Year: " + this.Year + "\n" +
                    "Average speed: " + this.AvgSpeed);
    }

    TimeTakeToTravel(roadLenght) {
        let timeNeed = roadLenght / this.AvgSpeed;
        timeNeed += parseInt(timeNeed/4);
        return timeNeed; 
    }

}

const car = new Car("Cheri", "Amulet", "2005", 100);
car.PrintInfo();
console.log(`Complete 600 km with speed ${car.AvgSpeed} km/h in ${car.TimeTakeToTravel(600)} hours`);
// 600 / 100 = 6   +1 час відпочинку кожні 4 години 6+1=7








function GCD(a, b) {
    if (b === 0) return a;
    return GCD(b, a % b)
}

function LCM(a, b) {
    return a*b / GCD(a, b);
}

class Fraction {
    constructor(numerator = 1, denominator = 1) {
        this.SetByVals(numerator, denominator)
    }

    set Numerator(value) {
        this._numerator = value;
    }
    get Numerator() {
        return this._numerator;
    }

    set Denominator(value) {
        if (value === 0) {
            console.log("Denominator can't be 0!");
            this._denominator = 1;
            return;
        }
        this._denominator = value;
    }
    get Denominator() {
        return this._denominator;
    }

    SetByVals(numerator, denominator) {
        this.Numerator = numerator;
        this.Denominator = denominator;
        return this;
    }
    SetByFraction(fraction) {
        this.Numerator = fraction.Numerator;
        this.Denominator = fraction.Denominator;
        return this;
    }

    Print() {
        console.log(this.ToString());
    }

    Plus(other) {
        this.Numerator = this.Numerator * other.Denominator + other.Numerator * this.Denominator;
        this.Denominator *= other.Denominator;
        //this.Simplify();
        return this;
    }

    Minus(other) {
        this.Numerator = this.Numerator * other.Denominator - other.Numerator * this.Denominator;
        this.Denominator *= other.Denominator;
        //this.Simplify();
        return this;
    }

    Mult(other) {
        this.Numerator *= other.Numerator;
        this.Denominator *= other.Denominator;
        //this.Simplify();
        return this;
    }

    Reverse() {
        let temp = this.Numerator;
        this.Numerator = this.Denominator;
        this.Denominator = temp;
        return this;
    }

    Divide(other) {
        this.Numerator *= other.Denominator;
        this.Denominator *= other.Numerator;
        //this.Simplify();
        return this;
    }

    Simplify() {
        let _GCD = GCD(this.Numerator, this.Denominator);
        this.Numerator /= _GCD;
        this.Denominator /= _GCD;
        return this;
    }
    ToString() {
        return this.Numerator + "/" + this.Denominator;
    }
}


function PlusFract(fract1, fract2) {
    return new Fraction()
        .SetByFraction(fract1)
        .Plus(fract2);
}

function MinusFract(fract1, fract2) {
    return new Fraction()
        .SetByFraction(fract1)
        .Minus(fract2);
}

function MultFract(fract1, fract2) {
    return new Fraction()
        .SetByFraction(fract1)
        .Mult(fract2);
}
function DivideFract(fract1, fract2) {
    return new Fraction()
        .SetByFraction(fract1)
        .Divide(fract2);
}


console.log("Test fract");
test_fract = new Fraction(100, 0); // Стане 5 1
test_fract.Print();


console.log("f1");
f1 = new Fraction(3, 2);
f1.Print();

console.log("f2");
f2 = new Fraction(5, 1);
f2.Print();


console.log("f1 + f2");
PlusFract(f1, f2).Print();

console.log("f1 - f2");
MinusFract(f1, f2).Print();

console.log("f1 * f2");
MultFract(f1, f2).Print();

console.log("f1 / f2");
DivideFract(f1, f2).Print();


test_fract.SetByVals(90, 30);
console.log("Test fract");
test_fract.Print();

console.log("Simplify");
test_fract.Simplify().Print();









class Time {
    static SECONDS_IN_DAY = 86400;
    static SECONDS_IN_HOUR = 3600;
    static SECONDS_IN_MINUTE = 60;
    
    constructor(hours = 0, minutes = 0, seconds = 0) {
        this.Hours = hours;
        this.Minutes = minutes;
        this.Seconds = seconds;
    }

    set Hours(value) {
        if (value < 0) {
            console.log("Hours can't be less than 0!");
            this._hours = 0;
            return
        }
        this._hours = value;
    }
    get Hours() {
        return this._hours;
    }

    set Minutes(value) {
        if (value < 0) {
            console.log("Minutes can't be less than 0!");
            this._minutes = 0;
            return
        }
        this._minutes = value;
    }
    get Minutes() {
        return this._minutes;
    }

    set Seconds(value) {
        if (value < 0) {
            console.log("Seconds can't be less than 0!");
            this._seconds = 0;
            return
        }
        this._seconds = value;
    }
    get Seconds() {
        return this._seconds;
    }


    Print() {
        console.log(this.ToString());
    }

    ToString() {
        let str = "";
        str += (this.Hours > 9 ? "" : "0") + this.Hours + ":";
        str += (this.Minutes > 9 ? "" : "0") + this.Minutes + ":";
        str += (this.Seconds > 9 ? "" : "0") + this.Seconds;
        return str;
    }

    SetTimeInSeconds(seconds) {
        let modSec = seconds % Time.SECONDS_IN_DAY;
        let secToSet = 0;
        if (modSec < 0)
            secToSet = Time.SECONDS_IN_DAY + modSec;
        else
            secToSet = modSec;

        this.Hours = parseInt(secToSet / Time.SECONDS_IN_HOUR);
        secToSet = secToSet % Time.SECONDS_IN_HOUR;
        this.Minutes = parseInt(secToSet / Time.SECONDS_IN_MINUTE);
        secToSet = secToSet % Time.SECONDS_IN_MINUTE;
        this.Seconds = secToSet;
    }

    GetTimeInSeconds() {
        return this.Hours * Time.SECONDS_IN_HOUR + this.Minutes * Time.SECONDS_IN_MINUTE + this.Seconds;
    }

    ChangeBySeconds(seconds) {
        let timeInSeconds = this.GetTimeInSeconds();
        this.SetTimeInSeconds(timeInSeconds + seconds);
    }

    ChangeByMinutes(minutes) {
        this.ChangeBySeconds(minutes * Time.SECONDS_IN_MINUTE);
    }

    ChangeByHours(hours) {
        this.ChangeBySeconds(hours * Time.SECONDS_IN_HOUR);
    }

}


time1 = new Time();
time1.Print();

console.log("-30 sec");
time1.ChangeBySeconds(-30);
time1.Print();

console.log("+120 sec");
time1.ChangeBySeconds(120);
time1.Print();

console.log("+20 min");
time1.ChangeByMinutes(20);
time1.Print();

console.log("+120 min");
time1.ChangeByMinutes(120);
time1.Print();

console.log("+20 hours");
time1.ChangeByHours(20);
time1.Print();

console.log("-23 hours");
time1.ChangeByHours(-23);
time1.Print();
