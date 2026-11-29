export type Locale = 'de' | 'en';

export interface UiDictionary {
  layout: {
    skipLink: string;
    description: string;
    keywords: string;
    breadcrumbHome: string;
  };
  nav: {
    ariaLabel: string;
    logoAlt: string;
    toggleMobileMenu: string;
    languageSwitchLabel: string;
    home: string;
    djHulk: string;
    weeklyMixes: string;
    openSource: string;
    djing: string;
    weeklyDjMixes: string;
    allMixes: string;
    recordLabels: string;
    videos: string;
    photos: string;
    rental: string;
    work: string;
    booking: string;
    links: string;
    imprint: string;
  };
  footer: {
    tagline: string;
    rentEquipment: string;
    rss: string;
    links: string;
    contact: string;
    email: string;
    rights: string;
  };
  common: {
    faqHeading: string;
    sliderPrev: string;
    sliderNext: string;
    sliderSlide: string;
    lightboxClose: string;
    lightboxPrevious: string;
    lightboxNext: string;
    lightboxThumbnails: string;
    lightboxShowImage: string;
    pagination: string;
    previous: string;
    next: string;
    page: string;
    of: string;
  };
  mix: {
    tracklist: string;
    tracks: string;
    similarMixes: string;
    listenOnMixcloud: string;
    artist: string;
    title: string;
    label: string;
    share: string;
    latestMix: string;
    date: string;
    mixlength: string;
    descriptionHeading: string;
    labelsInMix: string;
    mixcloudPlayer: string;
    backToMixes: string;
    viewArchive: string;
    breadcrumbMixes: string;
    cardTitle: string;
    cardReasonLatest: string;
    cardReasonLabel: string;
    cardReasonGenres: string;
    shareTextFallback: string;
    shareHashtags: string;
  };
  bookingCta: {
    ariaLabel: string;
    heading: string;
    text: string;
    button: string;
  };
}
