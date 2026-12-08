// Real AutoFlow Studio films. Web versions live in /public/video (720p H.264, encoded from the 4K masters).
// `loop` is an optional short muted clip that autoplays in place of the poster.

export const videos = {
  manual: {
    src: '/video/manual-work.mp4',
    poster: '/video/manual-work.jpg',
    loop: '/video/hero-loop.mp4',
    kicker: 'Why we exist',
    title: 'Your business might be worth millions. It’s run by a spreadsheet.',
    duration: '0:24',
    lang: 'EN',
  },
  client: {
    src: '/video/client-homemade.mp4',
    poster: '/video/client-homemade.jpg',
    kicker: 'Client story',
    title: 'Khalan Lalla on working with AutoFlow',
    duration: '1:03',
    lang: 'EN',
  },
  workflow: {
    src: '/video/workflow.mp4',
    poster: '/video/workflow.jpg',
    kicker: 'Explained in 25 seconds',
    title: 'What a workflow actually is',
    duration: '0:25',
    lang: 'EN',
  },
  crm: {
    src: '/video/crm.mp4',
    poster: '/video/crm.jpg',
    kicker: 'Explained in 20 seconds',
    title: 'Why every business needs a CRM',
    duration: '0:20',
    lang: 'EN',
  },
  mission: {
    src: '/video/mission-nl.mp4',
    poster: '/video/mission-nl.jpg',
    kicker: 'Our mission',
    title: 'Waarom wij de Nederlandse markt gaan veranderen',
    duration: '0:56',
    lang: 'NL',
  },
};

// People who appear on the site. Only real people, with their consent.
export const people = {
  khalan: {
    name: 'Khalan Lalla',
    role: 'Sales',
    company: 'Homemade B.V.',
    photo: '/img/people/khalan-lalla.jpg',
    // Words he says on camera in the client story (shown on screen in the film).
    quote: 'I would definitely recommend… check them out.',
    // Listed on screen in the film (01 Website · 02 CRM system · 03 Mobile app).
    built: ['Website', 'CRM system', 'Mobile app'],
  },
  founder: {
    name: '', // TODO: founder's name as it should appear publicly
    role: 'Founder, AutoFlow Studio',
    photo: '/img/people/founder.jpg',
  },
};
