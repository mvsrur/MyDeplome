import Vue from 'vue'
import { Swiper as SwiperClass, Pagination, Navigation } from 'swiper/swiper.esm.js'
import getAwesomeSwiper from 'vue-awesome-swiper/dist/exporter'

import 'swiper/swiper-bundle.min.css'

// Swiper modules
SwiperClass.use([Pagination, Navigation])

Vue.use(getAwesomeSwiper(SwiperClass))
