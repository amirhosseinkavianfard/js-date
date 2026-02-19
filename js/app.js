let ToDay = new Date().getDay();
let day;

switch (ToDay) {
  case 0:
    day = "یکشنبه";
    break;
  case 1:
    day = "دوشنبه";
    break;
  case 2:
    day = "سه شنبه";
    break;
  case 3:
    day = "چهار شنبه";
    break;
  case 4:
    day = "پنج شنبه";
    break;
  case 5:
    day = "جمعه";
    break;
  case 6:
    day = "شنبه";
    break;
  default:
    day = "نامشخص";
}

document.getElementById("display-day").innerText = "امروز " + day + " است";
