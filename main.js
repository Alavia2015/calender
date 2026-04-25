function showCalender() {
    var date = new Date();

    var day = date.getDate();
    var monthIndex = date.getMonth();
    var year = date.getFullYear();
    var dayOfWeek = date.getDay();

    var monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    var dayNames = [
        "Sunday", "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday"
    ];

    var month = monthNames[monthIndex];
    var dayName = dayNames[dayOfWeek];


    var suffix = "";
    if (day >= 11 && day <= 13) {
        suffix = "th";
    } else {
        switch (day % 10) {
            case 1: suffix = "st"; break;
            case 2: suffix = "nd"; break;
            case 3: suffix = "rd"; break;
            default: suffix = "th";
        }
    }

    var displayText = dayName + ", " +
        month + " " +
        day + suffix + ", " +
        year;

    document.getElementById("MYCalenderDisplay").innerText = displayText;

    (showCalender, 60000);
}

showCalender();