export const getRemainingTime = () => {
  // The data/time we want to countdown to
  const countDownDate = new Date(
    new Date().toDateString() + ' 24:00:00'
  ).getTime();

  const myfunc = setInterval(function () {
    const now = new Date().getTime();
    const timeleft = countDownDate - now;

  
    const hours = Math.floor(
      (timeleft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((timeleft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeleft % (1000 * 60)) / 1000);

    // Result is output to the specific element
    // document.getElementById('days').innerHTML = days + 'd ';
      let time = `${hours}:${minutes}:${seconds}`;

    // Display the message when countdown is over
    if (timeleft < 0) {
      clearInterval(myfunc);
    // setTime to 0
        
    }
  }, 1000);
};
