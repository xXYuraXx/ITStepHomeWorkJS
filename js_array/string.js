function countSpaces(str) {
    return str.split(" ").length - 1;
}
function title(str) {
    return str[0].toUpperCase() + str.slice(1);
}
function clearSpaces(str) {
    str = str.trim()
    while (str.includes("  ")) {
        str = str.replace("  ", " ");
    }
    return str;
}

function countWords(str) {
    str = clearSpaces(str);
    return str.split(" ").length;
}
function abbr(str) {
    str = clearSpaces(str);
    strs = str.split(" ");
    abbr_str = "";
    
    for (let i = 0; i < strs.length; ++i) {
        abbr_str += strs[i][0].toUpperCase();
    }
    return abbr_str;
}
function isPalindrom(str) {
    str = clearSpaces(str);
    str = str.replace(" ", "");
    str = str.toLowerCase();
    for (let i = 0; i < str.length/2; ++i) {
        if (str[i] != str[str.length-i-1]) {
            return false
        }
    }
    return true;
}

function print_URL_details(url) {
    end_protocol_idx = url.indexOf(':')
    protocol = url.slice(0, end_protocol_idx);
    end_domain_idx = url.indexOf("/", end_protocol_idx+3);
    domain = url.slice(end_protocol_idx+3, end_domain_idx);
    path = url.slice(end_domain_idx, url.length);
    console.log(`протокол: ${protocol}\nдомен: ${domain}\nшлях: ${path}`);
}

const str1 = "  asdf dfg f   ";
console.log(`"${str1}" has ${countSpaces(str1)} spaces`);
str1.toUpperCase()
const str2 = "dghds8";
console.log(`"${str2}" - "${title(str2)}"`);
const str3 = "  asdf   dfg f   ";
console.log(`"${str3}" has ${countWords(str3)} words`);
const str4_1 = " cascading style   sheets  ";
const str4_2 = "  об'єктно   орієнтоване програмування  ";
console.log(`"${str4_1}" - "${abbr(str4_1)}"`);
console.log(`"${str4_2}" - "${abbr(str4_2)}"`);
const str5_1 = "  боб  ббоб ";
const str5_2 = "   боб радар  ";
console.log(`"${str5_1}" -${isPalindrom(str5_1) ? "" : " не"} паліндром`)
console.log(`"${str5_2}" -${isPalindrom(str5_2) ? "" : " не"} паліндром`)
const url1 = "https://itstep.org/ua/about";
const url2 = "https://mystat.itstep.org/homework";
print_URL_details(url1);
print_URL_details(url2);