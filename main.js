import { initCalendar } from './js/calendar.js';
import { initClock } from './js/clock.js';
import { initWeather } from './js/weather.js';
import { initMusic } from './js/music.js';
import { initQuotes } from './js/quotes.js'; 
import { initCROW } from './js/crow.js'; 

document.addEventListener("DOMContentLoaded", () => {
    initCalendar();
    initClock();
    initWeather();
    initMusic();
    initQuotes();
    initCROW();
});
