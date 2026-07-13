export const clinic = {
  name: 'Cheyenne Family Chiropractic',
  doctor: 'Dr. Brian Smith',
  phone: '(307) 634-8011',
  phoneHref: 'tel:3076348011',
  email: 'bcsmithwy@gmail.com',
  address: {
    street: '1439 Stillwater Avenue #5',
    city: 'Cheyenne',
    state: 'WY',
    zip: '82009',
  },
  hours: [
    { day: 'Monday', time: '8:00am – 1:00pm · 3:00pm – 5:30pm' },
    { day: 'Tuesday', time: '8:00am – 1:00pm · 3:00pm – 5:30pm' },
    { day: 'Wednesday', time: '8:00am – 1:00pm' },
    { day: 'Thursday', time: '8:00am – 1:00pm · 3:00pm – 5:30pm' },
    { day: 'Friday', time: 'Closed' },
    { day: 'Saturday', time: 'Closed' },
    { day: 'Sunday', time: 'Closed' },
  ],
  portal:
    'https://www.silkone-emr-main10.com/PatientPortal.aspx?clinicid=950',
  blog: 'https://www.cheyennefamilychiropractic.com/blog/',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3003.8818407251324!2d-104.8082345845813!3d41.1589295792858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x3bb3bf1caf2cfb43!2sCheyenne+Family+Chiropractic!5e0!3m2!1sen!2sus!4v1517837192015',
  social: {
    facebook:
      'https://www.facebook.com/Cheyenne-Family-Chiropractic-PC-417611158297522',
    twitter: 'https://twitter.com/Cheyenne_Chiro',
    youtube: 'https://www.youtube.com/channel/UCwoTC1qkexwOvgYXRgZB5rg',
  },
  images: {
    logo: 'https://www.cheyennefamilychiropractic.com/wp-content/uploads/2018/02/logo-sidebar-mobile.png',
    logoWhite:
      'https://www.cheyennefamilychiropractic.com/wp-content/uploads/2018/02/Uecker-logo-white.png',
    doctor:
      'https://www.cheyennefamilychiropractic.com/wp-content/uploads/2018/02/Uecker-meet-the-chiropractor-about-us.jpg',
    heroPoster:
      'https://www.chiro.inceptionimages.com/wp-content/uploads/2017/02/running-2000x1100.jpg',
    neck: 'https://www.chiro.inceptionimages.com/wp-content/uploads/2017/04/uecker-symptoms-neck-pain.jpg',
    back: 'https://www.chiro.inceptionimages.com/wp-content/uploads/2017/04/uecker-symptoms-back-pain.jpg',
    head: 'https://www.chiro.inceptionimages.com/wp-content/uploads/2017/04/uecker-symptoms-head-pain.jpg',
    whiplash:
      'https://www.chiro.inceptionimages.com/wp-content/uploads/2017/04/uecker-symptoms-whiplash.jpg',
  },
}

export const navigation = [
  { type: 'link', label: 'Home', to: '/' },
  {
    type: 'dropdown',
    label: 'About',
    children: [
      { label: 'Meet the Doctor', to: '/the-practice' },
      { label: 'Testimonials', to: '/testimonials' },
      { label: 'Office Tour', to: '/office-tour' },
    ],
  },
  {
    type: 'dropdown',
    label: 'Patients',
    children: [
      { label: 'Patient Portal', href: clinic.portal, external: true },
      { label: 'Blog', href: clinic.blog, external: true },
    ],
  },
  {
    type: 'dropdown',
    label: 'Symptoms',
    children: [
      {
        type: 'group',
        label: 'Spine Related',
        children: [
          { label: 'Back Pain', to: '/our-services#back-pain' },
          { label: 'Headaches & Migraines', to: '/our-services#headaches' },
          { label: 'Neck Pain', to: '/our-services#neck-pain' },
          { label: 'Sciatica', to: '/our-services#sciatica' },
          { label: 'Scoliosis', to: '/our-services#scoliosis' },
        ],
      },
      {
        type: 'group',
        label: 'Injuries',
        children: [
          { label: 'Disc Injury', to: '/our-services#disc-injury' },
          { label: 'Whiplash', to: '/our-services#whiplash' },
          { label: 'Work Injury', to: '/our-services#work-injury' },
        ],
      },
      {
        type: 'group',
        label: 'Extremities',
        children: [
          { label: 'Arm and Leg Pain', to: '/our-services#arm-leg-pain' },
          { label: 'Carpal Tunnel', to: '/our-services#carpal-tunnel' },
          { label: 'Shoulder Pain', to: '/our-services#shoulder-pain' },
        ],
      },
      {
        type: 'group',
        label: 'Family Chiropractic',
        children: [
          { label: 'Chiropractic Care For Kids', to: '/our-services#kids' },
          { label: 'Pregnancy', to: '/our-services#pregnancy' },
          { label: 'Wellness Care', to: '/our-services#wellness' },
        ],
      },
      {
        type: 'group',
        label: 'Other Symptoms',
        children: [{ label: 'Vertigo', to: '/our-services#vertigo' }],
      },
    ],
  },
  { type: 'link', label: 'Review Us', to: '/review-us' },
  { type: 'link', label: 'Contact', to: '/contact' },
]

export const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'Meet the Doctor', to: '/the-practice' },
  { label: 'Our Services', to: '/our-services' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Review Us', to: '/review-us' },
  { label: 'Contact', to: '/contact' },
]

export const conditionGroups = [
  {
    id: 'spine-related',
    title: 'Spine Related',
    items: [
      {
        id: 'back-pain',
        title: 'Back Pain',
        image: clinic.images.back,
        blurb:
          'Address chronic and acute back pain through alignment-focused care designed for lasting relief.',
      },
      {
        id: 'headaches',
        title: 'Headaches & Migraines',
        image: clinic.images.head,
        blurb:
          'Reduce the frequency and intensity of headaches by correcting spinal misalignments that contribute to pain.',
      },
      {
        id: 'neck-pain',
        title: 'Neck Pain',
        image: clinic.images.neck,
        blurb:
          'Relieve stiffness, tension, and restricted mobility with precise spinal adjustments tailored to your cervical spine.',
      },
      {
        id: 'sciatica',
        title: 'Sciatica',
        image: clinic.images.back,
        blurb:
          'Ease radiating leg pain by restoring proper spinal mechanics and reducing nerve irritation.',
      },
      {
        id: 'scoliosis',
        title: 'Scoliosis',
        image: clinic.images.back,
        blurb:
          'Support spinal curvature concerns with careful evaluation and individualized chiropractic care.',
      },
    ],
  },
  {
    id: 'injuries',
    title: 'Injuries',
    items: [
      {
        id: 'disc-injury',
        title: 'Disc Injury',
        image: clinic.images.back,
        blurb:
          'Thoughtful evaluation and restorative care for disc-related pain and limited mobility.',
      },
      {
        id: 'whiplash',
        title: 'Whiplash',
        image: clinic.images.whiplash,
        blurb:
          'Recover from collision-related trauma with careful assessment and restorative treatment.',
      },
      {
        id: 'work-injury',
        title: 'Work Injury',
        image: clinic.images.neck,
        blurb:
          'Get back to work safely with care focused on workplace strain and injury recovery.',
      },
    ],
  },
  {
    id: 'extremities',
    title: 'Extremities',
    items: [
      {
        id: 'arm-leg-pain',
        title: 'Arm and Leg Pain',
        image: clinic.images.neck,
        blurb:
          'Treat extremity discomfort connected to spinal health, posture, and joint function.',
      },
      {
        id: 'carpal-tunnel',
        title: 'Carpal Tunnel',
        image: clinic.images.neck,
        blurb:
          'Reduce wrist and hand discomfort with non-invasive care aimed at restoring comfort and function.',
      },
      {
        id: 'shoulder-pain',
        title: 'Shoulder Pain',
        image: clinic.images.whiplash,
        blurb:
          'Improve shoulder mobility and ease pain through targeted chiropractic support.',
      },
    ],
  },
  {
    id: 'family',
    title: 'Family Chiropractic',
    items: [
      {
        id: 'kids',
        title: 'Chiropractic Care For Kids',
        image: clinic.images.doctor,
        blurb:
          'Gentle, age-appropriate care to support growing bodies and everyday comfort.',
      },
      {
        id: 'pregnancy',
        title: 'Pregnancy',
        image: clinic.images.doctor,
        blurb:
          'Supportive care during pregnancy focused on comfort, alignment, and wellness.',
      },
      {
        id: 'wellness',
        title: 'Wellness Care',
        image: clinic.images.doctor,
        blurb:
          'Ongoing wellness visits to help you stay aligned, mobile, and feeling your best.',
      },
    ],
  },
  {
    id: 'other',
    title: 'Other Symptoms',
    items: [
      {
        id: 'vertigo',
        title: 'Vertigo',
        image: clinic.images.head,
        blurb:
          'When balance and comfort are disrupted, we assess spinal contributions and create a clear path forward.',
      },
    ],
  },
]

export const conditions = conditionGroups.flatMap((group) => group.items)

export const testimonials = [
  {
    quote:
      'I would recommend Cheyenne Family Chiropractic wholeheartedly. They are very professional and treat you with dignity and respect.',
    title: 'Very Professional',
  },
  {
    quote:
      'Dr. Smith and the staff at Cheyenne Family Chiropractic are great! They are very friendly and professional. I would definitely recommend Dr. Smith to others!',
    title: 'Definitely Recommend',
  },
  {
    quote:
      'The whole staff here at Cheyenne Family Chiropractic are very kind, caring, and attentive to my needs.',
    title: 'Kind, Caring, and Attentive',
  },
]
