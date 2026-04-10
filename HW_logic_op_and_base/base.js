function abs(num) {
    if (num >= 0)
        return num;
    else
        return num*-1;
}

function get_char_from_digit(digit) {
    switch (digit) {
    case 1:
        return '!';
    case 2:
        return '@';
    case 3:
        return '#';
    case 4:
        return '$';
    case 5:
        return '%';
    case 6:
        return '^';
    case 7:
        return '&';
    case 8:
        return '*';
    case 9:
        return '(';
    case 0:
        return ')';
    }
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

function get_sum_range(start, end) {
    if (start > end) {
        console.log("Wrong range! Your start value is greater than end value!")
        return 0;
    }
    let sum = 0;
    for (let i = start; i <= end; ++i) {
        sum += i;
    }
    return sum;
}

function print_stats_nums_arr(nums) {
    let count_even = 0;
    let count_odd = 0;
    let count_positive = 0;
    let count_negative = 0;
    let count_zeros = 0;
    for (const num of nums) {
        if (num % 2 === 0)
            count_even++;
        else
            count_odd++;

        if (num > 0)
            count_positive++;
        else if (num < 0)
            count_negative++;
        else
            count_zeros++;
    }
    alert(
        `nums = [${nums}]\n` + 
        `count_even = ${count_even}\n` +
        `count_odd = ${count_odd}\n` +
        `count_positive = ${count_positive}\n` +
        `count_negative = ${count_negative}\n` +
        `count_zeros = ${count_zeros}`
    )
}

function factorial(n) {
    if (n < 0) {
        console.error("Num for factorial must be greater or equal 0!");
        return;
    }
    if (n === 0) {
        return 1;
    }
    let num = 1;
    for (let i = 2; i <= n; ++i) {
        num *= i;
    }
    return num;
}

function combine_3_digits(a, b, c) {
    if (a < 0 || b < 0 || c < 0 ||
        a > 9 || b > 9 || c > 9)
        console.error("On of the digit is not a digit!");
    return ""+a+b+c;
}

function area_of_rectangle(a, b) {
    console.log(a);
    console.log(b);
    if (b === undefined) {
        return a*a;
    }
    return a*b;
}

function format_time(hours, minutes = 0, seconds = 0) {
  if (hours < 10)hours = '0' + hours;
  if (minutes < 10) minutes = '0' + minutes;
  if (seconds < 10) seconds = '0' + seconds;

  return `${hours}:${minutes}:${seconds}`;
}

function reverse_num(num) {
    if (num === 0) return "";
    return num % 10 + reverse_num(parseInt(num / 10));
}

function sum_num_digits(num) {
    if (num === 0) return 0;
    return num % 10 + sum_num_digits(parseInt(num / 10));
}



let cur_year = 2025;
let year = +prompt("Enter you birth year");
alert(`Your age ${cur_year - year} (or ${cur_year - year - 1})`)



let gb = +prompt("Enter gb");
let mb = gb * 1024;
alert(`In ${gb} gb contains ${parseInt(mb / 820)} files by 820 mb`)



let digit = +prompt("Enter num 0-9");
let char;
if (digit >= 0 && digit <= 9) {
    char = get_char_from_digit(digit);
    console.error("Wrong digit, must be 0-9");
}
alert(`${digit} = ${char}`);




year = +prompt("Введіть рік: ");
alert(`Цей рік ${is_year_visikosniy(year) ? "високосний" : "не високосний"}`)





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





let a = +prompt("Start range");
let b = +prompt("End range");
let sum_range = get_sum_range(a, b);
alert(`Start ${a}\nEnd ${b}\nSum of range ${sum_range}`);




let num = +prompt("Enter num");
alert(`Your num contains ${get_num_len(num)} digits`)




let nums = [];
for (let i = 0; i < 10; ++i) {
    nums[i] = +prompt(`Enter nums[${i}]`);
}
print_stats_nums_arr(nums);




let cur_day_idx = 0
let days_of_week = [
    "Понеділок",
    "Вівторок",
    "Середа",
    "Четвер",
    "П'ятниця",
    "Субота",
    "Неділя",
]
let answ;
do {
    answ = prompt(`${days_of_week[cur_day_idx]}. Хочете побачити наступний день?`);
    cur_day_idx++;
    cur_day_idx %= 7
} while (answ === "")




num = +prompt("Enter num for calc factorial");
alert(`factorial(${num}) = ${factorial(num)}`);




a = +prompt("Enter num1");
b = +prompt("Enter num2");
let c = +prompt("Enter num3");
alert(`Combine is ${combine_3_digits(a,b,c)}`);




a = +prompt("Enter num1");
b = +prompt("Enter num2");
alert(`Find area with 2 params num1, num2 ${area_of_rectangle(a, b)}`)
alert(`Find area with 1 param num1 ${area_of_rectangle(a)}`)



alert(format_time(5));
alert(format_time(5, 30));
alert(format_time(5, 30, 45));
alert(format_time(10, 5, 9));



num = +prompt("Enter num");
alert(reverse_num(num));



num = +prompt("Enter num");
alert(sum_num_digits(num));