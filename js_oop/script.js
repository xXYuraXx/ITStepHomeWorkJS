const time = {
    hours: 0,
    minutes: 0,
    seconds: 0,

    get_str() {
        let time_str = "";
        if (this.hours < 10) time_str += "0";
        time_str += String(this.hours) + ":";
        if (this.minutes < 10) time_str += "0";
        time_str += String(this.minutes) + ":";
        if (this.seconds < 10) time_str += "0";
        time_str += String(this.seconds);
        return time_str;
    },

    print() {
        console.log(this.get_str());
    },

    print_on_page() {
        document.write(`Поточний час: ${this.get_str()}  |  `);
    },

    add_second() {
        this.seconds++;
        if (this.seconds > 59) {
            this.seconds = 0;
            this.minutes++;
            if (this.minutes > 59) {
                this.minutes = 0;
                this.hours++;
                if (this.hours > 23) {
                    this.hours = 0;
                }
            }
        }
    },

    minus_second() {
        this.seconds--;
        if (this.seconds < 0) {
            this.seconds = 59;
            this.minutes--;
            if (this.minutes < 0) {
                this.minutes = 59;
                this.hours--;
                if (this.hours < 0) {
                    this.hours = 23;
                }
            }
        }
    }
};

time.hours = 10;
time.minutes = 59;
time.seconds = 59;
time.print_on_page();
time.print();
time.add_second();
time.print_on_page();
time.print();
time.minus_second();
time.print_on_page();
time.print();



const car = {
    producer: "Toyota",
    model: "Corolla",
    year: 2025,
    avg_speed: 80,

    get_str() {
        let car_str = "";
        car_str += `Виробник: ${this.producer} | \n`;
        car_str += `Модель: ${this.model} | \n`;
        car_str += `Рік випуску: ${this.year} | \n`;
        car_str += `Середня швидкість: ${this.avg_speed} км/год | \n`;
        return car_str;
    },

    print() {
        console.log(this.get_str());
    },

    print_on_page() {
        document.write(this.get_str());
    },

    calc_travel_time(distance) {
        let time = distance / this.avg_speed;
        let breaks = (time / 4).toFixed();
        let total_time = time + breaks;
        return total_time;
    }
};

car.print();
car.print_on_page();
let time_need = car.calc_travel_time(600);
console.log(`Час у дорозі з перервами: ${time_need} год`);
document.write(`Час у дорозі з перервами: ${time_need} год`);