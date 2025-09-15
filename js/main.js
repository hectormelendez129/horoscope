//create submit button
// add event listener for button
// activate button
document.querySelector('#submitBtn').addEventListener('click', horoscopeEval)

// create function called horoscope eval
function horoscopeEval() {
    // get birthday from user
    const month = parseInt(document.querySelector('#month').value);
    const day = parseInt(document.querySelector('#day').value);
    let horoscope = ''
    // create switch to evaluate the dates

    switch (true) {
        case (month === 1 && day >= 20) || (month === 2 && day <= 18):
            horoscope = 'Aquarius'
            break
        case (month === 2 && day >= 19) || (month === 3 && day <= 20):
            horoscope = 'Pisces'
            break
        case (month === 3 && day >= 21) || (month === 4 && day <= 19):
            horoscope = 'Aries'
            break
        case (month === 4 && day >= 20) || (month === 5 && day <= 20):
            horoscope = 'Taurus'
            break
        case (month === 5 && day >= 21) || (month === 6 && day <= 20):
            horoscope = 'Gemini'
            break
        case (month === 6 && day >= 21) || (month === 7 && day <= 22):
            horoscope = 'Cancer'
            break
        case (month === 7 && day >= 23) || (month === 8 && day <= 22):
            horoscope = 'Leo'
            break
        case (month === 8 && day >= 23) || (month === 9 && day <= 22):
            horoscope = 'Virgo'
            break
        case (month === 9 && day >= 23) || (month === 10 && day <= 22):
            horoscope = 'Libra'
            break
        case (month === 10 && day >= 23) || (month === 11 && day <= 23):
            horoscope = 'Scorpio'
            break
        case (month === 11 && day >= 22) || (month === 12 && day <= 21):
            horoscope = 'Sagittarius'
            break
        case (month === 12 && day >= 22) || (month === 1 && day <= 19):
            horoscope = 'Capricon'
            break
        case (month > 12 || month < 1) || (day < 1 || day > 31):
            horoscope = 'Please check your month and day'
            break
        default: 
        horoscope= 'default'
    }
    // output horoscope to the dom
    document.querySelector('#horoscopeReveal').innerText = `Your horoscope is ${horoscope}!`
}