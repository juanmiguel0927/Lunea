(function (global) {
    'use strict';

    const DAY_MS = 86400000;
    const DATE_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

    function parseDateKey(value) {
        if (typeof value !== 'string') return null;
        const match = DATE_KEY_PATTERN.exec(value);
        if (!match) return null;

        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        const date = new Date(Date.UTC(year, month - 1, day));
        if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
            return null;
        }
        return date;
    }

    function isDateKey(value) {
        return parseDateKey(value) !== null;
    }

    function daysBetween(start, end) {
        const startDate = parseDateKey(start);
        const endDate = parseDateKey(end);
        if (!startDate || !endDate) return null;
        return (endDate.getTime() - startDate.getTime()) / DAY_MS;
    }

    function addDays(dateKey, amount) {
        const date = parseDateKey(dateKey);
        if (!date || !Number.isInteger(amount)) return null;
        date.setUTCDate(date.getUTCDate() + amount);
        return date.toISOString().slice(0, 10);
    }

    function dateFromKey(dateKey) {
        const date = parseDateKey(dateKey);
        if (!date) return null;
        return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 12);
    }

    function cycleDay(dateKey, lastPeriod, periodHistory = []) {
        if (!isDateKey(dateKey) || !isDateKey(lastPeriod)) return null;
        let anchor = lastPeriod;
        if (dateKey < lastPeriod) {
            anchor = periodHistory
                .filter(value => isDateKey(value) && value <= dateKey)
                .sort()
                .pop();
            if (!anchor) return null;
        }

        const difference = daysBetween(anchor, dateKey);
        return difference === null || difference < 0 ? null : difference + 1;
    }

    function averageCycleLength(periodHistory, minimum = 15, maximum = 50) {
        const dates = [...new Set((periodHistory || []).filter(isDateKey))].sort();
        const validLengths = [];
        for (let index = 1; index < dates.length; index++) {
            const length = daysBetween(dates[index - 1], dates[index]);
            if (length >= minimum && length <= maximum) validLengths.push(length);
        }
        if (validLengths.length === 0) return null;
        return Math.round(validLengths.reduce((total, length) => total + length, 0) / validLengths.length);
    }

    const utilities = Object.freeze({ isDateKey, daysBetween, addDays, dateFromKey, cycleDay, averageCycleLength });
    global.LuneaCycleUtils = utilities;
    if (typeof module === 'object' && module.exports) module.exports = utilities;
})(typeof globalThis === 'object' ? globalThis : this);
