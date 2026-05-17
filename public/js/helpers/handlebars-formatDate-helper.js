Handlebars.registerHelper("formatDate", function (date) {
    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) {
        return "";
    }

    return parsedDate.toLocaleString("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZoneName: "short"
    });
});