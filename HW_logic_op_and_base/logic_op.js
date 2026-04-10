function calc(num1, num2, op) {
    switch (op) {
    case '+':
        return num1 + num2;
    case '-':
        return num1 - num2;
    case '*':
        return num1 * num2;
    case '/':
        if (num2 != 0) {
            return num1/num2;
        }
        else {
            console.error("Can't divide by zero");
        }
    }
}
function abs(num) {
    if (num >= 0)
        return num;
    else
        return num*-1;
}
function is_year_visikosniy(year) {
    return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
}
function get_days_in_year(year) {
    if (is_year_visikosniy(year))
        return 366;
    else
        return 365;
}
function get_days_in_month(year, month_idx) {
    if (month_idx === 1 || month_idx === 3 || month_idx === 5 ||
        month_idx === 7 || month_idx === 9 || month_idx === 11)
        return 31;
    if (month_idx === 4 || month_idx === 6 || month_idx === 8 ||
        month_idx === 10 || month_idx === 12)
        return 30;
    if (month_idx === 2) {
        if (is_year_visikosniy(year))
            return 29;
        else
            return 28;
    }
}
function get_next_day_date(year, month_idx, day) {
    day++;
    if (day > get_days_in_month(year, month_idx)) {
        month_idx++;
        day = 1;
    }
    if (month_idx > 12) {
        year++;
        month_idx = 1;
    }
    console.log(year);
    return [year, month_idx, day];
}
function get_num_len(num) {
    let len = 0;
    do {
        num /= 10;
        len++;
    } while (abs(num) >= 1)
    return len;
}

function get_string_date(year, month_idx, day) {
    for (let i = get_num_len(year); i < 4; ++i) {
        year = "0" + year;
    }
    if (get_num_len(month_idx) < 2) {
        month_idx = "0" + month_idx;
    }
    if (get_num_len(day) < 2) {
        day = "0" + day;
    }
    let date_string = `${year}.${month_idx}.${day}`;
    return date_string;
}


let a = +prompt("Enter num1");
let b = +prompt("Enter num2");
alert(`${a} + ${b} = ${a+b}`);



a = +prompt("Enter num1");
b = +prompt("Enter num2");
let op = prompt("Enter operation");
let res = calc(a, b, op);
alert(`${a} ${op} ${b} = ${res}`);



let num = +prompt("num");
alert(`Abs(${num}) = ${abs(num)}`);



let year = +prompt("Enter year");
alert(`${year} year has ${get_days_in_year(year)}`);



year = +prompt("Enter year");
let month_idx = +prompt("Enter month (1-12)");
if (month_idx < 1 || month_idx > 12)
    console.error("Wrong month range! Must be 1-12!")
let day = +prompt("Enter day");
console.log(month_idx);
if (day > get_days_in_month(year, month_idx))
    console.error(`Wrong day range! This month contains ${get_days_in_month(year, month_idx)} days`);
if (day < 1)
    console.error(`Count of days must be positive!`);

alert(`Your date:\n${get_string_date(year, month_idx, day)}`)
var next_day_date = get_next_day_date(year, month_idx, day);
year = next_day_date[0];
month_idx = next_day_date[1];
day = next_day_date[2];
alert(`Date next day date:\n${get_string_date(year, month_idx, day)}`)