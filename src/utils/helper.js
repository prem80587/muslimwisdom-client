import { Cookies } from 'react-cookie';
const cookies = new Cookies();
export const UPLOAD_CKEDITOR_URL = `${process.env.REACT_APP_API_URL}/admin/file/uploader`;
export const BASEURL = process.env.REACT_APP_API_URL;

export const isUserLogin = Boolean(cookies.get("auth"))

export function headers() {
    return {
        'withCredentials': true,
        'credentials': 'include',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${cookies.get('auth')}`,
    }
}

export function checktoken(err) {
    if (err?.response !== undefined) {
        if (err.response?.data?.redirect === true) {
            if (err.response?.data?.blacklist) {
                localStorage.setItem('logmsg', 'You can not access the application in multiple device!')
            } else {
                localStorage.clear();
            }
            cookies.remove('auth');
            window.location.assign(err.response.data.location);
        }
    }
}

export function formatDuration(time) {
    let hrs = 0, mins = 0, sec = 0
    hrs = Math.floor(time / 3600)
    mins = Math.floor((time % 3600) / 60)
    sec = Math.floor((time % 3600) % 60)
    return hrs > 0 ? { hrs, mins } : { mins, sec }
}

export const languages = [
    { value: 'Albanian' },
    { value: 'Arabic' },
    { value: 'Armenian' },
    { value: 'Awadhi' },
    { value: 'Azerbaijani' },
    { value: 'Bashkir' },
    { value: 'Basque' },
    { value: 'Belarusian' },
    { value: 'Bengali' },
    { value: 'Bhojpuri' },
    { value: 'Bosnian' },
    { value: 'Brazilian Portuguese' },
    { value: 'Bulgarian' },
    { value: 'Cantonese' },
    { value: 'Chhattisgarhi' },
    { value: 'Chinese' },
    { value: 'Danish' },
    { value: 'Dutch' },
    { value: 'English' },
    { value: 'Finnish' },
    { value: 'French' },
    { value: 'Galician' },
    { value: 'Georgian' },
    { value: 'German' },
    { value: 'Greek' },
    { value: 'Gujarati' },
    { value: 'Haryanvi' },
    { value: 'Hindi' },
    { value: 'Hungarian' },
    { value: 'Indonesian' },
    { value: 'Irish' },
    { value: 'Italian' },
    { value: 'Japanese' },
    { value: 'Javanese' },
    { value: 'Kannada' },
    { value: 'Kashmiri' },
    { value: 'Kazakh' },
    { value: 'Konkani' },
    { value: 'Korean' },
    { value: 'Kyrgyz' },
    { value: 'Latvian' },
    { value: 'Lithuanian' },
    { value: 'Macedonian' },
    { value: 'Maithili' },
    { value: 'Malay' },
    { value: 'Maltese' },
    { value: 'Mandarin' },
    { value: 'Marathi' },
    { value: 'Marwari' },
    { value: 'Min Nan' },
    { value: 'Moldovan' },
    { value: 'Mongolian' },
    { value: 'Montenegrin' },
    { value: 'Nepali' },
    { value: 'Norwegian' },
    { value: 'Oriya' },
    { value: 'Pashto' },
    { value: 'Persian (Farsi)' },
    { value: 'Polish' },
    { value: 'Portuguese' },
    { value: 'Punjabi' },
    { value: 'Rajasthani' },
    { value: 'Romanian' },
    { value: 'Russian' },
    { value: 'Sanskrit' },
    { value: 'Santali' },
    { value: 'Serbian' },
    { value: 'Sindhi' },
    { value: 'Sinhala' },
    { value: 'Slovak' },
    { value: 'Slovene' },
    { value: 'Slovenian' },
    { value: 'Ukrainian' },
    { value: 'Urdu' },
    { value: 'Uzbek' },
    { value: 'Vietnamese' },
    { value: 'Welsh' },
    { value: 'Wu' },
];

const leadingZeroFormatter = new Intl.NumberFormat(undefined, {
    minimumIntegerDigits: 2,
})

const slickSettings = {
    additionalTransfrom: 0,
    arrows: true,
    autoPlaySpeed: 3000,
    centerMode: false,
    className: "py-2",
    dotListClass: "",
    draggable: true,
    focusOnSelect: false,
    infinite: false,
    itemClass: "series-item",
    keyBoardControl: true,
    minimumTouchDrag: 80,
    pauseOnHover: true,
    renderArrowsWhenDisabled: false,
    renderButtonGroupOutside: false,
    renderDotsOutside: false,
    responsive: {
        superLargeDesktop: {
            breakpoint: {
                max: 3000,
                min: 1200
            },
            items: 4,
            slidesToSlide: 4,
            partialVisibilityGutter: 40
        },
        desktop: {
            breakpoint: {
                max: 1200,
                min: 900
            },
            items: 3,
            slidesToSlide: 3,
            partialVisibilityGutter: 40
        },
        mobile: {
            breakpoint: {
                max: 600,
                min: 0
            },
            items: 1,
            slidesToSlide: 1,
            partialVisibilityGutter: 30
        },
        tablet: {
            breakpoint: {
                max: 900,
                min: 600
            },
            items: 2,
            slidesToSlide: 2,
            partialVisibilityGutter: 30
        }
    },
    rewind: false,
    rewindWithAnimation: false,
    rtl: false,
    shouldResetAutoplay: true,
    showDots: false,
    sliderClass: "",
    slidesToSlide: 4,
    swipeable: true,
};

export { leadingZeroFormatter, slickSettings }